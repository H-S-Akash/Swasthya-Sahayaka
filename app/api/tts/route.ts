import dns from "node:dns";
import net from "node:net";
import { NextRequest, NextResponse } from "next/server";
import { getLanguageOption } from "@/lib/stateLanguage";

dns.setDefaultResultOrder("ipv4first");
net.setDefaultAutoSelectFamily?.(true);

function cleanEnvValue(val?: string): string {
  if (!val) return "";
  return val.trim().replace(/^["']+|["']+$/g, "").trim();
}

let ttsModelsCache: { models: string[]; expiresAt: number; keyTag: string } | null = null;

async function listGeminiTtsModels(apiKey: string): Promise<string[]> {
  const now = Date.now();
  const keyTag = `${apiKey.slice(0, 4)}:${apiKey.length}`;
  if (ttsModelsCache && ttsModelsCache.keyTag === keyTag && now < ttsModelsCache.expiresAt) {
    return ttsModelsCache.models;
  }

  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), 8000);
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models", {
      method: "GET",
      headers: { "x-goog-api-key": apiKey },
      signal: controller.signal,
    });
    if (!res.ok) {
      throw new Error(`ListModels HTTP ${res.status}`);
    }
    const data = await res.json();
    const models: string[] = Array.isArray(data?.models)
      ? data.models
          .filter(
            (m: any) =>
              typeof m?.name === "string" &&
              m.name.toLowerCase().includes("tts") &&
              Array.isArray(m.supportedGenerationMethods) &&
              m.supportedGenerationMethods.includes("generateContent")
          )
          .map((m: any) => String(m.name).replace(/^models\//, ""))
      : [];

    // Prefer flash TTS models first
    models.sort((a, b) => {
      const aFlash = a.toLowerCase().includes("flash") ? 0 : 1;
      const bFlash = b.toLowerCase().includes("flash") ? 0 : 1;
      return aFlash - bFlash;
    });

    ttsModelsCache = { models, expiresAt: now + 10 * 60 * 1000, keyTag };
    return models;
  } finally {
    clearTimeout(timer);
  }
}

/**
 * Wraps raw signed 16-bit PCM (24kHz mono default) in a standard 44-byte RIFF/WAVE header.
 */
function wrapPcmAsWav(
  pcmData: Buffer,
  sampleRate: number = 24000,
  numChannels: number = 1,
  bitsPerSample: number = 16
): Buffer {
  // If already a RIFF WAV buffer, return as-is
  if (pcmData.length >= 4 && pcmData.subarray(0, 4).toString("ascii") === "RIFF") {
    return pcmData;
  }

  const byteRate = sampleRate * numChannels * (bitsPerSample / 8);
  const blockAlign = numChannels * (bitsPerSample / 8);
  const dataSize = pcmData.length;
  const header = Buffer.alloc(44);

  header.write("RIFF", 0, 4, "ascii");
  header.writeUInt32LE(36 + dataSize, 4);
  header.write("WAVE", 8, 4, "ascii");
  header.write("fmt ", 12, 4, "ascii");
  header.writeUInt32LE(16, 16); // PCM chunk size
  header.writeUInt16LE(1, 20);  // Audio format = 1 (PCM)
  header.writeUInt16LE(numChannels, 22);
  header.writeUInt32LE(sampleRate, 24);
  header.writeUInt32LE(byteRate, 28);
  header.writeUInt16LE(blockAlign, 32);
  header.writeUInt16LE(bitsPerSample, 34);
  header.write("data", 36, 4, "ascii");
  header.writeUInt32LE(dataSize, 40);

  return Buffer.concat([header, pcmData]);
}

export async function POST(req: NextRequest) {
  try {
    const apiKey = cleanEnvValue(process.env.GEMINI_API_KEY);
    if (!apiKey || apiKey === "your_gemini_api_key_here") {
      return NextResponse.json({ error: "GEMINI_API_KEY is not configured" }, { status: 503 });
    }

    const body = await req.json().catch(() => null);
    const rawText = typeof body?.text === "string" ? body.text.trim() : "";
    const langCode = typeof body?.language === "string" ? body.language.trim() : "en-IN";

    if (!rawText) {
      return NextResponse.json({ error: "Missing text" }, { status: 400 });
    }

    const cleanText = rawText.slice(0, 2000);
    const langOption = getLanguageOption(langCode);
    const languageName = langOption ? langOption.name : langCode;

    const ttsModels = await listGeminiTtsModels(apiKey);
    if (ttsModels.length === 0) {
      return NextResponse.json({ error: "No Gemini TTS models available" }, { status: 503 });
    }

    const promptText = `Read this aloud in ${languageName}: ${cleanText}`;
    const reqBody = JSON.stringify({
      contents: [{ role: "user", parts: [{ text: promptText }] }],
      generationConfig: {
        responseModalities: ["AUDIO"],
        speechConfig: {
          voiceConfig: {
            prebuiltVoiceConfig: {
              voiceName: "Kore",
            },
          },
        },
      },
    });

    for (const model of ttsModels) {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 40000);
      try {
        const res = await fetch(
          `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
          {
            method: "POST",
            headers: {
              "Content-Type": "application/json",
              "x-goog-api-key": apiKey,
            },
            body: reqBody,
            signal: controller.signal,
          }
        );

        if (!res.ok) {
          console.warn(`[API /api/tts] ${model} failed HTTP ${res.status}`);
          continue;
        }

        const data = await res.json();
        const parts = data?.candidates?.[0]?.content?.parts;
        const audioPart = Array.isArray(parts)
          ? parts.find((p: any) => typeof p?.inlineData?.data === "string")
          : null;

        if (!audioPart?.inlineData?.data) {
          console.warn(`[API /api/tts] ${model} returned no inline audio data`);
          continue;
        }

        const mimeType = String(audioPart.inlineData.mimeType || "");
        const rateMatch = mimeType.match(/rate=(\d+)/i);
        const sampleRate = rateMatch ? parseInt(rateMatch[1], 10) || 24000 : 24000;

        const pcmBuffer = Buffer.from(audioPart.inlineData.data, "base64");
        const wavBuffer = wrapPcmAsWav(pcmBuffer, sampleRate, 1, 16);

        return new NextResponse(new Uint8Array(wavBuffer), {
          status: 200,
          headers: {
            "Content-Type": "audio/wav",
            "Content-Length": String(wavBuffer.length),
            "Cache-Control": "no-store",
            "X-TTS-Model": model,
          },
        });
      } catch (err: any) {
        console.warn(`[API /api/tts] ${model} error:`, err?.name, err?.message, err?.cause?.code);
      } finally {
        clearTimeout(timer);
      }
    }

    return NextResponse.json({ error: "All Gemini TTS models failed" }, { status: 503 });
  } catch (err: any) {
    console.error("[API /api/tts Error]:", err?.name, err?.message, err?.cause?.code);
    return NextResponse.json({ error: "TTS generation failed" }, { status: 500 });
  }
}
