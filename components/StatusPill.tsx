import React from "react";

export interface StatusPillProps {
  provider: "gemini" | "ollama" | "rules" | "demo";
  modelName?: string;
}

export const StatusPill: React.FC<StatusPillProps> = ({ provider, modelName }) => {
  let label = "Demo";
  let bgClass = "bg-orange-900/75 text-orange-200 border-orange-400/50 backdrop-blur-md";
  let dotClass = "bg-orange-400";

  if (provider === "gemini") {
    const cleanModel = modelName || "gemini-2.5-flash";
    label = `Online · ${cleanModel}`;
    bgClass = "bg-emerald-900/70 text-emerald-200 border-emerald-400/40 backdrop-blur-md";
    dotClass = "bg-emerald-400";
  } else if (provider === "ollama") {
    const cleanModel = modelName || "gemma3:4b";
    label = `Offline · ${cleanModel}`;
    bgClass = "bg-sky-900/70 text-sky-200 border-sky-400/40 backdrop-blur-md";
    dotClass = "bg-sky-400";
  } else if (provider === "rules") {
    label = "Offline rules";
    bgClass = "bg-slate-700/80 text-slate-200 border-slate-400/40 backdrop-blur-md";
    dotClass = "bg-slate-300";
  } else if (provider === "demo") {
    label = "Demo";
    bgClass = "bg-orange-900/75 text-orange-200 border-orange-400/50 backdrop-blur-md";
    dotClass = "bg-orange-400";
  }

  return (
    <span
      className={`inline-flex items-center gap-1.5 px-2.5 py-0.5 sm:px-3 sm:py-1 rounded-full text-[11px] sm:text-xs font-semibold border shadow-xs tracking-wide transition-colors ${bgClass}`}
      title={provider === "rules" ? "Offline rule engine" : provider === "demo" ? "Demo fallback" : `Provider: ${provider}, Model: ${modelName || "default"}`}
      aria-label={`System status: ${label}`}
    >
      <span className={`w-2 h-2 rounded-full ${dotClass} animate-pulse shrink-0`} />
      <span className="truncate max-w-[160px] sm:max-w-none">{label}</span>
    </span>
  );
};
