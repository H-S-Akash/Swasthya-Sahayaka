"use client";

import React, { useState } from "react";
import {
  CheckCircle2,
  AlertCircle,
  XCircle,
  Copy,
  Check,
  Printer,
  FileText,
  AlertTriangle,
  ListOrdered,
  FileCheck,
} from "lucide-react";
import { parseResultCard, ResultCardData } from "@/lib/parseResultCard";
import { SpeechButton } from "./SpeechButton";
import { VisitSlip } from "./VisitSlip";
import { getTranslations } from "@/lib/i18n";

export { parseResultCard };
export type { ResultCardData };

export interface ResultCardProps {
  cardData: ResultCardData;
  language?: string;
  onAskFollowUp?: (context: string) => void;
}

export const ResultCard: React.FC<ResultCardProps> = ({
  cardData,
  language = "en-IN",
  onAskFollowUp,
}) => {
  const [copied, setCopied] = useState(false);
  const [checkedDocs, setCheckedDocs] = useState<Record<string, boolean>>({});
  const [showVisitSlip, setShowVisitSlip] = useState(false);

  const t = getTranslations(language);

  const toggleDoc = (docKey: string) => {
    setCheckedDocs((prev) => ({
      ...prev,
      [docKey]: !prev[docKey],
    }));
  };

  const getBadgeLabel = () => {
    if (cardData.statusType === "eligible") {
      if (cardData.eligible && !cardData.eligible.toLowerCase().includes("yes") && !cardData.eligible.toLowerCase().includes("eligible")) {
        return cardData.eligible;
      }
      return t.eligible;
    }
    if (cardData.statusType === "maybe") {
      if (cardData.eligible && !cardData.eligible.toLowerCase().includes("maybe")) {
        return cardData.eligible;
      }
      return t.maybe;
    }
    if (cardData.eligible && !cardData.eligible.toLowerCase().includes("not eligible") && !cardData.eligible.toLowerCase().includes("ineligible")) {
      return cardData.eligible;
    }
    return t.notEligible;
  };

  const badgeText = getBadgeLabel();

  const handleCopyChecklist = () => {
    let checklist = `📋 ${t.schemeEligibility} - ${t.documentsToBring}\n`;
    checklist += `Status: ${badgeText}\n\n`;
    checklist += `✅ ${t.mustBring}:\n`;
    cardData.mustBring.forEach((d) => {
      checklist += `• [ ] ${d}\n`;
    });
    if (cardData.mayBeAsked.length > 0) {
      checklist += `\n📌 ${t.mayBeAskedFor}:\n`;
      cardData.mayBeAsked.forEach((d) => {
        checklist += `• [ ] ${d}\n`;
      });
    }
    if (cardData.steps.length > 0) {
      checklist += `\n📍 ${t.whatToDoNext}:\n`;
      cardData.steps.forEach((step, idx) => {
        checklist += `${idx + 1}. ${step}\n`;
      });
    }
    checklist += `\n⚠️ ${t.confirmWithOffice}\n`;

    navigator.clipboard.writeText(checklist).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    });
  };

  const handlePrint = () => {
    window.print();
  };

  // Text for Read Aloud button
  const textToRead = [
    `${t.schemeEligibility}: ${badgeText}.`,
    cardData.why ? `${t.why}: ${cardData.why}.` : "",
    cardData.mustBring.length > 0 ? `${t.mustBring}: ${cardData.mustBring.join(", ")}.` : "",
    cardData.steps.length > 0 ? `${t.whatToDoNext}: ${cardData.steps.join(". ")}.` : "",
  ].filter(Boolean).join(" ");

  // Badge configurations
  const badgeConfig = {
    eligible: {
      border: "border-emerald-300 dark:border-emerald-700",
      bg: "bg-emerald-50/50 dark:bg-emerald-950/20",
      badge: "bg-emerald-600 text-white",
      icon: <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400 shrink-0" />,
      label: badgeText,
    },
    maybe: {
      border: "border-amber-300 dark:border-amber-700",
      bg: "bg-amber-50/50 dark:bg-amber-950/20",
      badge: "bg-amber-600 text-white",
      icon: <AlertCircle className="w-5 h-5 text-amber-600 dark:text-amber-400 shrink-0" />,
      label: badgeText,
    },
    ineligible: {
      border: "border-rose-300 dark:border-rose-700",
      bg: "bg-rose-50/50 dark:bg-rose-950/20",
      badge: "bg-rose-600 text-white",
      icon: <XCircle className="w-5 h-5 text-rose-600 dark:text-rose-400 shrink-0" />,
      label: badgeText,
    },
  }[cardData.statusType];

  return (
    <>
      <div
        className={`printable-result-card w-full my-3 p-5 rounded-3xl border-2 ${badgeConfig.border} ${badgeConfig.bg} bg-white dark:bg-slate-900 shadow-sm text-slate-900 dark:text-slate-100 transition-all text-base leading-relaxed`}
      >
        {/* Header bar: Status Badge + Action Buttons */}
        <div className="flex flex-wrap items-center justify-between gap-3 pb-3.5 border-b border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-2.5">
            {badgeConfig.icon}
            <div>
              <span className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 block">
                {t.schemeEligibility}
              </span>
              <div className="flex items-center gap-2 mt-0.5">
                <span
                  className={`inline-flex items-center px-3 py-1 rounded-full text-xs font-bold shadow-xs ${badgeConfig.badge}`}
                >
                  {badgeConfig.label}
                </span>
              </div>
            </div>
          </div>

          {/* Action Buttons */}
          <div className="flex flex-wrap items-center gap-2 print:hidden ml-auto">
            {/* Read Aloud Button */}
            <SpeechButton textToRead={textToRead} language={language} />

            {/* Print Visit Slip Button */}
            <button
              type="button"
              onClick={() => setShowVisitSlip(true)}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-teal-50 hover:bg-teal-100 dark:bg-teal-950/60 dark:hover:bg-teal-900/80 text-teal-900 dark:text-teal-200 border border-teal-300 dark:border-teal-700 rounded-xl shadow-xs transition active:scale-95 min-h-[38px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
              title="Print official one-page visit slip for health centre"
              aria-label={t.printVisitSlip}
            >
              <FileCheck className="w-3.5 h-3.5 text-teal-700 dark:text-teal-400" />
              <span>{t.printVisitSlip}</span>
            </button>

            {/* Copy Checklist */}
            <button
              type="button"
              onClick={handleCopyChecklist}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-xl shadow-xs transition active:scale-95 min-h-[38px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
              title={t.copyChecklist}
              aria-label={t.copyChecklist}
            >
              {copied ? (
                <>
                  <Check className="w-3.5 h-3.5 text-emerald-600 dark:text-emerald-400" />
                  <span className="text-emerald-700 dark:text-emerald-300">{t.copied}</span>
                </>
              ) : (
                <>
                  <Copy className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
                  <span>{t.copyChecklist}</span>
                </>
              )}
            </button>

            {/* Quick Print Card Button */}
            <button
              type="button"
              onClick={handlePrint}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-bold bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-700 dark:text-slate-200 border border-slate-300 dark:border-slate-700 rounded-xl shadow-xs transition active:scale-95 min-h-[38px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer"
              title={t.print}
              aria-label={t.print}
            >
              <Printer className="w-3.5 h-3.5 text-slate-600 dark:text-slate-400" />
              <span>{t.print}</span>
            </button>
          </div>
        </div>

        {/* Why Section */}
        {cardData.why && (
          <div className="mt-4">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-600 dark:text-slate-400 mb-1.5">
              {t.why}
            </h4>
            <p className="text-base text-slate-800 dark:text-slate-200 leading-relaxed font-normal">
              {cardData.why}
            </p>
          </div>
        )}

        {/* Documents to bring Section (Interactive Checkboxes) */}
        <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
          <div className="flex items-center gap-1.5 mb-2.5">
            <FileText className="w-4 h-4 text-teal-700 dark:text-teal-400" />
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
              {t.documentsToBring}
            </h4>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
            {/* Must bring */}
            <div className="bg-slate-50/80 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700">
              <span className="text-xs font-bold text-emerald-800 dark:text-emerald-400 uppercase tracking-wide block mb-2">
                {t.mustBring}
              </span>
              <div className="space-y-2">
                {cardData.mustBring.map((doc, idx) => {
                  const isChecked = !!checkedDocs[`must-${idx}`];
                  return (
                    <label
                      key={idx}
                      onClick={() => toggleDoc(`must-${idx}`)}
                      className="flex items-start gap-2.5 cursor-pointer p-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition select-none"
                    >
                      <input
                        type="checkbox"
                        checked={isChecked}
                        onChange={() => {}}
                        className="mt-1 w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 dark:border-slate-600 cursor-pointer"
                        aria-label={doc}
                      />
                      <span
                        className={`text-sm ${
                          isChecked
                            ? "line-through text-slate-400 dark:text-slate-500"
                            : "text-slate-900 dark:text-slate-100 font-medium"
                        }`}
                      >
                        {doc}
                      </span>
                    </label>
                  );
                })}
              </div>
            </div>

            {/* May be asked for */}
            {cardData.mayBeAsked.length > 0 && (
              <div className="bg-slate-50/80 dark:bg-slate-800/60 p-3.5 rounded-2xl border border-slate-200 dark:border-slate-700">
                <span className="text-xs font-bold text-teal-800 dark:text-teal-400 uppercase tracking-wide block mb-2">
                  {t.mayBeAskedFor}
                </span>
                <div className="space-y-2">
                  {cardData.mayBeAsked.map((doc, idx) => {
                    const isChecked = !!checkedDocs[`may-${idx}`];
                    return (
                      <label
                        key={idx}
                        onClick={() => toggleDoc(`may-${idx}`)}
                        className="flex items-start gap-2.5 cursor-pointer p-1 rounded-lg hover:bg-white dark:hover:bg-slate-800 transition select-none"
                      >
                        <input
                          type="checkbox"
                          checked={isChecked}
                          onChange={() => {}}
                          className="mt-1 w-4 h-4 rounded text-teal-600 focus:ring-teal-500 border-slate-300 dark:border-slate-600 cursor-pointer"
                          aria-label={doc}
                        />
                        <span
                          className={`text-sm ${
                            isChecked
                              ? "line-through text-slate-400 dark:text-slate-500"
                              : "text-slate-900 dark:text-slate-100 font-medium"
                          }`}
                        >
                          {doc}
                        </span>
                      </label>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* What to do next (Numbered steps) */}
        {cardData.steps.length > 0 && (
          <div className="mt-5 pt-4 border-t border-slate-200 dark:border-slate-800">
            <div className="flex items-center gap-1.5 mb-2.5">
              <ListOrdered className="w-4 h-4 text-teal-700 dark:text-teal-400" />
              <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 dark:text-slate-300">
                {t.whatToDoNext}
              </h4>
            </div>
            <ol className="space-y-2">
              {cardData.steps.map((step, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-sm sm:text-base text-slate-800 dark:text-slate-200"
                >
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                    {idx + 1}
                  </span>
                  <span className="leading-relaxed">{step}</span>
                </li>
              ))}
            </ol>
          </div>
        )}

        {/* Amber strip: Confirm with your local health office before travelling */}
        <div className="mt-4 p-3 bg-amber-50 dark:bg-amber-950/40 border border-amber-200 dark:border-amber-800 rounded-xl text-xs sm:text-sm text-amber-900 dark:text-amber-200 font-semibold flex items-center gap-2">
          <AlertTriangle className="w-4 h-4 text-amber-600 dark:text-amber-400 shrink-0" />
          <span>{t.confirmWithOffice}</span>
        </div>

        {/* Footer: Source + Ask Follow-up if available */}
        <div className="mt-4 pt-3 border-t border-slate-200 dark:border-slate-800 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-600 dark:text-slate-400">
          {cardData.source && (
            <span>
              <strong>{t.source}:</strong> {cardData.source}
            </span>
          )}

          {onAskFollowUp && (
            <button
              type="button"
              onClick={() =>
                onAskFollowUp(
                  `I checked eligibility (Status: ${badgeText}). Why: ${cardData.why}. Can you tell me more about how to find the nearest hospital and prepare these documents?`
                )
              }
              className="inline-flex items-center gap-1.5 text-teal-700 dark:text-teal-400 font-bold hover:underline ml-auto cursor-pointer"
            >
              <span>{t.askFollowUp} →</span>
            </button>
          )}
        </div>
      </div>

      {/* Visit Slip Modal */}
      {showVisitSlip && (
        <VisitSlip
          cardData={cardData}
          language={language}
          onClose={() => setShowVisitSlip(false)}
        />
      )}
    </>
  );
};
