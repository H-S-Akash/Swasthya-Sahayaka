import React from "react";
import { ArrowRight, Sparkles } from "lucide-react";

export interface QuickChipsProps {
  onSelectChip: (question: string) => void;
  disabled?: boolean;
}

export const DEFAULT_QUICK_CHIPS = [
  "Am I eligible for PM-JAY?",
  "Which documents do I need?",
  "I am 70 or above",
  "मैं ऑटो/रिक्शा चालक हूँ",
];

export const QuickChips: React.FC<QuickChipsProps> = ({
  onSelectChip,
  disabled = false,
}) => {
  return (
    <div className="w-full flex flex-col gap-2.5 mt-4">
      <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-teal-800 px-1">
        <Sparkles className="w-3.5 h-3.5 text-teal-600" />
        <span>Common questions at village centres:</span>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        {DEFAULT_QUICK_CHIPS.map((chip, idx) => (
          <button
            key={idx}
            type="button"
            disabled={disabled}
            onClick={() => onSelectChip(chip)}
            className="w-full p-3.5 bg-white hover:bg-teal-50/70 border border-teal-100 hover:border-teal-300 rounded-2xl text-left text-base text-slate-800 font-medium shadow-xs hover:shadow-sm transition active:scale-[0.98] flex items-center justify-between group min-h-[50px] disabled:opacity-50"
          >
            <span className="leading-snug">{chip}</span>
            <ArrowRight className="w-4 h-4 text-teal-600 shrink-0 opacity-60 group-hover:opacity-100 group-hover:translate-x-1 transition" />
          </button>
        ))}
      </div>
    </div>
  );
};
