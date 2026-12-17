import React, { useRef } from "react";
import { Globe2, MapPin } from "lucide-react";
import {
  SUPPORTED_LANGUAGES,
  getLanguageOption,
} from "@/lib/stateLanguage";
import { getTranslations } from "@/lib/i18n";

export interface LanguageSelectProps {
  selectedLanguage: string;
  onLanguageChange: (langCode: string) => void;
  detectedState?: string | null;
}

export const LanguageSelect: React.FC<LanguageSelectProps> = ({
  selectedLanguage,
  onLanguageChange,
  detectedState,
}) => {
  const selectRef = useRef<HTMLSelectElement>(null);
  const currentLang = getLanguageOption(selectedLanguage);
  const t = getTranslations(selectedLanguage);

  return (
    <div className="flex flex-col items-end gap-1">
      <div className="flex items-center gap-1.5 bg-white/15 backdrop-blur-md border border-white/25 hover:border-white/40 rounded-xl px-3 py-1.5 shadow-xs transition focus-within:ring-2 focus-within:ring-emerald-400">
        <Globe2 className="w-4 h-4 text-emerald-300 shrink-0" />
        <select
          ref={selectRef}
          value={selectedLanguage}
          onChange={(e) => onLanguageChange(e.target.value)}
          className="bg-transparent border-none text-xs sm:text-sm font-bold text-white focus:outline-none cursor-pointer pr-1"
          aria-label="Select Language"
        >
          {SUPPORTED_LANGUAGES.map((lang) => (
            <option
              key={lang.code}
              value={lang.code}
              className="text-slate-900 bg-white py-1"
            >
              {lang.nativeName} ({lang.name})
            </option>
          ))}
        </select>
      </div>

      {detectedState && (
        <div className="text-[11px] text-emerald-200 font-medium flex items-center gap-1 pr-1 drop-shadow-xs">
          <MapPin className="w-3 h-3 text-emerald-300" />
          <span>
            {t.detectedState}: <strong>{detectedState}</strong> → {currentLang.nativeName}
          </span>
          <button
            type="button"
            onClick={() => selectRef.current?.focus()}
            className="text-white underline font-semibold hover:text-emerald-300 ml-0.5 cursor-pointer"
          >
            {t.changeLanguage}
          </button>
        </div>
      )}
    </div>
  );
};
