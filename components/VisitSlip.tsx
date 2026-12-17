"use client";

import React, { useRef } from "react";
import { Printer, X, ShieldCheck, AlertTriangle, FileCheck, CheckSquare } from "lucide-react";
import { ResultCardData } from "@/lib/parseResultCard";
import { getTranslations } from "@/lib/i18n";

export interface VisitSlipProps {
  cardData: ResultCardData;
  language: string;
  onClose: () => void;
}

export const VisitSlip: React.FC<VisitSlipProps> = ({ cardData, language, onClose }) => {
  const t = getTranslations(language);
  const printRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const todayDate = new Date().toLocaleDateString(language, {
    year: "numeric",
    month: "long",
    day: "numeric",
  });

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="visit-slip-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-xs overflow-y-auto animate-fade-in"
    >
      <div className="bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 w-full max-w-2xl rounded-3xl shadow-2xl border border-teal-200 dark:border-slate-800 overflow-hidden my-6">
        {/* Modal Top Bar (hidden on print) */}
        <div className="flex items-center justify-between px-6 py-4 border-b border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-800/60 print:hidden">
          <div className="flex items-center gap-2">
            <FileCheck className="w-5 h-5 text-teal-600 dark:text-teal-400" />
            <span id="visit-slip-title" className="font-bold text-base sm:text-lg">
              {t.printVisitSlip}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white font-bold rounded-xl shadow-xs transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer text-xs sm:text-sm"
            >
              <Printer className="w-4 h-4" />
              <span>{t.print}</span>
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 rounded-xl text-slate-500 hover:bg-slate-200 dark:hover:bg-slate-700 transition cursor-pointer"
              aria-label="Close"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Printable Visit Slip Document Content */}
        <div
          ref={printRef}
          className="printable-visit-slip p-6 sm:p-8 space-y-6 bg-white text-slate-900"
        >
          {/* Slip Header */}
          <div className="border-b-2 border-slate-900 pb-4 flex flex-wrap items-center justify-between gap-3">
            <div>
              <div className="flex items-center gap-2">
                <div className="w-4 h-4 bg-teal-600 rounded-sm" />
                <h1 className="text-xl sm:text-2xl font-black tracking-tight text-slate-950">
                  Swasthya Sahayak
                </h1>
              </div>
              <p className="text-xs sm:text-sm text-slate-700 font-medium mt-0.5">
                Ayushman Bharat PM-JAY Kiosk • Verification Visit Slip
              </p>
            </div>

            <div className="text-right">
              <span className="text-xs text-slate-600 uppercase font-semibold block">Date</span>
              <span className="text-sm font-bold text-slate-900">{todayDate}</span>
            </div>
          </div>

          {/* Result Section */}
          <div className="bg-slate-50 p-4 rounded-2xl border border-slate-300">
            <span className="text-xs font-bold uppercase tracking-wider text-slate-600 block mb-1">
              {t.schemeEligibility}
            </span>
            <div className="flex items-center gap-3">
              <span className="inline-block px-3.5 py-1 rounded-full text-sm font-black bg-slate-900 text-white">
                {cardData.eligible}
              </span>
            </div>
            {cardData.why && (
              <p className="text-sm text-slate-800 mt-2.5 leading-relaxed font-normal">
                {cardData.why}
              </p>
            )}
          </div>

          {/* Documents Checklist with Empty Tick Boxes [ ] */}
          <div className="space-y-4">
            <div className="flex items-center gap-2 pb-1 border-b border-slate-200">
              <CheckSquare className="w-4 h-4 text-teal-700" />
              <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
                {t.documentsToBring}
              </h2>
            </div>

            {/* Must bring */}
            <div>
              <span className="text-xs font-bold uppercase tracking-wide text-slate-900 block mb-2">
                • {t.mustBring}:
              </span>
              <div className="space-y-2 pl-2">
                {cardData.mustBring.map((doc, idx) => (
                  <div key={idx} className="flex items-start gap-3">
                    <span className="inline-block w-5 h-5 border-2 border-slate-800 rounded-sm shrink-0 mt-0.5" />
                    <span className="text-sm text-slate-900 font-medium">{doc}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* May be asked for */}
            {cardData.mayBeAsked.length > 0 && (
              <div className="pt-2">
                <span className="text-xs font-bold uppercase tracking-wide text-slate-800 block mb-2">
                  • {t.mayBeAskedFor}:
                </span>
                <div className="space-y-2 pl-2">
                  {cardData.mayBeAsked.map((doc, idx) => (
                    <div key={idx} className="flex items-start gap-3">
                      <span className="inline-block w-5 h-5 border-2 border-slate-500 rounded-sm shrink-0 mt-0.5" />
                      <span className="text-sm text-slate-800">{doc}</span>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>

          {/* Where to go next */}
          <div className="space-y-2 pt-2 border-t border-slate-200">
            <h2 className="text-sm font-bold uppercase tracking-wider text-slate-900">
              {t.whatToDoNext}
            </h2>
            <ol className="space-y-1.5 pl-1">
              {cardData.steps.length > 0 ? (
                cardData.steps.map((step, idx) => (
                  <li key={idx} className="text-xs sm:text-sm text-slate-800 flex items-start gap-2">
                    <span className="font-bold text-slate-900">{idx + 1}.</span>
                    <span>{step}</span>
                  </li>
                ))
              ) : (
                <>
                  <li className="text-xs sm:text-sm text-slate-800 flex items-start gap-2">
                    <span className="font-bold text-slate-900">1.</span>
                    <span>Visit your nearest Village Common Service Centre (CSC) or empanelled hospital.</span>
                  </li>
                  <li className="text-xs sm:text-sm text-slate-800 flex items-start gap-2">
                    <span className="font-bold text-slate-900">2.</span>
                    <span>Present your Aadhaar Card and Ration Card for biometric e-KYC.</span>
                  </li>
                  <li className="text-xs sm:text-sm text-slate-800 flex items-start gap-2">
                    <span className="font-bold text-slate-900">3.</span>
                    <span>Receive your Ayushman Bharat PM-JAY Card.</span>
                  </li>
                </>
              )}
            </ol>
          </div>

          {/* Footer Warning & Disclaimer */}
          <div className="border-t-2 border-slate-900 pt-4 space-y-2 text-xs">
            <div className="p-2.5 bg-amber-50 border border-amber-300 rounded-xl text-amber-950 font-bold flex items-center gap-2">
              <AlertTriangle className="w-4 h-4 text-amber-700 shrink-0" />
              <span>{t.confirmWithOffice}</span>
            </div>

            <div className="flex flex-wrap items-center justify-between text-[11px] text-slate-600 pt-1">
              <span>{t.footerDisclaimer}</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
