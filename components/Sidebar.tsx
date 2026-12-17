"use client";

import React from "react";
import {
  History,
  Trash2,
  ExternalLink,
  Info,
  ArrowLeft,
  Home,
  X,
  MessageSquare,
  HeartPulse,
} from "lucide-react";
import { getTranslations } from "@/lib/i18n";

export interface SidebarProps {
  history: string[];
  onSelectQuestion: (question: string) => void;
  onClearHistory: () => void;
  onOpenAbout: () => void;
  onHome: () => void;
  onBack: () => void;
  canGoBack?: boolean;
  isOpenMobile: boolean;
  onCloseMobile: () => void;
  language?: string;
}

export const Sidebar: React.FC<SidebarProps> = ({
  history,
  onSelectQuestion,
  onClearHistory,
  onOpenAbout,
  onHome,
  onBack,
  canGoBack = false,
  isOpenMobile,
  onCloseMobile,
  language = "en-IN",
}) => {
  const t = getTranslations(language);

  const content = (
    <div className="flex flex-col h-full w-full justify-between p-4 text-white overflow-hidden select-none">
      {/* Top Branding & Mobile Close */}
      <div className="pb-3 border-b border-white/20 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-2.5">
          <div className="w-8 h-8 rounded-xl bg-emerald-600 flex items-center justify-center text-white shadow-xs shrink-0">
            <HeartPulse className="w-4 h-4" />
          </div>
          <div>
            <h2 className="text-sm font-extrabold tracking-tight text-white leading-tight">
              Swasthya Sahayak
            </h2>
            <span className="text-[11px] text-emerald-200/80 font-medium block">
              {t.communityHelper}
            </span>
          </div>
        </div>

        {/* Mobile close button */}
        <button
          type="button"
          onClick={onCloseMobile}
          className="md:hidden p-1.5 rounded-lg text-white/70 hover:text-white hover:bg-white/10 transition cursor-pointer"
          aria-label="Close menu"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Middle Scrollable Section: History & Links */}
      <div className="flex-1 overflow-y-auto py-3.5 space-y-5 pr-1">
        {/* History Section */}
        <div>
          <div className="flex items-center justify-between mb-2 px-1">
            <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-300">
              <History className="w-3.5 h-3.5 text-emerald-400" />
              <span>{t.questionsHistory}</span>
            </div>

            {history.length > 0 && (
              <button
                type="button"
                onClick={onClearHistory}
                className="text-[11px] text-white/60 hover:text-rose-300 flex items-center gap-1 transition cursor-pointer focus:outline-none focus:ring-1 focus:ring-rose-400 rounded px-1"
                title={t.clearHistory}
                aria-label={t.clearHistory}
              >
                <Trash2 className="w-3 h-3" />
                <span>{t.clearHistory}</span>
              </button>
            )}
          </div>

          {history.length === 0 ? (
            <div className="p-3 bg-white/5 border border-white/10 rounded-xl text-xs text-white/60 leading-relaxed italic">
              {t.historyEmpty}
            </div>
          ) : (
            <div className="space-y-1.5">
              {history.slice(0, 20).map((q, idx) => (
                <button
                  key={idx}
                  type="button"
                  onClick={() => {
                    onSelectQuestion(q);
                    onCloseMobile();
                  }}
                  className="w-full text-left px-3 py-2 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 transition text-xs text-white/90 font-normal truncate block active:scale-[0.99] focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                  title={q}
                  aria-label={`Ask again: ${q}`}
                >
                  <span className="flex items-center gap-2">
                    <MessageSquare className="w-3 h-3 text-emerald-400 shrink-0" />
                    <span className="truncate">{q}</span>
                  </span>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Links Section */}
        <div className="pt-2 border-t border-white/15 space-y-1.5">
          <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-300 px-1 block mb-1">
            {t.officialPortals}
          </span>

          <a
            href="https://pmjay.gov.in"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 transition text-xs text-white/90 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
            aria-label="Open PM-JAY official site in new tab"
          >
            <span>{t.pmjayOfficialSite}</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>

          <a
            href="https://myscheme.gov.in/schemes/ab-pmjay"
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 transition text-xs text-white/90 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
            aria-label="Open myScheme Ayushman Bharat in new tab"
          >
            <span>{t.mySchemePortal}</span>
            <ExternalLink className="w-3.5 h-3.5 text-emerald-400" />
          </a>
        </div>

        {/* About Project Button */}
        <div className="pt-2 border-t border-white/15">
          <button
            type="button"
            onClick={() => {
              onOpenAbout();
              onCloseMobile();
            }}
            className="w-full flex items-center justify-between p-2.5 rounded-xl bg-white/5 hover:bg-white/15 border border-white/10 hover:border-white/25 transition text-xs text-white/90 font-medium focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
            aria-label={t.aboutProject}
          >
            <span className="flex items-center gap-2">
              <Info className="w-3.5 h-3.5 text-teal-300" />
              <span>{t.aboutProject}</span>
            </span>
          </button>
        </div>
      </div>

      {/* Bottom Actions: Back & Home */}
      <div className="pt-3 border-t border-white/20 flex items-center gap-2 shrink-0">
        <button
          type="button"
          onClick={() => {
            onBack();
            onCloseMobile();
          }}
          disabled={!canGoBack}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-white/10 hover:bg-white/20 disabled:opacity-40 disabled:cursor-not-allowed border border-white/20 transition text-xs font-bold text-white focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer min-h-[38px]"
          aria-label={t.back}
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>{t.back}</span>
        </button>

        <button
          type="button"
          onClick={() => {
            onHome();
            onCloseMobile();
          }}
          className="flex-1 inline-flex items-center justify-center gap-1.5 px-3 py-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 border border-emerald-400/40 transition text-xs font-bold text-white shadow-xs focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer min-h-[38px]"
          aria-label={t.home}
        >
          <Home className="w-3.5 h-3.5" />
          <span>{t.home}</span>
        </button>
      </div>
    </div>
  );

  return (
    <>
      {/* Desktop Fixed 260px Glass Sidebar */}
      <aside
        className="w-[260px] h-screen sticky top-0 shrink-0 hidden md:flex flex-col bg-white/12 backdrop-blur-[14px] border-r border-white/25 z-20 print:hidden"
        aria-label="Sidebar navigation"
      >
        {content}
      </aside>

      {/* Mobile Slide-in Drawer */}
      {isOpenMobile && (
        <div
          className="fixed inset-0 z-50 md:hidden flex"
          role="dialog"
          aria-modal="true"
          aria-label="Navigation drawer"
        >
          {/* Backdrop overlay */}
          <div
            className="fixed inset-0 bg-black/60 backdrop-blur-xs transition-opacity"
            onClick={onCloseMobile}
            aria-hidden="true"
          />

          {/* Drawer container */}
          <div className="relative w-[280px] max-w-[85vw] h-full bg-[#06281e]/95 backdrop-blur-[16px] border-r border-white/25 shadow-2xl z-10 animate-fade-in flex flex-col">
            {content}
          </div>
        </div>
      )}
    </>
  );
};
