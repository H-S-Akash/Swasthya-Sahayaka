"use client";

import React, { useEffect, useRef, useState } from "react";
import { X, ShieldAlert, HeartPulse, Activity } from "lucide-react";
import { getTranslations } from "@/lib/i18n";

export interface AboutModalProps {
  isOpen: boolean;
  onClose: () => void;
  language?: string;
}

interface HealthSummary {
  node: string;
  online: boolean;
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

export const AboutModal: React.FC<AboutModalProps> = ({
  isOpen,
  onClose,
  language = "en-IN",
}) => {
  const modalRef = useRef<HTMLDivElement>(null);
  const t = getTranslations(language);
  const [healthLine, setHealthLine] = useState<string>("...");

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleKeyDown);
      setHealthLine("...");
      fetch("/api/health")
        .then((r) => r.json())
        .then((h: HealthSummary) => {
          const netState = h.online ? "Online" : "Offline";
          const gemState = h.geminiModels?.length
            ? `Gemini OK (${h.geminiModels.length})`
            : h.geminiKeyPresent
            ? `Gemini: ${h.geminiError || "unavailable"}`
            : "Gemini: no key";
          const olState = h.ollama?.reachable
            ? `Ollama OK (${h.ollama.models?.length || 0})`
            : `Ollama: ${h.ollama?.error ? "unreachable" : "offline"}`;
          setHealthLine(`${h.node} · ${netState} · ${gemState} · ${olState}`);
        })
        .catch(() => {
          setHealthLine("Status unavailable");
        });
    }
    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="about-modal-title"
      className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/60 backdrop-blur-xs animate-fade-in"
    >
      <div
        ref={modalRef}
        className="w-full max-w-lg bg-[#06281e]/95 backdrop-blur-[16px] border border-white/25 text-white rounded-3xl p-6 sm:p-7 shadow-2xl relative"
      >
        {/* Header */}
        <div className="flex items-center justify-between pb-3.5 border-b border-white/20">
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h3 id="about-modal-title" className="text-base sm:text-lg font-black text-white">
                {t.aboutTitle}
              </h3>
              <span className="text-xs text-emerald-300">
                {t.aboutKioskSubtitle}
              </span>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="p-2 rounded-xl text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400"
            aria-label={t.cancel || "Close"}
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="py-5 space-y-4 text-sm sm:text-base leading-relaxed text-white/90">
          <p>
            {t.aboutModalBody}
          </p>

          <div className="p-3.5 bg-amber-500/15 border border-amber-400/30 rounded-2xl text-xs sm:text-sm text-amber-200 flex items-start gap-2.5">
            <ShieldAlert className="w-4 h-4 text-amber-300 shrink-0 mt-0.5" />
            <span>
              {t.footerDisclaimer}
            </span>
          </div>

          <div className="px-3 py-2 bg-white/5 border border-white/15 rounded-xl text-xs text-emerald-200/90 flex items-center gap-2 truncate" title={healthLine}>
            <Activity className="w-3.5 h-3.5 text-emerald-400 shrink-0" />
            <span className="truncate">{healthLine}</span>
          </div>
        </div>

        {/* Footer */}
        <div className="pt-3 border-t border-white/15 flex justify-end">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2.5 bg-emerald-600 hover:bg-emerald-500 text-white font-bold text-sm rounded-xl transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
          >
            {t.gotIt}
          </button>
        </div>
      </div>
    </div>
  );
};
