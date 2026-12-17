import type { ResultCardData } from "./parseResultCard.ts";
import { getFallbackTranslations } from "./i18n.ts";

export type LocationType = "village" | "city";
export type AgeGroup = "below_70" | "70_plus";

export type RuralDeprivation =
  | "kucha_room"      // D1: Only one kucha room
  | "no_adult_16_59"  // D2: No adult aged 16-59
  | "female_headed"   // D3: Female-headed with no adult male
  | "disabled_member" // D4: Disabled member and no able-bodied adult
  | "sc_st"           // D5: SC/ST family
  | "landless_labour" // D7: Landless, earns from manual labour
  | "none";

export type UrbanCategory =
  | "rickshaw_puller"
  | "domestic_worker"
  | "street_vendor"
  | "construction_worker"
  | "sweeper"
  | "tailor"
  | "driver"
  | "shop_worker"
  | "electrician"
  | "washerman"
  | "ragpicker"
  | "other";

export type SpecialGroup =
  | "asha_anganwadi"
  | "bocw"
  | "none";

export interface GuidedEligibilityInputs {
  location: LocationType;
  age: AgeGroup;
  ruralDeprivations?: RuralDeprivation[];
  urbanCategory?: UrbanCategory;
  specialGroup: SpecialGroup;
}

export function formatResultCardToMarkdown(card: ResultCardData): string {
  let md = `**Eligible?** ${card.eligible}\n\n`;
  if (card.why) {
    md += `**Why:** ${card.why}\n\n`;
  }
  md += `**Documents to bring:**\n`;
  if (card.mustBring && card.mustBring.length > 0) {
    md += `* Must bring: ${card.mustBring.join(", ")}\n`;
  }
  if (card.mayBeAsked && card.mayBeAsked.length > 0) {
    md += `* May be asked for: ${card.mayBeAsked.join(", ")}\n`;
  }
  md += `\n**What to do next:**\n`;
  if (card.steps && card.steps.length > 0) {
    card.steps.forEach((step, idx) => {
      md += `${idx + 1}. ${step}\n`;
    });
  }
  if (card.source) {
    md += `\n**Source:** ${card.source}`;
  }
  return md;
}

const URBAN_11_CATEGORIES: UrbanCategory[] = [
  "rickshaw_puller",
  "domestic_worker",
  "street_vendor",
  "construction_worker",
  "sweeper",
  "tailor",
  "driver",
  "shop_worker",
  "electrician",
  "washerman",
  "ragpicker",
];

const RURAL_CRITERIA_LIST: RuralDeprivation[] = [
  "kucha_room",
  "no_adult_16_59",
  "female_headed",
  "disabled_member",
  "sc_st",
  "landless_labour",
];

/**
 * Pure rule-based eligibility evaluation adhering to:
 * 1. Age 70+ => eligible (Ayushman Vay Vandana)
 * 2. Special group: ASHA/anganwadi or BOCW worker => eligible
 * 3. Rural D1, D2, D3, D4, D5, D7 => eligible
 * 4. 11 Urban categories => eligible
 * 5. Otherwise => "Maybe - check with your health office"
 * NOTE: Never mentions an income limit anywhere.
 */
export function checkGuidedEligibility(
  inputs: GuidedEligibilityInputs,
  languageCode: string = "en-IN"
): ResultCardData {
  const { rules } = getFallbackTranslations(languageCode);

  // Rule 1: Age 70+ (Ayushman Vay Vandana)
  if (inputs.age === "70_plus") {
    return {
      eligible: rules.eligibleYes,
      statusType: "eligible",
      why: rules.seniorWhy,
      mustBring: rules.seniorMustBring,
      mayBeAsked: rules.seniorMayBeAsked,
      steps: rules.seniorSteps,
      whatToDoNext: rules.seniorSteps[0] || "",
      rawText: "",
      source: rules.sourceText,
    };
  }

  // Rule 2: Special groups (ASHA/Anganwadi, Construction worker BOCW)
  if (inputs.specialGroup === "asha_anganwadi" || inputs.specialGroup === "bocw") {
    const isAsha = inputs.specialGroup === "asha_anganwadi";
    return {
      eligible: rules.eligibleYes,
      statusType: "eligible",
      why: isAsha ? rules.ashaWhy : rules.bocwWhy,
      mustBring: isAsha ? rules.ashaMustBring : rules.bocwMustBring,
      mayBeAsked: rules.workerMayBeAsked,
      steps: rules.workerSteps,
      whatToDoNext: rules.workerSteps[0] || "",
      rawText: "",
      source: rules.sourceText,
    };
  }

  // Rule 3: Rural D1, D2, D3, D4, D5, D7
  if (inputs.location === "village") {
    const selectedDeprivations = inputs.ruralDeprivations || [];
    const hasEligibleDeprivation = selectedDeprivations.some((dep) =>
      RURAL_CRITERIA_LIST.includes(dep)
    );

    if (hasEligibleDeprivation) {
      return {
        eligible: rules.eligibleYes,
        statusType: "eligible",
        why: rules.ruralWhy,
        mustBring: rules.ruralMustBring,
        mayBeAsked: rules.ruralMayBeAsked,
        steps: rules.ruralSteps,
        whatToDoNext: rules.ruralSteps[0] || "",
        rawText: "",
        source: rules.sourceText,
      };
    }
  }

  // Rule 4: The 11 Urban Categories
  if (inputs.location === "city") {
    if (inputs.urbanCategory && URBAN_11_CATEGORIES.includes(inputs.urbanCategory)) {
      return {
        eligible: rules.eligibleYes,
        statusType: "eligible",
        why: rules.urbanWhy,
        mustBring: rules.urbanMustBring,
        mayBeAsked: rules.urbanMayBeAsked,
        steps: rules.urbanSteps,
        whatToDoNext: rules.urbanSteps[0] || "",
        rawText: "",
        source: rules.sourceText,
      };
    }
  }

  // Rule 5: Otherwise -> "Maybe - check with your health office" (Never mention income limit)
  return {
    eligible: rules.eligibleMaybe,
    statusType: "maybe",
    why: rules.maybeWhy,
    mustBring: rules.maybeMustBring,
    mayBeAsked: rules.maybeMayBeAsked,
    steps: rules.maybeSteps,
    whatToDoNext: rules.maybeSteps[0] || "",
    rawText: "",
    source: rules.sourceText,
  };
}

/**
 * Extracts a numeric age from multilingual text when associated with years/age cues.
 */
function extractAgeFromMessage(text: string): number | null {
  const normalized = text
    // Convert Devanagari and Kannada digits to ASCII digits
    .replace(/[\u0966-\u096F]/g, (c) => String(c.charCodeAt(0) - 0x0966))
    .replace(/[\u0CE6-\u0CEF]/g, (c) => String(c.charCodeAt(0) - 0x0CE6));

  // Pattern 1: number followed by years/yrs/year old/age/वर्ष/साल/ವರ್ಷ
  const afterNumRegex = /(\d{2,3})\s*(?:\+?\s*)?(?:years?(?:\s+old)?|yrs?|yr|age|saal|sal|baras|varsh|ವರ್ಷ|वर्ष|साल|आयु|வயது|వయస్సు|বছর|വയസ്സ്)/i;
  const m1 = normalized.match(afterNumRegex);
  if (m1) {
    const n = parseInt(m1[1], 10);
    if (!Number.isNaN(n) && n > 0 && n <= 130) return n;
  }

  // Pattern 2: age / aged / i am followed by number
  const beforeNumRegex = /\b(?:age|aged|i am|i'm|उम्र|आयु|ವಯಸ್ಸು)\s*(?:is|:|=)?\s*(\d{2,3})\b/i;
  const m2 = normalized.match(beforeNumRegex);
  if (m2) {
    const n = parseInt(m2[1], 10);
    if (!Number.isNaN(n) && n > 0 && n <= 130) return n;
  }

  return null;
}

/**
 * Rule-based local fallback when both Gemini and Ollama fail.
 * Reads the last user message and checks:
 * 1. Age >= 70 => Ayushman Vay Vandana eligible card
 * 2. ASHA / Anganwadi / BOCW keywords
 * 3. Urban 11 category keywords
 * 4. Rural deprivation keywords (SC, ST, landless, disabled, female-headed, kucha)
 * Otherwise asks a short follow-up question in the selected language.
 * Never mentions an income limit.
 */
export function evaluateMessageEligibility(
  lastUserMessage: string,
  languageCode: string = "en-IN"
): { matched: boolean; reply: string; cardData?: ResultCardData } {
  const fb = getFallbackTranslations(languageCode);
  const msg = (lastUserMessage || "").trim();
  const q = msg.toLowerCase();

  // 1. Check Age >= 70
  const age = extractAgeFromMessage(msg);
  if (age !== null && age >= 70) {
    const cardData = checkGuidedEligibility(
      { location: "village", age: "70_plus", specialGroup: "none" },
      languageCode
    );
    return {
      matched: true,
      reply: formatResultCardToMarkdown(cardData),
      cardData,
    };
  }

  // 2. Check Special Groups: ASHA / Anganwadi / BOCW
  if (/\basha\b|anganwadi|आशा|आंगनवाड़ी|ಆಶಾ|ಅಂಗನವಾಡಿ/i.test(q)) {
    const cardData = checkGuidedEligibility(
      { location: "village", age: "below_70", specialGroup: "asha_anganwadi" },
      languageCode
    );
    return { matched: true, reply: formatResultCardToMarkdown(cardData), cardData };
  }

  if (/\bbocw\b|building and other construction/i.test(q)) {
    const cardData = checkGuidedEligibility(
      { location: "city", age: "below_70", urbanCategory: "construction_worker", specialGroup: "bocw" },
      languageCode
    );
    return { matched: true, reply: formatResultCardToMarkdown(cardData), cardData };
  }

  // 3. Check Urban Categories keywords
  const urbanMatch =
    /\b(rickshaw|auto\s*-?\s*driver|autodriver|domestic\s+worker|maid|street\s+vendor|vendor|hawker|construction|mason|sweeper|sanitation|tailor|shop\s+worker|electrician|mechanic|washerman|dhobi|ragpicker|rag\s+picker)\b/i.test(
      q
    ) || /(ರಿಕ್ಷಾ|ಆಟೋ\s*ಚಾಲಕ|ಮನೆಕೆಲಸ|ಬೀದಿ\s*ವ್ಯಾಪಾರಿ|ಕಟ್ಟಡ\s*ಕಾರ್ಮಿಕ|ಪೌರಕಾರ್ಮಿಕ|रिक्शा|ऑटो|घरेलू\s*कामगार|सफाई|दर्जी|धोबी|निर्माण\s*श्रमिक)/.test(msg);

  if (urbanMatch) {
    const cardData = checkGuidedEligibility(
      { location: "city", age: "below_70", urbanCategory: "rickshaw_puller", specialGroup: "none" },
      languageCode
    );
    return { matched: true, reply: formatResultCardToMarkdown(cardData), cardData };
  }

  // 4. Check Rural Criteria keywords
  const ruralDeprivations: RuralDeprivation[] = [];
  if (/\bsc\b|\bst\b|sc\/st|scheduled\s+caste|scheduled\s+tribe|ಪರಿಶಿಷ್ಟ|एससी|एसटी/i.test(q)) {
    ruralDeprivations.push("sc_st");
  }
  if (/landless|manual\s+labou?r|ಭೂಹೀನ|भूमिहीन/i.test(q)) {
    ruralDeprivations.push("landless_labour");
  }
  if (/disabled|handicapped|divyang|ಅಂಗವಿಕಲ|दिव्यांग/i.test(q)) {
    ruralDeprivations.push("disabled_member");
  }
  if (/female[\s-]+headed|no\s+adult\s+male|ಮಹಿಳಾ\s*ಪ್ರಧಾನ|महिला\s*प्रधान/i.test(q)) {
    ruralDeprivations.push("female_headed");
  }
  if (/kuch+a|kach+a|ಕಚ್ಚಾ|कच्चा/i.test(q)) {
    ruralDeprivations.push("kucha_room");
  }

  if (ruralDeprivations.length > 0) {
    const cardData = checkGuidedEligibility(
      { location: "village", age: "below_70", ruralDeprivations, specialGroup: "none" },
      languageCode
    );
    return { matched: true, reply: formatResultCardToMarkdown(cardData), cardData };
  }

  // 5. No rules matched -> short follow-up question in selected language
  return {
    matched: false,
    reply: fb.rulesFollowUpQuestion,
  };
}
