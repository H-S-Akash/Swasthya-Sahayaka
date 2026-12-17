import { getTranslations } from "./i18n.ts";
import { SUPPORTED_LANGUAGES } from "./stateLanguage.ts";

export interface SpeakCallbacks {
  onPreparing?: () => void;
  onStart?: () => void;
  onEnd?: () => void;
  onNotice?: (notice: string) => void;
  onError?: (error: string) => void;
}

export interface FoundVoiceInfo {
  name: string;
  lang: string;
}

const voiceCache = new Map<string, SpeechSynthesisVoice | null>();
let lastFoundVoices: FoundVoiceInfo[] = [];

let activeSessionId = 0;
let activeAudio: HTMLAudioElement | null = null;
let activeAudioUrl: string | null = null;
let activeAbortController: AbortController | null = null;
let keepAliveTimer: ReturnType<typeof setInterval> | null = null;
let lastCallbacks: SpeakCallbacks | null = null;
let ttsTimerActive = false;

function endTtsStartTimer() {
  if (ttsTimerActive) {
    ttsTimerActive = false;
    try {
      console.timeEnd("tts-start");
    } catch {}
  }
}

export function getLastFoundVoices(): FoundVoiceInfo[] {
  return lastFoundVoices;
}

export function getCachedVoice(langCode: string): SpeechSynthesisVoice | null {
  return voiceCache.get(langCode) ?? null;
}

/**
 * Clean markdown, emojis, URLs, and bullet artifacts synchronously.
 */
export function cleanTextForSpeech(rawText: string): string {
  if (!rawText) return "";

  return rawText
    .replace(/\[([^\]]+)\]\((?:https?:\/\/|www\.)[^)]+\)/gi, "$1")
    .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1")
    .replace(/https?:\/\/[^\s)]+/gi, "")
    .replace(/\bwww\.[^\s)]+/gi, "")
    .replace(/[\u{1F300}-\u{1FAFF}\u{2600}-\u{27BF}\u{FE00}-\u{FE0F}\u{200D}]/gu, "")
    .replace(/\[[ xX]\]/g, "")
    .replace(/[*_`~#>]/g, "")
    .replace(/^\s*[-•]+\s+/gm, "")
    .replace(/\s+-\s+/g, ", ")
    .replace(/\r?\n+/g, ". ")
    .replace(/\.\s*\./g, ".")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Split cleaned text synchronously into short chunks (max ~140 chars) at ".", "?", "!", "।" or newline.
 */
export function splitIntoSpeechChunks(rawOrCleanText: string, maxLen: number = 140): string[] {
  if (!rawOrCleanText) return [];

  const rawSegments = rawOrCleanText
    .split(/(?<=[.!?।॥])\s+|\r?\n+/)
    .map((s) => s.trim())
    .filter(Boolean);

  const chunks: string[] = [];

  for (const segment of rawSegments) {
    if (segment.length <= maxLen) {
      chunks.push(segment);
      continue;
    }

    let remaining = segment;
    while (remaining.length > maxLen) {
      let splitIdx = -1;
      const slice = remaining.slice(0, maxLen);

      for (const sep of [", ", "; ", ": ", " "]) {
        const idx = slice.lastIndexOf(sep);
        if (idx > 30) {
          splitIdx = idx + sep.length;
          break;
        }
      }
      if (splitIdx <= 0) {
        splitIdx = slice.lastIndexOf(" ");
      }
      if (splitIdx <= 0) {
        splitIdx = maxLen;
      }

      const part = remaining.slice(0, splitIdx).trim();
      if (part) chunks.push(part);
      remaining = remaining.slice(splitIdx).trim();
    }
    if (remaining) {
      chunks.push(remaining);
    }
  }

  return chunks;
}

function voicePriorityScore(voice: SpeechSynthesisVoice): number {
  const n = (voice.name || "").toLowerCase();
  if (n.includes("microsoft") || n.includes("google")) return 2;
  return 1;
}

/**
 * Picks best voice for langCode:
 * 1) Exact voice.lang === langCode
 * 2) Same language prefix ("kn")
 * Prefer names containing "Microsoft" or "Google".
 * Never falls back to English for non-English languages.
 */
export function pickVoice<T extends { name: string; lang: string }>(
  voices: T[],
  langCode: string
): T | null {
  if (!voices || voices.length === 0) return null;

  const targetNorm = (langCode || "en-IN").replace(/_/g, "-").toLowerCase();
  const targetPrefix = targetNorm.split("-")[0];
  const isTargetEnglish = targetPrefix === "en";

  const isAllowedVoice = (v: T): boolean => {
    const vNorm = (v.lang || "").replace(/_/g, "-").toLowerCase();
    const vPrefix = vNorm.split("-")[0];
    if (!isTargetEnglish && (vPrefix === "en" || /\benglish\b/i.test(v.name || ""))) {
      return false;
    }
    return true;
  };

  // 1. Exact lang match
  const exactMatches = voices.filter((v) => {
    const vNorm = (v.lang || "").replace(/_/g, "-").toLowerCase();
    return vNorm === targetNorm && isAllowedVoice(v);
  });
  if (exactMatches.length > 0) {
    exactMatches.sort((a, b) => voicePriorityScore(b as any) - voicePriorityScore(a as any));
    return exactMatches[0];
  }

  // 2. Same prefix match
  const prefixMatches = voices.filter((v) => {
    const vNorm = (v.lang || "").replace(/_/g, "-").toLowerCase();
    const vPrefix = vNorm.split("-")[0];
    return vPrefix === targetPrefix && isAllowedVoice(v);
  });
  if (prefixMatches.length > 0) {
    prefixMatches.sort((a, b) => voicePriorityScore(b as any) - voicePriorityScore(a as any));
    return prefixMatches[0];
  }

  return null;
}

/**
 * Refreshes the module-level voiceCache synchronously from speechSynthesis.getVoices().
 */
export function refreshVoiceCache(extraLangCode?: string): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }

  const voices = window.speechSynthesis.getVoices() || [];
  if (voices.length > 0) {
    lastFoundVoices = voices.map((v) => ({ name: v.name, lang: v.lang }));
  }

  const codes = new Set(SUPPORTED_LANGUAGES.map((l) => l.code));
  if (extraLangCode) codes.add(extraLangCode);

  for (const code of codes) {
    voiceCache.set(code, pickVoice(voices, code));
  }

  return voices;
}

/**
 * Call in useEffect on mount and when selectedLanguage changes.
 * Preloads speechSynthesis.getVoices(), listens to "voiceschanged",
 * and caches the best voice for every supported language code.
 */
export function preloadVoices(selectedLanguage?: string): () => void {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return () => {};
  }

  refreshVoiceCache(selectedLanguage);

  const synth = window.speechSynthesis;
  const onVoicesChanged = () => {
    refreshVoiceCache(selectedLanguage);
  };

  synth.addEventListener("voiceschanged", onVoicesChanged);
  return () => {
    synth.removeEventListener("voiceschanged", onVoicesChanged);
  };
}

function clearKeepAlive() {
  if (keepAliveTimer !== null) {
    clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
}

function startKeepAlive() {
  clearKeepAlive();
  if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

  keepAliveTimer = setInterval(() => {
    const synth = window.speechSynthesis;
    if (synth.speaking && !synth.paused) {
      synth.pause();
      synth.resume();
    } else if (!synth.speaking && !synth.pending) {
      clearKeepAlive();
    }
  }, 10000);
}

/**
 * Stops any ongoing speechSynthesis utterances or audio playback immediately.
 */
export function stop(): void {
  activeSessionId++;
  clearKeepAlive();
  endTtsStartTimer();

  if (activeAbortController) {
    try {
      activeAbortController.abort();
    } catch {}
    activeAbortController = null;
  }

  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {}
    activeAudio = null;
  }

  if (activeAudioUrl) {
    try {
      URL.revokeObjectURL(activeAudioUrl);
    } catch {}
    activeAudioUrl = null;
  }

  if (typeof window !== "undefined" && "speechSynthesis" in window) {
    const synth = window.speechSynthesis;
    if (synth.speaking || synth.pending) {
      try {
        synth.cancel();
      } catch {}
    }
  }

  if (lastCallbacks?.onEnd) {
    const cb = lastCallbacks.onEnd;
    lastCallbacks = null;
    cb();
  }
}

/**
 * Online server TTS fallback used ONLY when NO local voice exists for the selected language.
 */
function triggerServerTtsFallback(
  cleanText: string,
  langCode: string,
  sessionId: number,
  callbacks?: SpeakCallbacks
): void {
  if (typeof navigator !== "undefined" && navigator.onLine === false) {
    endTtsStartTimer();
    lastCallbacks = null;
    callbacks?.onEnd?.();
    return;
  }

  callbacks?.onPreparing?.();

  const controller = new AbortController();
  activeAbortController = controller;

  fetch("/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ text: cleanText, language: langCode }),
    signal: controller.signal,
  })
    .then((res) => {
      if (!res.ok) throw new Error(`TTS HTTP ${res.status}`);
      return res.blob();
    })
    .then((blob) => {
      if (sessionId !== activeSessionId || blob.size === 0) {
        return;
      }

      const audioUrl = URL.createObjectURL(blob);
      const audio = new Audio(audioUrl);
      activeAudio = audio;
      activeAudioUrl = audioUrl;

      const cleanup = () => {
        if (activeAudioUrl === audioUrl) {
          try {
            URL.revokeObjectURL(audioUrl);
          } catch {}
          activeAudioUrl = null;
        }
        if (activeAudio === audio) {
          activeAudio = null;
        }
        if (sessionId === activeSessionId) {
          lastCallbacks = null;
          callbacks?.onEnd?.();
        }
      };

      audio.onplay = () => {
        endTtsStartTimer();
        if (sessionId === activeSessionId) {
          callbacks?.onStart?.();
        }
      };
      audio.onended = cleanup;
      audio.onerror = cleanup;

      audio.play().catch(cleanup);
    })
    .catch(() => {
      endTtsStartTimer();
      if (sessionId === activeSessionId) {
        lastCallbacks = null;
        callbacks?.onEnd?.();
      }
    })
    .finally(() => {
      if (activeAbortController === controller) {
        activeAbortController = null;
      }
    });
}

/**
 * Fully synchronous speak() for instant playback inside the click handler.
 * No await, no setTimeout, no network request before the first speechSynthesis.speak().
 */
export function speak(
  text: string,
  langCode: string = "en-IN",
  callbacks?: SpeakCallbacks
): void {
  if (typeof window === "undefined") return;

  stop();
  const sessionId = activeSessionId;
  lastCallbacks = callbacks || null;

  ttsTimerActive = true;
  console.time("tts-start");

  const cleanText = cleanTextForSpeech(text);
  const chunks = splitIntoSpeechChunks(cleanText, 140);

  if (chunks.length === 0) {
    endTtsStartTimer();
    lastCallbacks = null;
    callbacks?.onEnd?.();
    return;
  }

  const synth = "speechSynthesis" in window ? window.speechSynthesis : null;
  let cachedVoice = voiceCache.get(langCode) ?? null;

  // Synchronous lookup if map wasn't warmed yet
  if (!cachedVoice && synth) {
    refreshVoiceCache(langCode);
    cachedVoice = voiceCache.get(langCode) ?? null;
  }

  if (cachedVoice && synth) {
    if (synth.speaking || synth.pending) {
      synth.cancel();
    }

    const speakChunkAt = (index: number) => {
      if (sessionId !== activeSessionId || index >= chunks.length) {
        clearKeepAlive();
        if (sessionId === activeSessionId) {
          lastCallbacks = null;
          callbacks?.onEnd?.();
        }
        return;
      }

      const utterance = new SpeechSynthesisUtterance(chunks[index]);
      utterance.lang = langCode;
      utterance.voice = cachedVoice!;
      utterance.rate = 0.9;

      if (index === 0) {
        utterance.onstart = () => {
          endTtsStartTimer();
          if (sessionId === activeSessionId) {
            startKeepAlive();
          }
        };
      }

      utterance.onend = () => {
        if (sessionId !== activeSessionId) return;
        if (index + 1 < chunks.length) {
          speakChunkAt(index + 1);
        } else {
          clearKeepAlive();
          lastCallbacks = null;
          callbacks?.onEnd?.();
        }
      };

      utterance.onerror = () => {
        endTtsStartTimer();
        clearKeepAlive();
        if (sessionId === activeSessionId) {
          lastCallbacks = null;
          callbacks?.onEnd?.();
        }
      };

      synth.speak(utterance);
    };

    callbacks?.onStart?.();
    speakChunkAt(0);
    return;
  }

  // No local voice exists for selected language: show notice and run server fallback only now
  const t = getTranslations(langCode);
  callbacks?.onNotice?.(t.noVoiceNotice);
  triggerServerTtsFallback(cleanText, langCode, sessionId, callbacks);
}
