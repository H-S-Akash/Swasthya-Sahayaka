"use client";

import React, { useState, useEffect } from "react";
import {
  Home,
  Building2,
  Users,
  CheckCircle,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  HeartPulse,
  Briefcase,
  X,
} from "lucide-react";
import {
  checkGuidedEligibility,
  formatResultCardToMarkdown,
  GuidedEligibilityInputs,
  LocationType,
  AgeGroup,
  RuralDeprivation,
  UrbanCategory,
  SpecialGroup,
} from "@/lib/eligibility";
import { ResultCardData } from "@/lib/parseResultCard";
import { getTranslations } from "@/lib/i18n";

export interface GuidedCheckCardProps {
  language: string;
  onClose: () => void;
  onComplete: (cardData: ResultCardData, markdownText: string) => void;
}

export const GuidedCheckCard: React.FC<GuidedCheckCardProps> = ({
  language,
  onClose,
  onComplete,
}) => {
  const [step, setStep] = useState<number>(1);
  const [location, setLocation] = useState<LocationType>("village");
  const [age, setAge] = useState<AgeGroup>("below_70");
  const [ruralDeprivations, setRuralDeprivations] = useState<RuralDeprivation[]>([]);
  const [urbanCategory, setUrbanCategory] = useState<UrbanCategory>("rickshaw_puller");
  const [specialGroup, setSpecialGroup] = useState<SpecialGroup>("none");

  const t = getTranslations(language);
  const isLastStep = step === 4;

  // Toggle rural deprivation criterion
  const handleToggleRuralCriterion = (criterion: RuralDeprivation) => {
    if (criterion === "none") {
      setRuralDeprivations(["none"]);
      return;
    }

    setRuralDeprivations((prev) => {
      const filtered = prev.filter((c) => c !== "none");
      if (filtered.includes(criterion)) {
        return filtered.filter((c) => c !== criterion);
      } else {
        return [...filtered, criterion];
      }
    });
  };

  // Complete and finish guided check
  const handleFinish = () => {
    const inputs: GuidedEligibilityInputs = {
      location,
      age,
      ruralDeprivations: location === "village" ? (ruralDeprivations.length > 0 ? ruralDeprivations : ["none"]) : undefined,
      urbanCategory: location === "city" ? urbanCategory : undefined,
      specialGroup,
    };

    const calculated = checkGuidedEligibility(inputs, language);
    const markdown = formatResultCardToMarkdown(calculated);
    onComplete(calculated, markdown);
  };

  // Advance step or finish
  const handleContinue = () => {
    if (isLastStep) {
      handleFinish();
    } else {
      setStep((prev) => Math.min(prev + 1, 4));
    }
  };

  // Back step
  const handleBack = () => {
    if (step > 1) {
      setStep((prev) => prev - 1);
    }
  };

  // Keyboard navigation: Enter to continue, Escape to close
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Enter") {
        e.preventDefault();
        handleContinue();
      } else if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [step, location, age, ruralDeprivations, urbanCategory, specialGroup]);

  const ruralOptions: { id: RuralDeprivation; label: string }[] = [
    { id: "kucha_room", label: t.kuchaRoom },
    { id: "no_adult_16_59", label: t.noAdult1659 },
    { id: "female_headed", label: t.femaleHeaded },
    { id: "disabled_member", label: t.disabledMember },
    { id: "sc_st", label: t.scStFamily },
    { id: "landless_labour", label: t.landlessLabour },
    { id: "none", label: t.noneOfThese },
  ];

  const urbanOptions: { id: UrbanCategory; label: string }[] = [
    { id: "rickshaw_puller", label: t.rickshawPuller },
    { id: "domestic_worker", label: t.domesticWorker },
    { id: "street_vendor", label: t.streetVendor },
    { id: "construction_worker", label: t.constructionWorker },
    { id: "sweeper", label: t.sweeper },
    { id: "tailor", label: t.tailor },
    { id: "driver", label: t.driver },
    { id: "shop_worker", label: t.shopWorker },
    { id: "electrician", label: t.electrician },
    { id: "washerman", label: t.washerman },
    { id: "ragpicker", label: t.ragpicker },
    { id: "other", label: t.otherOccupation },
  ];

  const continueButtonText = isLastStep ? t.seeResult : t.continue;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={t.guidedCheckTitle}
      className="fixed inset-0 z-[100] bg-white dark:bg-slate-900 text-slate-900 dark:text-slate-100 flex flex-col w-full h-full overflow-hidden animate-fade-in"
    >
      {/* 1. TOP HEADER: title, step number (e.g. "Step 3 of 4"), top-right Continue button, and Close (X) button */}
      <header className="border-b border-slate-200 dark:border-slate-800 bg-white dark:bg-slate-900 px-4 py-3 sm:px-6 shrink-0 z-20">
        <div className="max-w-3xl mx-auto flex items-center justify-between gap-3">
          {/* Title & Step info */}
          <div className="flex items-center gap-2.5">
            <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shadow-xs shrink-0">
              <HeartPulse className="w-5 h-5" />
            </div>
            <div>
              <h2 className="text-sm sm:text-base font-extrabold text-slate-900 dark:text-slate-100 leading-tight">
                {t.guidedCheckTitle}
              </h2>
              <span className="text-xs text-teal-700 dark:text-teal-400 font-bold block">
                {t.guidedStepIndicator.replace("{step}", step.toString())}
              </span>
            </div>
          </div>

          {/* Top-Right Action Controls: Continue Button + Close Button */}
          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={handleContinue}
              className="inline-flex items-center gap-1.5 px-3.5 py-1.5 text-xs sm:text-sm font-bold bg-teal-600 hover:bg-teal-700 text-white rounded-xl shadow-xs transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer min-h-[38px]"
              title={`${continueButtonText} (Enter)`}
            >
              <span>{continueButtonText}</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </button>

            <button
              type="button"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-slate-700 dark:hover:text-slate-200 hover:bg-slate-100 dark:hover:bg-slate-800 rounded-xl transition cursor-pointer min-h-[38px] min-w-[38px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-teal-500"
              aria-label={t.cancel}
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress Line */}
        <div className="w-full bg-slate-100 dark:bg-slate-800 h-1 mt-2.5 rounded-full overflow-hidden">
          <div
            className="bg-teal-600 h-full transition-all duration-300"
            style={{ width: `${(step / 4) * 100}%` }}
          />
        </div>
      </header>

      {/* 2. MIDDLE: scrollable area (flex-1, overflow-y-auto) containing question and options */}
      <main className="flex-1 overflow-y-auto px-4 py-6 sm:px-6">
        <div className="max-w-2xl mx-auto w-full space-y-5">
          {/* STEP 1: Where do you live? Village / City */}
          {step === 1 && (
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
                {t.step1Title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setLocation("village")}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[72px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    location === "village"
                      ? "bg-teal-50/80 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 shadow-sm"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Home className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-bold block">
                      {t.village}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {t.villageSubtitle}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setLocation("city")}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[72px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    location === "city"
                      ? "bg-teal-50/80 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 shadow-sm"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Building2 className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-bold block">
                      {t.city}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {t.citySubtitle}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 2: Age: Below 70 / 70 or above */}
          {step === 2 && (
            <div className="space-y-4">
              <h3 className="text-xl sm:text-2xl font-black text-slate-900 dark:text-slate-100">
                {t.step2Title}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
                <button
                  type="button"
                  onClick={() => setAge("below_70")}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[72px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    age === "below_70"
                      ? "bg-teal-50/80 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 shadow-sm"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Users className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-bold block">
                      {t.below70}
                    </span>
                    <span className="text-xs text-slate-500 dark:text-slate-400">
                      {t.below70Subtitle}
                    </span>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => setAge("70_plus")}
                  className={`flex items-center gap-4 p-5 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[72px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    age === "70_plus"
                      ? "bg-amber-50/90 dark:bg-amber-950/60 border-amber-500 text-amber-950 dark:text-amber-100 shadow-sm"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-amber-300"
                  }`}
                >
                  <div className="w-12 h-12 rounded-xl bg-amber-100 dark:bg-amber-900/60 text-amber-800 dark:text-amber-300 flex items-center justify-center shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <span className="text-base sm:text-lg font-bold block">
                      {t.age70Plus}
                    </span>
                    <span className="text-xs text-amber-700 dark:text-amber-400 font-semibold">
                      {t.age70PlusSubtitle}
                    </span>
                  </div>
                </button>
              </div>
            </div>
          )}

          {/* STEP 3 (VILLAGE): Rural deprivation criteria (select all that apply) */}
          {step === 3 && location === "village" && (
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100">
                {t.step3VillageTitle}
              </h3>

              <div className="space-y-2.5 pt-1">
                {ruralOptions.map((opt) => {
                  const isSelected = ruralDeprivations.includes(opt.id);
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => handleToggleRuralCriterion(opt.id)}
                      className={`w-full flex items-center gap-3.5 p-4 rounded-2xl border-2 transition text-left active:scale-[0.99] min-h-[52px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                        isSelected
                          ? "bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-xs"
                          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:bg-slate-50 dark:hover:bg-slate-700"
                      }`}
                      aria-pressed={isSelected}
                    >
                      <div
                        className={`w-5 h-5 rounded-md border-2 flex items-center justify-center shrink-0 ${
                          isSelected
                            ? "bg-teal-600 border-teal-600 text-white"
                            : "border-slate-400 dark:border-slate-500"
                        }`}
                      >
                        {isSelected && <CheckCircle className="w-3.5 h-3.5 stroke-3" />}
                      </div>
                      <span className="text-sm sm:text-base leading-snug">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 3 (CITY): Urban occupation category (11 categories) */}
          {step === 3 && location === "city" && (
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100">
                {t.step3CityTitle}
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1">
                {urbanOptions.map((opt) => {
                  const isSelected = urbanCategory === opt.id;
                  return (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setUrbanCategory(opt.id)}
                      className={`flex items-center gap-3 p-4 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[52px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                        isSelected
                          ? "bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-xs"
                          : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                      }`}
                    >
                      <Briefcase className="w-4 h-4 text-teal-600 shrink-0" />
                      <span className="text-sm font-semibold">{opt.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Special group */}
          {step === 4 && (
            <div className="space-y-4">
              <h3 className="text-lg sm:text-xl font-black text-slate-900 dark:text-slate-100">
                {t.step4Title}
              </h3>

              <div className="space-y-3 pt-1">
                <button
                  type="button"
                  onClick={() => setSpecialGroup("asha_anganwadi")}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[60px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    specialGroup === "asha_anganwadi"
                      ? "bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-xs"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <HeartPulse className="w-5 h-5" />
                  </div>
                  <span className="text-base font-bold">{t.ashaAnganwadi}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpecialGroup("bocw")}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[60px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    specialGroup === "bocw"
                      ? "bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-xs"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-teal-100 dark:bg-teal-900/60 text-teal-700 dark:text-teal-300 flex items-center justify-center shrink-0">
                    <Briefcase className="w-5 h-5" />
                  </div>
                  <span className="text-base font-bold">{t.bocwWorker}</span>
                </button>

                <button
                  type="button"
                  onClick={() => setSpecialGroup("none")}
                  className={`w-full flex items-center gap-4 p-4 rounded-2xl border-2 transition text-left active:scale-[0.98] min-h-[60px] focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer ${
                    specialGroup === "none"
                      ? "bg-teal-50 dark:bg-teal-950/60 border-teal-500 text-teal-950 dark:text-teal-100 font-bold shadow-xs"
                      : "bg-white dark:bg-slate-800 border-slate-200 dark:border-slate-700 text-slate-800 dark:text-slate-200 hover:border-teal-300"
                  }`}
                >
                  <div className="w-10 h-10 rounded-xl bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-400 flex items-center justify-center shrink-0">
                    <Users className="w-5 h-5" />
                  </div>
                  <span className="text-base font-bold">{t.noSpecialGroup}</span>
                </button>
              </div>
            </div>
          )}
        </div>
      </main>

      {/* 3. BOTTOM FOOTER: "Back" and large "Continue" (or "See result" on step 4), always visible, padding-bottom: max(16px, env(safe-area-inset-bottom)) */}
      <footer
        className="bg-white dark:bg-slate-900 border-t border-slate-200 dark:border-slate-800 px-4 py-3 sm:px-6 shrink-0 z-20"
        style={{ paddingBottom: "max(16px, env(safe-area-inset-bottom, 16px))" }}
      >
        <div className="max-w-2xl mx-auto flex items-center gap-3">
          {step > 1 ? (
            <button
              type="button"
              onClick={handleBack}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-700 dark:text-slate-200 font-bold hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer min-h-[50px] text-sm sm:text-base shrink-0"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>{t.back}</span>
            </button>
          ) : (
            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center justify-center gap-1.5 px-5 py-3.5 rounded-2xl border-2 border-slate-200 dark:border-slate-700 text-slate-600 dark:text-slate-400 font-semibold hover:bg-slate-100 dark:hover:bg-slate-800 transition active:scale-95 focus:outline-none focus:ring-2 focus:ring-teal-500 cursor-pointer min-h-[50px] text-sm shrink-0"
            >
              <span>{t.cancel}</span>
            </button>
          )}

          <button
            type="button"
            onClick={handleContinue}
            className="flex-1 inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-2xl bg-teal-600 hover:bg-teal-700 text-white font-extrabold text-base shadow-md shadow-teal-600/25 transition active:scale-[0.98] focus:outline-none focus:ring-3 focus:ring-teal-500 cursor-pointer min-h-[50px]"
          >
            <span>{continueButtonText}</span>
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
      </footer>
    </div>
  );
};
