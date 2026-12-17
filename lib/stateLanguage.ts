export interface LanguageOption {
  code: string;
  name: string;
  nativeName: string;
}

export const SUPPORTED_LANGUAGES: LanguageOption[] = [
  { code: "en-IN", name: "English", nativeName: "English" },
  { code: "hi-IN", name: "Hindi", nativeName: "हिन्दी" },
  { code: "kn-IN", name: "Kannada", nativeName: "ಕನ್ನಡ" },
  { code: "ta-IN", name: "Tamil", nativeName: "தமிழ்" },
  { code: "te-IN", name: "Telugu", nativeName: "తెలుగు" },
  { code: "mr-IN", name: "Marathi", nativeName: "मराठी" },
  { code: "bn-IN", name: "Bengali", nativeName: "বাংলা" },
  { code: "ml-IN", name: "Malayalam", nativeName: "മലയാളം" },
];

export const STATE_TO_LANGUAGE_MAP: Record<string, string> = {
  "Karnataka": "kn-IN",
  "Tamil Nadu": "ta-IN",
  "Puducherry": "ta-IN",
  "Pondicherry": "ta-IN",
  "Andhra Pradesh": "te-IN",
  "Telangana": "te-IN",
  "Kerala": "ml-IN",
  "Maharashtra": "mr-IN",
  "West Bengal": "bn-IN",
  "Uttar Pradesh": "hi-IN",
  "Bihar": "hi-IN",
  "Madhya Pradesh": "hi-IN",
  "Rajasthan": "hi-IN",
  "Delhi": "hi-IN",
  "National Capital Territory of Delhi": "hi-IN",
  "Haryana": "hi-IN",
  "Uttarakhand": "hi-IN",
  "Himachal Pradesh": "hi-IN",
  "Jharkhand": "hi-IN",
  "Chhattisgarh": "hi-IN",
};

/**
 * Maps an Indian state name to its primary language code.
 * Falls back to "en-IN" if not found or outside listed states.
 */
export function getLanguageForState(stateName?: string | null): string {
  if (!stateName) return "en-IN";
  const cleanState = stateName.trim();
  
  // Exact match
  if (STATE_TO_LANGUAGE_MAP[cleanState]) {
    return STATE_TO_LANGUAGE_MAP[cleanState];
  }
  
  // Case-insensitive / partial match
  const stateLower = cleanState.toLowerCase();
  for (const [key, langCode] of Object.entries(STATE_TO_LANGUAGE_MAP)) {
    if (key.toLowerCase() === stateLower || stateLower.includes(key.toLowerCase())) {
      return langCode;
    }
  }

  return "en-IN";
}

export function getLanguageOption(code: string): LanguageOption {
  return (
    SUPPORTED_LANGUAGES.find((lang) => lang.code === code) ||
    SUPPORTED_LANGUAGES[0]
  );
}
