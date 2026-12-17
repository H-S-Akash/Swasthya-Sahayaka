import dns from "node:dns";
import net from "node:net";
import http from "node:http";
import https from "node:https";
import tls from "node:tls";
import { execSync } from "node:child_process";
import { Ollama } from "ollama";
import { getActiveSystemPrompt } from "./systemPrompt.ts";
import { getLanguageOption } from "./stateLanguage.ts";
import { evaluateMessageEligibility } from "./eligibility.ts";
import { getTranslations } from "./i18n.ts";

dns.setDefaultResultOrder("ipv4first");
net.setDefaultAutoSelectFamily?.(true);

export interface ChatMessage {
  role: "user" | "assistant";
  content: string;
}

export interface ChatRequestPayload {
  messages: ChatMessage[];
  language: string;
  state?: string;
}

export interface ChatResponsePayload {
  reply: string;
  provider: "gemini" | "ollama" | "rules" | "demo";
  model: string;
}

export interface HealthStatus {
  node: string;
  online: boolean;
  configuredProvider: string;
  configuredOllamaModel: string;
  geminiKeyPresent: boolean;
  geminiModels: string[];
  geminiError: string | null;
  ollama: {
    url: string;
    reachable: boolean;
    models: string[];
    error: string | null;
  };
}

/**
 * Trim whitespace and surrounding single/double quotes from env values.
 */
function cleanEnvValue(val?: string): string {
  if (!val) return "";
  return val.trim().replace(/^["']+|["']+$/g, "").trim();
}

function getGeminiApiKey(): string {
  return cleanEnvValue(process.env.GEMINI_API_KEY);
}

/**
 * Extract safe, structured diagnostic details from an error without leaking secrets.
 */
export function formatErrorCause(err: any): {
  name: string;
  message: string;
  causeCode?: string;
  causeMessage?: string;
  summary: string;
} {
  const name = err?.name ? String(err.name) : "Error";
  const message = err?.message ? String(err.message) : String(err);
  const causeCode = err?.cause?.code
    ? String(err.cause.code)
    : err?.code
    ? String(err.code)
    : undefined;
  const causeMessage = err?.cause?.message ? String(err.cause.message) : undefined;
  const parts = [`${name}: ${message}`];
  if (causeCode) parts.push(`cause.code=${causeCode}`);
  if (causeMessage) parts.push(`cause.message=${causeMessage}`);
  return { name, message, causeCode, causeMessage, summary: parts.join(" | ") };
}

function redactKeyFromText(text: string): string {
  const key = getGeminiApiKey();
  if (!key || key.length < 8) return text;
  return text.split(key).join("[REDACTED]");
}

const sleep = (ms: number) => new Promise((resolve) => setTimeout(resolve, ms));

function is503or429Status(status: number, body: string): boolean {
  return (
    status === 503 ||
    status === 429 ||
    body.includes("UNAVAILABLE") ||
    body.includes("RESOURCE_EXHAUSTED")
  );
}

interface HttpResult {
  status: number;
  body: string;
}

/**
 * Low-level Node http/https request helper used as fallback when global fetch throws
 * a network error. Respects HTTPS_PROXY / HTTP_PROXY when set.
 */
async function nodeHttpRequest(
  targetUrl: string,
  options: {
    method: string;
    headers?: Record<string, string>;
    body?: string;
    timeoutMs: number;
  }
): Promise<HttpResult> {
  const parsed = new URL(targetUrl);
  const isHttps = parsed.protocol === "https:";
  const proxyRaw = isHttps
    ? cleanEnvValue(process.env.HTTPS_PROXY || process.env.https_proxy || process.env.HTTP_PROXY || process.env.http_proxy)
    : cleanEnvValue(process.env.HTTP_PROXY || process.env.http_proxy);

  const reqHeaders: Record<string, string> = { ...(options.headers || {}) };
  if (options.body) {
    reqHeaders["Content-Length"] = String(Buffer.byteLength(options.body, "utf8"));
  }

  // Proxied HTTPS via HTTP CONNECT tunnel
  if (proxyRaw && isHttps) {
    const proxyUrl = new URL(proxyRaw);
    const targetPort = parsed.port ? Number(parsed.port) : 443;
    const targetHostPort = `${parsed.hostname}:${targetPort}`;

    return await new Promise<HttpResult>((resolve, reject) => {
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          reject(new Error(`HTTPS proxy CONNECT timed out after ${options.timeoutMs}ms`));
        }
      }, options.timeoutMs);

      const proxyModule = proxyUrl.protocol === "https:" ? https : http;
      const connectHeaders: Record<string, string> = { Host: targetHostPort };
      if (proxyUrl.username || proxyUrl.password) {
        const auth = Buffer.from(
          `${decodeURIComponent(proxyUrl.username)}:${decodeURIComponent(proxyUrl.password)}`
        ).toString("base64");
        connectHeaders["Proxy-Authorization"] = `Basic ${auth}`;
      }

      const proxyReq = proxyModule.request({
        host: proxyUrl.hostname,
        port: Number(proxyUrl.port) || (proxyUrl.protocol === "https:" ? 443 : 80),
        method: "CONNECT",
        path: targetHostPort,
        headers: connectHeaders,
      });

      proxyReq.on("connect", (res, socket) => {
        if (res.statusCode !== 200) {
          clearTimeout(timer);
          socket.destroy();
          if (!settled) {
            settled = true;
            reject(new Error(`Proxy CONNECT failed with HTTP ${res.statusCode}`));
          }
          return;
        }

        const innerReq = https.request(
          {
            hostname: parsed.hostname,
            port: targetPort,
            path: `${parsed.pathname}${parsed.search}`,
            method: options.method,
            headers: reqHeaders,
            createConnection: () =>
              tls.connect({
                socket,
                servername: parsed.hostname,
              }),
            agent: false,
          },
          (innerRes) => {
            const chunks: Buffer[] = [];
            innerRes.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
            innerRes.on("end", () => {
              clearTimeout(timer);
              if (!settled) {
                settled = true;
                resolve({
                  status: innerRes.statusCode || 0,
                  body: Buffer.concat(chunks).toString("utf8"),
                });
              }
            });
          }
        );

        innerReq.on("error", (err) => {
          clearTimeout(timer);
          if (!settled) {
            settled = true;
            reject(err);
          }
        });

        if (options.body) innerReq.write(options.body);
        innerReq.end();
      });

      proxyReq.on("error", (err) => {
        clearTimeout(timer);
        if (!settled) {
          settled = true;
          reject(err);
        }
      });

      proxyReq.end();
    });
  }

  // Proxied plain HTTP request
  if (proxyRaw && !isHttps) {
    const proxyUrl = new URL(proxyRaw);
    const proxyHeaders: Record<string, string> = {
      ...reqHeaders,
      Host: parsed.host,
    };
    if (proxyUrl.username || proxyUrl.password) {
      const auth = Buffer.from(
        `${decodeURIComponent(proxyUrl.username)}:${decodeURIComponent(proxyUrl.password)}`
      ).toString("base64");
      proxyHeaders["Proxy-Authorization"] = `Basic ${auth}`;
    }

    return await new Promise<HttpResult>((resolve, reject) => {
      let settled = false;
      const req = http.request(
        {
          hostname: proxyUrl.hostname,
          port: Number(proxyUrl.port) || 80,
          path: targetUrl,
          method: options.method,
          headers: proxyHeaders,
          timeout: options.timeoutMs,
        },
        (res) => {
          const chunks: Buffer[] = [];
          res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
          res.on("end", () => {
            if (!settled) {
              settled = true;
              resolve({
                status: res.statusCode || 0,
                body: Buffer.concat(chunks).toString("utf8"),
              });
            }
          });
        }
      );
      req.on("timeout", () => {
        req.destroy(new Error(`HTTP proxy request timed out after ${options.timeoutMs}ms`));
      });
      req.on("error", (err) => {
        if (!settled) {
          settled = true;
          reject(err);
        }
      });
      if (options.body) req.write(options.body);
      req.end();
    });
  }

  // Direct http / https request
  return await new Promise<HttpResult>((resolve, reject) => {
    let settled = false;
    const mod = isHttps ? https : http;
    const req = mod.request(
      targetUrl,
      {
        method: options.method,
        headers: reqHeaders,
        timeout: options.timeoutMs,
      },
      (res) => {
        const chunks: Buffer[] = [];
        res.on("data", (chunk) => chunks.push(Buffer.from(chunk)));
        res.on("end", () => {
          if (!settled) {
            settled = true;
            resolve({
              status: res.statusCode || 0,
              body: Buffer.concat(chunks).toString("utf8"),
            });
          }
        });
      }
    );

    req.on("timeout", () => {
      req.destroy(new Error(`Node request timed out after ${options.timeoutMs}ms`));
    });
    req.on("error", (err) => {
      if (!settled) {
        settled = true;
        reject(err);
      }
    });

    if (options.body) req.write(options.body);
    req.end();
  });
}

/**
 * Performs fetch with timeout; if fetch throws a network error, retries once with Node https.request.
 */
async function fetchWithHttpsFallback(
  url: string,
  options: {
    method: string;
    headers?: Record<string, string>;
    body?: string;
    timeoutMs: number;
  },
  label: string
): Promise<HttpResult> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), options.timeoutMs);

  try {
    const res = await fetch(url, {
      method: options.method,
      headers: options.headers,
      body: options.body,
      signal: controller.signal,
    });
    const body = options.method === "HEAD" ? "" : await res.text().catch(() => "");
    return { status: res.status, body };
  } catch (fetchErr) {
    const info = formatErrorCause(fetchErr);
    console.warn(`[${label}] fetch threw network error (${info.summary}), retrying once with Node https.request...`);

    try {
      return await nodeHttpRequest(url, options);
    } catch (httpsErr) {
      const httpsInfo = formatErrorCause(httpsErr);
      console.error(`[${label}] https.request retry also failed:`, httpsInfo);
      throw httpsErr;
    }
  } finally {
    clearTimeout(timer);
  }
}

// ============================================================================
// 3. CONNECTIVITY CHECK (15s cache)
// ============================================================================
let onlineCache: { value: boolean; expiresAt: number } | null = null;

export async function isOnline(forceRefresh = false): Promise<boolean> {
  const now = Date.now();
  if (!forceRefresh && onlineCache && now < onlineCache.expiresAt) {
    return onlineCache.value;
  }

  let result = false;
  try {
    const res = await fetchWithHttpsFallback(
      "https://generativelanguage.googleapis.com/",
      { method: "HEAD", timeoutMs: 2500 },
      "isOnline"
    );
    // Any HTTP response means internet & Google endpoint are reachable
    result = res.status > 0;
  } catch (err) {
    const info = formatErrorCause(err);
    console.warn("[isOnline] Offline or unreachable:", info);
    result = false;
  }

  onlineCache = {
    value: result,
    expiresAt: now + 15_000,
  };
  return result;
}

// ============================================================================
// 2. GEMINI REST API (10-minute models cache)
// ============================================================================
interface GeminiModelInfo {
  name: string;
  supportedGenerationMethods: string[];
}

let geminiModelsCache: {
  models: GeminiModelInfo[];
  expiresAt: number;
  keyTag: string;
} | null = null;

// Short-lived cache of models that returned 404 (deprecated / unavailable for this key)
const unavailableGeminiModels = new Map<string, number>();

async function listGeminiModels(apiKey: string, forceRefresh = false): Promise<GeminiModelInfo[]> {
  const now = Date.now();
  const keyTag = `${apiKey.slice(0, 4)}:${apiKey.length}`;
  if (
    !forceRefresh &&
    geminiModelsCache &&
    geminiModelsCache.keyTag === keyTag &&
    now < geminiModelsCache.expiresAt
  ) {
    return geminiModelsCache.models;
  }

  const res = await fetchWithHttpsFallback(
    "https://generativelanguage.googleapis.com/v1beta/models",
    {
      method: "GET",
      headers: { "x-goog-api-key": apiKey },
      timeoutMs: 8000,
    },
    "Gemini ListModels"
  );

  if (res.status === 400 || res.status === 403) {
    console.error(`[Gemini Auth Error] GEMINI_API_KEY was rejected (HTTP ${res.status}). Check .env.local.`);
    throw new Error(`GEMINI_API_KEY rejected (HTTP ${res.status})`);
  }

  if (res.status < 200 || res.status >= 300) {
    throw new Error(`Gemini ListModels failed HTTP ${res.status}: ${redactKeyFromText(res.body.slice(0, 200))}`);
  }

  const data = JSON.parse(res.body);
  const models: GeminiModelInfo[] = Array.isArray(data?.models)
    ? data.models.map((m: any) => ({
        name: String(m?.name || "").replace(/^models\//, ""),
        supportedGenerationMethods: Array.isArray(m?.supportedGenerationMethods)
          ? m.supportedGenerationMethods.map(String)
          : [],
      }))
    : [];

  geminiModelsCache = {
    models,
    expiresAt: now + 10 * 60 * 1000,
    keyTag,
  };
  return models;
}

function selectGeminiCandidates(models: GeminiModelInfo[]): string[] {
  const now = Date.now();
  const generateCapable = models.filter(
    (m) => m.name && m.supportedGenerationMethods.includes("generateContent")
  );
  const availableSet = new Set(generateCapable.map((m) => m.name));

  // Prefer text-capable flash models before tts/image/transcribe/robotics models
  const textFlash = generateCapable
    .map((m) => m.name)
    .filter(
      (n) =>
        n.toLowerCase().includes("flash") &&
        !/(-tts|-image|transcribe|omni|robotics|computer-use)/i.test(n)
    );
  const otherFlash = generateCapable
    .map((m) => m.name)
    .filter((n) => n.toLowerCase().includes("flash") && !textFlash.includes(n));

  const configuredModel = cleanEnvValue(process.env.GEMINI_MODEL) || "gemini-2.5-flash";
  const ordered: string[] = [];

  if (availableSet.has(configuredModel)) {
    ordered.push(configuredModel);
  }
  for (const m of [...textFlash, ...otherFlash]) {
    if (!ordered.includes(m)) {
      ordered.push(m);
    }
  }

  // Skip models previously seen returning 404 within the cache window unless nothing else remains
  const filtered = ordered.filter((m) => {
    const expiry = unavailableGeminiModels.get(m);
    return !expiry || now >= expiry;
  });

  return filtered.length > 0 ? filtered : ordered;
}

function extractGeminiReplyText(rawJson: string): string {
  const data = JSON.parse(rawJson);
  const parts = data?.candidates?.[0]?.content?.parts;
  if (!Array.isArray(parts) || parts.length === 0) {
    throw new Error("Gemini returned no candidates/parts");
  }

  // Prefer non-thinking text parts so reasoning blocks are not leaked into structured cards
  const answerParts = parts
    .filter((p: any) => !p?.thought && typeof p?.text === "string")
    .map((p: any) => p.text);
  const allTextParts = parts
    .filter((p: any) => typeof p?.text === "string")
    .map((p: any) => p.text);

  const text = (answerParts.length > 0 ? answerParts : allTextParts).join("").trim();
  if (!text) {
    throw new Error("Gemini returned empty text parts");
  }
  return text;
}

/**
 * Injects hidden context line right before the last user message.
 */
function prepareHistoryWithContext(
  messages: ChatMessage[],
  language: string,
  state?: string
): ChatMessage[] {
  if (!messages || messages.length === 0) return [];
  const copied = [...messages];
  const lastIndex = copied.length - 1;
  const lastMsg = copied[lastIndex];

  const langOption = getLanguageOption(language);
  const langName = langOption ? langOption.name : language;
  const userState = state && state.trim() ? state.trim() : "unknown";
  const contextPrefix = `[Context: Reply in ${langName} unless the user clearly writes in a different language; user's state = ${userState}.]\n\n`;

  if (lastMsg.role === "user") {
    copied[lastIndex] = {
      role: "user",
      content: `${contextPrefix}${lastMsg.content}`,
    };
  }

  return copied;
}

async function invokeGeminiGenerateContent(
  apiKey: string,
  model: string,
  bodyStr: string
): Promise<HttpResult> {
  return await fetchWithHttpsFallback(
    `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: bodyStr,
      timeoutMs: 15000,
    },
    `Gemini:${model}`
  );
}

/**
 * Calls Gemini REST API with connectivity check, dynamic model list,
 * 503/429 retry + fallback flash models.
 */
export async function callGemini(
  messages: ChatMessage[],
  language: string,
  state?: string
): Promise<{ reply: string; model: string }> {
  const apiKey = getGeminiApiKey();
  if (!apiKey || apiKey === "your_gemini_api_key_here") {
    console.error("[Gemini Config Error] GEMINI_API_KEY is missing in environment.");
    throw new Error("GEMINI_API_KEY is missing");
  }

  const reachable = await isOnline();
  if (!reachable) {
    throw new Error("Offline: skipped Gemini");
  }

  const allModels = await listGeminiModels(apiKey);
  const candidates = selectGeminiCandidates(allModels);
  if (candidates.length === 0) {
    throw new Error("No generateContent-capable Gemini models available");
  }

  const systemInstruction = getActiveSystemPrompt();
  const prepared = prepareHistoryWithContext(messages, language, state);
  const bodyStr = JSON.stringify({
    systemInstruction: { parts: [{ text: systemInstruction }] },
    contents: prepared.map((msg) => ({
      role: msg.role === "assistant" ? "model" : "user",
      parts: [{ text: msg.content }],
    })),
    generationConfig: { temperature: 0.2 },
  });

  let lastErr: Error = new Error("All Gemini models failed");

  for (let i = 0; i < candidates.length; i++) {
    const model = candidates[i];
    try {
      let res = await invokeGeminiGenerateContent(apiKey, model, bodyStr);

      if (res.status >= 200 && res.status < 300) {
        return { reply: extractGeminiReplyText(res.body), model };
      }

      if (res.status === 400 || res.status === 403) {
        const msg = redactKeyFromText(res.body.slice(0, 200));
        console.error(`[Gemini Auth/Request Error] HTTP ${res.status} on ${model}: ${msg}`);
        throw new Error(`Gemini rejected request/key (HTTP ${res.status}): ${msg}`);
      }

      if (res.status === 404) {
        console.warn(`[Gemini Model Unavailable] ${model} returned HTTP 404, trying next flash model...`);
        unavailableGeminiModels.set(model, Date.now() + 10 * 60 * 1000);
        lastErr = new Error(`Model ${model} returned 404`);
        continue;
      }

      if (is503or429Status(res.status, res.body)) {
        console.warn(`[Gemini Retry] ${model} returned HTTP ${res.status}. Waiting 1s and retrying once...`);
        await sleep(1000);
        res = await invokeGeminiGenerateContent(apiKey, model, bodyStr);
        if (res.status >= 200 && res.status < 300) {
          return { reply: extractGeminiReplyText(res.body), model };
        }
        console.warn(`[Gemini Fallback] Retry on ${model} also returned HTTP ${res.status}. Moving to next flash model...`);
        lastErr = new Error(`Gemini ${model} HTTP ${res.status}`);
        continue;
      }

      lastErr = new Error(`Gemini ${model} HTTP ${res.status}: ${redactKeyFromText(res.body.slice(0, 200))}`);
    } catch (err: any) {
      const info = formatErrorCause(err);
      console.warn(`[Gemini Error] ${model} failed:`, info);
      lastErr = err instanceof Error ? err : new Error(info.summary);
      // Do not cycle models if key was rejected (400/403)
      if (info.message.includes("HTTP 400") || info.message.includes("HTTP 403")) {
        throw lastErr;
      }
    }
  }

  throw lastErr;
}

// ============================================================================
// 4. OLLAMA AUTO-DISCOVERY & CHAT (60s discovery cache)
// ============================================================================
const PREFERRED_OLLAMA_MODELS = ["gemma3:4b", "qwen2.5:3b", "llama3.2:3b", "gemma3:1b"];

let ollamaDiscoveryCache: {
  url: string;
  models: string[];
  expiresAt: number;
} | null = null;

function getOllamaCandidateUrls(): string[] {
  const candidates: string[] = [];
  const pushUnique = (u?: string) => {
    const clean = cleanEnvValue(u).replace(/\/+$/, "");
    if (clean && !candidates.includes(clean)) {
      candidates.push(clean);
    }
  };

  pushUnique(process.env.OLLAMA_URL);
  pushUnique(process.env.OLLAMA_URL_ALT);
  pushUnique("http://127.0.0.1:11434");
  pushUnique("http://localhost:11434");

  if (process.platform === "win32") {
    try {
      const wslOut = execSync("wsl hostname -I", {
        timeout: 3000,
        encoding: "utf8",
        stdio: ["ignore", "pipe", "ignore"],
      });
      const firstIp = wslOut.trim().split(/\s+/)[0];
      if (firstIp && net.isIP(firstIp)) {
        pushUnique(`http://${firstIp}:11434`);
      }
    } catch (err) {
      const info = formatErrorCause(err);
      console.warn("[Ollama WSL Lookup Error]:", info);
    }
  }

  return candidates;
}

function createOllamaClient(host: string, timeoutMs: number): Ollama {
  const timedFetch: typeof fetch = (input, init) => {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), timeoutMs);
    if (init?.signal) {
      if (init.signal.aborted) {
        controller.abort();
      } else {
        init.signal.addEventListener("abort", () => controller.abort(), { once: true });
      }
    }
    return fetch(input, { ...init, signal: controller.signal }).finally(() =>
      clearTimeout(timer)
    );
  };

  return new Ollama({ host, fetch: timedFetch });
}

async function discoverOllama(forceRefresh = false): Promise<{
  url: string;
  models: string[];
  error: string | null;
}> {
  const now = Date.now();
  if (!forceRefresh && ollamaDiscoveryCache && now < ollamaDiscoveryCache.expiresAt) {
    return {
      url: ollamaDiscoveryCache.url,
      models: ollamaDiscoveryCache.models,
      error: null,
    };
  }

  const urls = getOllamaCandidateUrls();
  let lastError = "No Ollama endpoint configured";

  for (const url of urls) {
    try {
      const client = createOllamaClient(url, 2000);
      const data = await client.list();
      const models: string[] = Array.isArray(data?.models)
        ? data.models.map((m) => String(m?.name || "")).filter(Boolean)
        : [];

      ollamaDiscoveryCache = {
        url,
        models,
        expiresAt: now + 60_000,
      };
      return { url, models, error: null };
    } catch (err) {
      const info = formatErrorCause(err);
      console.warn(`[Ollama Discovery Error] ${url}:`, info);
      lastError = `${url}: ${info.summary}`;
    }
  }

  return {
    url: urls[0] || "http://127.0.0.1:11434",
    models: [],
    error: lastError,
  };
}

function selectOllamaCandidateModels(installedModels: string[]): string[] {
  // Never pick embed or coder models
  const chatModels = installedModels.filter(
    (name) => !/embed|coder/i.test(name)
  );
  if (chatModels.length === 0) return [];

  const envPreferred = cleanEnvValue(process.env.OLLAMA_MODEL);
  const envFallback = cleanEnvValue(process.env.OLLAMA_FALLBACK_MODEL);
  const findMatch = (target: string): string | undefined => {
    if (!target) return undefined;
    const tLower = target.toLowerCase();
    return (
      chatModels.find((m) => m.toLowerCase() === tLower) ||
      chatModels.find((m) => m.toLowerCase() === `${tLower}:latest`) ||
      chatModels.find((m) => m.toLowerCase().startsWith(`${tLower}:`))
    );
  };

  const ordered: string[] = [];
  const pushMatch = (target?: string) => {
    if (!target) return;
    const matched = findMatch(target);
    if (matched && !ordered.includes(matched)) {
      ordered.push(matched);
    }
  };

  pushMatch(envPreferred);
  pushMatch(envFallback);
  for (const pref of PREFERRED_OLLAMA_MODELS) {
    pushMatch(pref);
  }
  for (const m of chatModels) {
    if (!ordered.includes(m)) {
      ordered.push(m);
    }
  }

  return ordered;
}

async function callSingleOllamaModel(
  ollamaUrl: string,
  model: string,
  messages: ChatMessage[],
  timeoutMs: number
): Promise<string> {
  const systemInstruction = getActiveSystemPrompt();
  const ollamaMessages = [
    { role: "system", content: systemInstruction },
    ...messages.map((m) => ({
      role: m.role,
      content: m.content,
    })),
  ];

  const client = createOllamaClient(ollamaUrl, timeoutMs);
  const data = await client.chat({
    model,
    stream: false,
    keep_alive: "10m",
    options: { temperature: 0.2, num_ctx: 4096 },
    messages: ollamaMessages,
  });

  const reply = data?.message?.content;
  if (!reply) throw new Error(`Empty content returned by Ollama ${model}`);
  return reply;
}

export async function callOllama(
  messages: ChatMessage[],
  language: string,
  state?: string
): Promise<{ reply: string; model: string }> {
  const discovery = await discoverOllama();
  if (discovery.error && discovery.models.length === 0) {
    throw new Error(`Ollama unreachable: ${discovery.error}`);
  }

  const candidates = selectOllamaCandidateModels(discovery.models);
  if (candidates.length === 0) {
    throw new Error(`No suitable chat models installed in Ollama at ${discovery.url}`);
  }

  const prepared = prepareHistoryWithContext(messages, language, state);
  const primaryModel = candidates[0];

  try {
    const reply = await callSingleOllamaModel(discovery.url, primaryModel, prepared, 60000);
    return { reply, model: primaryModel };
  } catch (primaryErr) {
    const primaryInfo = formatErrorCause(primaryErr);
    console.warn(`[Ollama Primary Error] ${primaryModel} failed:`, primaryInfo);

    // Clear discovery cache if connection failed so subsequent checks notice immediately
    if (primaryInfo.causeCode === "ECONNREFUSED" || primaryInfo.message.includes("fetch failed")) {
      ollamaDiscoveryCache = null;
    }

    const nextModel = candidates[1];
    if (!nextModel) {
      throw primaryErr;
    }

    try {
      console.log(`[Ollama Fallback] Retrying once with ${nextModel}...`);
      const reply = await callSingleOllamaModel(discovery.url, nextModel, prepared, 60000);
      return { reply, model: nextModel };
    } catch (fallbackErr) {
      const fbInfo = formatErrorCause(fallbackErr);
      console.error(`[Ollama Fallback Error] ${nextModel} also failed:`, fbInfo);
      ollamaDiscoveryCache = null;
      throw fallbackErr;
    }
  }
}

// ============================================================================
// 5 & 6. LOCALIZED RULE-BASED & DEMO FALLBACKS
// ============================================================================
export function getDemoFallbackResponse(
  _messages: ChatMessage[],
  language: string
): string {
  return getTranslations(language).demoFallbackMessage;
}

function getRulesFallback(
  messages: ChatMessage[],
  language: string
): ChatResponsePayload {
  try {
    const lastUserMsg = [...messages].reverse().find((m) => m.role === "user")?.content || "";
    const evaluated = evaluateMessageEligibility(lastUserMsg, language);
    return {
      reply: evaluated.reply,
      provider: "rules",
      model: "offline-rules",
    };
  } catch (ruleErr) {
    const info = formatErrorCause(ruleErr);
    console.error("[Rules Fallback Error] Unexpected error in rules engine:", info);
    return {
      reply: getDemoFallbackResponse(messages, language),
      provider: "demo",
      model: "demo",
    };
  }
}

/**
 * Main orchestrator:
 * Default ("ollama"): Ollama (via the `ollama` module) -> Local Rule Engine -> Demo fallback.
 * "auto": Gemini (if online) -> Ollama -> Local Rule Engine -> Demo fallback.
 */
export async function getChatReply(
  payload: ChatRequestPayload
): Promise<ChatResponsePayload> {
  const providerConfig = (cleanEnvValue(process.env.LLM_PROVIDER) || "ollama").toLowerCase();
  const { messages, language, state } = payload;

  if (providerConfig === "rules") {
    return getRulesFallback(messages, language);
  }

  if (providerConfig === "gemini") {
    try {
      const { reply, model } = await callGemini(messages, language, state);
      return { reply, provider: "gemini", model };
    } catch (err) {
      console.error("[LLM Gemini Error]:", formatErrorCause(err));
      return getRulesFallback(messages, language);
    }
  }

  if (providerConfig === "ollama") {
    try {
      const { reply, model } = await callOllama(messages, language, state);
      return { reply, provider: "ollama", model };
    } catch (err) {
      console.error("[LLM Ollama Error]:", formatErrorCause(err));
      return getRulesFallback(messages, language);
    }
  }

  // "auto" mode:
  // 1. Gemini (only if online) -> 2. Ollama -> 3. Local rule engine -> 4. Demo (last resort)
  try {
    const { reply, model } = await callGemini(messages, language, state);
    return { reply, provider: "gemini", model };
  } catch (geminiErr) {
    console.warn("[LLM Auto] Gemini skipped or failed, trying Ollama...", formatErrorCause(geminiErr));

    try {
      const { reply, model } = await callOllama(messages, language, state);
      return { reply, provider: "ollama", model };
    } catch (ollamaErr) {
      console.warn("[LLM Auto] Ollama unavailable, switching to Offline rules...", formatErrorCause(ollamaErr));
      return getRulesFallback(messages, language);
    }
  }
}

// ============================================================================
// 1. HEALTH ENDPOINT DIAGNOSTICS
// ============================================================================
export async function getHealthStatus(): Promise<HealthStatus> {
  const configuredProvider = (cleanEnvValue(process.env.LLM_PROVIDER) || "ollama").toLowerCase();
  const configuredOllamaModel = cleanEnvValue(process.env.OLLAMA_MODEL) || "gemma3:4b";
  const apiKey = getGeminiApiKey();
  const geminiKeyPresent = Boolean(apiKey && apiKey !== "your_gemini_api_key_here");
  const online = await isOnline(true);

  let geminiModels: string[] = [];
  let geminiError: string | null = null;

  if (!online) {
    geminiError = "Offline (no connectivity to generativelanguage.googleapis.com)";
  } else if (!geminiKeyPresent) {
    geminiError = "GEMINI_API_KEY is not set";
  } else {
    try {
      const models = await listGeminiModels(apiKey, true);
      geminiModels = models
        .filter((m) => m.supportedGenerationMethods.includes("generateContent"))
        .map((m) => m.name);
      geminiError = null;
    } catch (err) {
      const info = formatErrorCause(err);
      console.warn("[Health Check Gemini Error]:", info);
      geminiError = redactKeyFromText(info.summary);
    }
  }

  const ollamaResult = await discoverOllama(true);

  return {
    node: process.version,
    online,
    configuredProvider,
    configuredOllamaModel,
    geminiKeyPresent,
    geminiModels,
    geminiError,
    ollama: {
      url: ollamaResult.url,
      reachable: ollamaResult.error === null,
      models: ollamaResult.models,
      error: ollamaResult.error,
    },
  };
}
