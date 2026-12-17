"use client";

import React, { useState, useRef, useEffect } from "react";
import { Info, X, ShieldCheck } from "lucide-react";
import { getTranslations } from "@/lib/i18n";

export interface HowThisWorksPopoverProps {
  language: string;
}

export const HowThisWorksPopover: React.FC<HowThisWorksPopoverProps> = ({ language }) => {
  const [isOpen, setIsOpen] = useState(false);
  const popoverRef = useRef<HTMLDivElement>(null);
  const triggerRef = useRef<HTMLButtonElement>(null);
  const t = getTranslations(language);

  // Close on outside click or Escape
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (
        popoverRef.current &&
        !popoverRef.current.contains(e.target as Node) &&
        triggerRef.current &&
        !triggerRef.current.contains(e.target as Node)
      ) {
        setIsOpen(false);
      }
    };

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    if (isOpen) {
      document.addEventListener("mousedown", handleClickOutside);
      document.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  return (
    <div className="relative inline-block text-left">
      <button
        ref={triggerRef}
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-semibold text-slate-600 dark:text-slate-400 hover:text-teal-800 dark:hover:text-teal-300 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-lg transition focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer min-h-[32px]"
        aria-expanded={isOpen}
        aria-haspopup="dialog"
        title={t.howThisWorks}
      >
        <Info className="w-3.5 h-3.5 text-teal-600 dark:text-teal-400 shrink-0" />
        <span>{t.howThisWorks}</span>
      </button>

      {isOpen && (
        <div
          ref={popoverRef}
          role="dialog"
          aria-label={t.howThisWorks}
          className="absolute right-0 bottom-full mb-2 w-72 sm:w-80 p-4 bg-white dark:bg-slate-900 border border-teal-200 dark:border-slate-700 rounded-2xl shadow-xl z-50 animate-fade-in text-xs text-slate-700 dark:text-slate-300"
        >
          <div className="flex items-start justify-between gap-2 pb-2 border-b border-slate-100 dark:border-slate-800">
            <div className="flex items-center gap-1.5 font-bold text-slate-900 dark:text-slate-100">
              <ShieldCheck className="w-4 h-4 text-teal-600 dark:text-teal-400" />
              <span>{t.howThisWorks}</span>
            </div>
            <button
              type="button"
              onClick={() => setIsOpen(false)}
              className="p-1 rounded-md text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 transition"
              aria-label="Close"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          </div>

          <p className="mt-2.5 leading-relaxed font-normal">
            {t.howThisWorksDesc}
          </p>

          <div className="mt-2.5 pt-2 border-t border-slate-100 dark:border-slate-800 text-[11px] text-slate-500 dark:text-slate-400">
            {t.disclaimer}
          </div>
        </div>
      )}
    </div>
  );
};
