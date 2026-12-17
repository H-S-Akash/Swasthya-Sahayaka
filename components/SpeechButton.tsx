"use client";

import React, { useState, useEffect, useRef } from "react";
import { Volume2, Square, Loader2 } from "lucide-react";
import { getTranslations } from "@/lib/i18n";
import { speak, stop } from "@/lib/tts";

export interface SpeechButtonProps {
  textToRead: string;
  language: string;
  className?: string;
  compact?: boolean;
}

export const SpeechButton: React.FC<SpeechButtonProps> = ({
  textToRead,
  language,
  className = "",
  compact = false,
}) => {
  const [supported, setSupported] = useState<boolean>(false);
  const [status, setStatus] = useState<"idle" | "preparing" | "speaking">("idle");
  const [notice, setNotice] = useState<string | null>(null);
  const activeRef = useRef<boolean>(false);
  const t = getTranslations(language);

  useEffect(() => {
    if (typeof window !== "undefined" && ("speechSynthesis" in window || typeof Audio !== "undefined")) {
      setSupported(true);
    }
  }, []);

  useEffect(() => {
    setNotice(null);
  }, [language]);

  useEffect(() => {
    activeRef.current = status !== "idle";
  }, [status]);

  useEffect(() => {
    return () => {
      if (activeRef.current) {
        stop();
      }
    };
  }, []);

  if (!supported) return null;

  const isBusy = status === "speaking" || status === "preparing";

  const handleToggleSpeak = () => {
    if (isBusy) {
      stop();
      setStatus("idle");
      return;
    }

    setNotice(null);

    speak(textToRead, language, {
      onPreparing: () => setStatus("preparing"),
      onStart: () => setStatus("speaking"),
      onEnd: () => setStatus("idle"),
      onNotice: (msg) => setNotice(msg),
      onError: () => setStatus("idle"),
    });
  };

  return (
    <div className="inline-flex flex-col items-start gap-1.5">
      <button
        type="button"
        onClick={handleToggleSpeak}
        className={`inline-flex items-center justify-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition min-h-[38px] active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
          status === "speaking"
            ? "bg-rose-100 text-rose-800 border-rose-300 dark:bg-rose-950/70 dark:text-rose-200 dark:border-rose-700 animate-pulse"
            : status === "preparing"
            ? "bg-amber-100 text-amber-900 border-amber-300 dark:bg-amber-950/70 dark:text-amber-200 dark:border-amber-700"
            : "bg-white text-slate-700 border-slate-300 hover:bg-slate-50 dark:bg-slate-800 dark:text-slate-200 dark:border-slate-700 dark:hover:bg-slate-700"
        } ${className}`}
        title={isBusy ? t.stopReading : t.readAloud}
        aria-label={isBusy ? t.stopReading : t.readAloud}
      >
        {status === "preparing" ? (
          <>
            <Loader2 className="w-3.5 h-3.5 animate-spin text-amber-700 dark:text-amber-300" />
            {!compact && <span>{t.preparingAudio}</span>}
          </>
        ) : status === "speaking" ? (
          <>
            <Square className="w-3.5 h-3.5 fill-current text-rose-600 dark:text-rose-400" />
            {!compact && <span>{t.stopReading}</span>}
          </>
        ) : (
          <>
            <Volume2 className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400" />
            {!compact && <span>{t.readAloud}</span>}
          </>
        )}
      </button>

      {notice && (
        <span
          role="status"
          className="text-[11px] leading-snug text-amber-800 dark:text-amber-200 bg-amber-50/95 dark:bg-amber-950/70 border border-amber-300/70 dark:border-amber-700/60 px-2.5 py-1 rounded-lg max-w-xs"
        >
          {notice}
        </span>
      )}
    </div>
  );
};
