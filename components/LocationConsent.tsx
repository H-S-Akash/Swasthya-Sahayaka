import React from "react";
import { MapPin } from "lucide-react";
import { getTranslations } from "@/lib/i18n";

export interface LocationConsentProps {
  onAllow: () => void;
  onChooseMyself: () => void;
  isLocating: boolean;
  language?: string;
}

export const LocationConsent: React.FC<LocationConsentProps> = ({
  onAllow,
  onChooseMyself,
  isLocating,
  language = "en-IN",
}) => {
  const t = getTranslations(language);

  return (
    <div className="mx-4 mt-3 p-4 bg-teal-50/80 border border-teal-200 rounded-2xl shadow-xs animate-in fade-in duration-300 print:hidden">
      <div className="flex items-start gap-3">
        <div className="w-9 h-9 rounded-xl bg-teal-600 text-white flex items-center justify-center shrink-0 mt-0.5 shadow-xs">
          <MapPin className="w-5 h-5" />
        </div>
        <div className="flex-1">
          <h3 className="text-sm font-bold text-teal-950">
            {t.locationConsentTitle}
          </h3>
          <p className="text-xs text-teal-900/90 mt-0.5 leading-relaxed">
            {t.locationConsentDesc}
          </p>

          <div className="mt-3 flex items-center gap-2">
            <button
              type="button"
              onClick={onAllow}
              disabled={isLocating}
              className="px-4 py-2 bg-teal-600 hover:bg-teal-700 text-white text-xs font-bold rounded-xl shadow-xs transition active:scale-95 disabled:opacity-50 min-h-[38px] cursor-pointer"
            >
              {isLocating ? "..." : t.locationConsentAllow}
            </button>
            <button
              type="button"
              onClick={onChooseMyself}
              disabled={isLocating}
              className="px-4 py-2 bg-white hover:bg-slate-100 text-slate-700 border border-slate-300 text-xs font-semibold rounded-xl shadow-xs transition min-h-[38px] cursor-pointer"
            >
              {t.locationConsentChooseMyself}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
