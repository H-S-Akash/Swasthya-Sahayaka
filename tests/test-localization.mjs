import { readFileSync } from "fs";
import { resolve } from "path";
import { getTranslations, TRANSLATIONS } from "../lib/i18n.ts";
import { SYSTEM_PROMPT, DEFAULT_PMJAY_PROMPT } from "../lib/systemPrompt.ts";

function runLocalizationTests() {
  console.log("================================================================");
  console.log("  SWASTHYA SAHAYAK - FULL LOCALIZATION TEST SUITE               ");
  console.log("================================================================\n");

  let passed = 0;
  let failed = 0;

  // Test 1: Verify all required Kannada (kn) values match user prompt exactly
  console.log("👉 [TEST 1] Kannada (kn-IN) prompt-specified strings");
  const kn = getTranslations("kn-IN");

  const expectedKannada = {
    appSubtitle: "ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅರ್ಹತೆಗಾಗಿ ಉಚಿತ ಸಮುದಾಯ ಸಾಧನ",
    welcomeHeading: "ನಮಸ್ತೆ! ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ಭಾರತ್ ಅರ್ಹತೆಯನ್ನು ಪರಿಶೀಲಿಸಿ",
    communityHelper: "ಸಮುದಾಯ ಸಹಾಯಕ",
    quickCheckButton: "ತ್ವರಿತ ಅರ್ಹತೆ ಪರಿಶೀಲನೆ (4 ಟ್ಯಾಪ್‌ಗಳು)",
    commonQuestionsLabel: "ಅಥವಾ ಸಾಮಾನ್ಯ ಪ್ರಶ್ನೆಗಳನ್ನು ಕೇಳಿ",
    chip1: "ನನಗೆ 72 ವರ್ಷ, ನನಗೆ ಆಯುಷ್ಮಾನ್ ಕಾರ್ಡ್ ಸಿಗಬಹುದೇ?",
    chip2: "ನಾನು ನಗರದಲ್ಲಿ ರಿಕ್ಷಾ ಚಾಲಕ, ನಾನು ಅರ್ಹನೇ?",
    questionsHistory: "ಪ್ರಶ್ನೆಗಳ ಇತಿಹಾಸ",
    historyEmpty: "ನಿಮ್ಮ ಇತ್ತೀಚಿನ ಪ್ರಶ್ನೆಗಳು ಇಲ್ಲಿ ಕಾಣಿಸುತ್ತವೆ.",
    officialPortals: "ಅಧಿಕೃತ ಪೋರ್ಟಲ್‌ಗಳು",
    aboutProject: "ಯೋಜನೆಯ ಬಗ್ಗೆ",
    back: "ಹಿಂದೆ",
    home: "ಮುಖಪುಟ",
    demoMode: "ಡೆಮೊ ಮೋಡ್",
    footerDisclaimer: "ಸ್ವತಂತ್ರ ಸಮುದಾಯ ಸಾಧನ. ಇದು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಸೇವೆಯಲ್ಲ. ಇತಿಹಾಸವನ್ನು ಈ ಸಾಧನದಲ್ಲಿ ಮಾತ್ರ ಉಳಿಸಲಾಗುತ್ತದೆ.",
    schemeEligibility: "ಯೋಜನೆ ಅರ್ಹತೆ",
    eligible: "ಅರ್ಹರು",
    notEligible: "ಅರ್ಹರಲ್ಲ",
    maybe: "ಇರಬಹುದು",
    why: "ಏಕೆ",
    documentsToBring: "ತರಬೇಕಾದ ದಾಖಲೆಗಳು",
    mustBring: "ಕಡ್ಡಾಯ",
    mayBeAskedFor: "ಕೇಳಬಹುದಾದ ದಾಖಲೆಗಳು",
    whatToDoNext: "ಮುಂದೆ ಏನು ಮಾಡಬೇಕು",
    source: "ಮೂಲ",
    copyChecklist: "ಪಟ್ಟಿ ನಕಲಿಸಿ",
    print: "ಮುದ್ರಿಸಿ",
    confirmWithOffice: "ಪ್ರಯಾಣಿಸುವ ಮೊದಲು ನಿಮ್ಮ ಸ್ಥಳೀಯ ಆರೋಗ್ಯ ಕಚೇರಿಯಲ್ಲಿ ಖಚಿತಪಡಿಸಿಕೊಳ್ಳಿ.",
    continue: "ಮುಂದುವರಿಸಿ",
    seeResult: "ಫಲಿತಾಂಶ ನೋಡಿ",
  };

  let allKannadaMatch = true;
  for (const [key, expectedVal] of Object.entries(expectedKannada)) {
    if (kn[key] !== expectedVal) {
      console.log(`   ❌ Mismatch for key [${key}]: expected "${expectedVal}", got "${kn[key]}"`);
      allKannadaMatch = false;
    }
  }

  if (allKannadaMatch) {
    console.log("   ✅ PASS: All 26 prompt-specified Kannada values match exactly!");
    passed++;
  } else {
    failed++;
  }

  // Test 2: Fallback lookup with short code ("kn")
  console.log("\n👉 [TEST 2] Short code resolution: getTranslations('kn')");
  const knShort = getTranslations("kn");
  if (knShort && knShort.appSubtitle === expectedKannada.appSubtitle) {
    console.log("   ✅ PASS: getTranslations('kn') successfully resolves to Kannada!");
    passed++;
  } else {
    console.log("   ❌ FAIL: getTranslations('kn') failed to resolve");
    failed++;
  }

  // Test 3: System Prompt Rule 3 contains exact text
  console.log("\n👉 [TEST 3] SYSTEM_PROMPT rule 3 in lib/systemPrompt.ts");
  const requiredRule3 = "Reply in the language given in the [Context] line; if the user clearly writes in another language, use that one.";
  const promptFile = readFileSync(resolve(process.cwd(), "lib/systemPrompt.ts"), "utf-8");
  if (promptFile.includes(requiredRule3)) {
    console.log("   ✅ PASS: lib/systemPrompt.ts contains the required language rule!");
    passed++;
  } else {
    console.log("   ❌ FAIL: lib/systemPrompt.ts missing required rule 3 text");
    failed++;
  }

  // Test 4: Hidden context line format in lib/llm.ts
  console.log("\n👉 [TEST 4] Hidden context line format in lib/llm.ts");
  const llmFile = readFileSync(resolve(process.cwd(), "lib/llm.ts"), "utf-8");
  const requiredContextPattern = "[Context: Reply in ${langName} unless the user clearly writes in a different language; user's state = ${userState}.]";
  if (llmFile.includes(requiredContextPattern)) {
    console.log("   ✅ PASS: lib/llm.ts constructs the exact hidden context line required!");
    passed++;
  } else {
    console.log("   ❌ FAIL: lib/llm.ts does not have expected context line pattern");
    failed++;
  }

  // Test 5: Verify all 8 supported languages are present in TRANSLATIONS
  console.log("\n👉 [TEST 5] All 8 languages present with full dictionary");
  const requiredLangs = ["en-IN", "hi-IN", "kn-IN", "ta-IN", "te-IN", "mr-IN", "bn-IN", "ml-IN"];
  let allLangsValid = true;
  for (const lang of requiredLangs) {
    const dict = TRANSLATIONS[lang];
    if (!dict) {
      console.log(`   ❌ Missing language dictionary for: ${lang}`);
      allLangsValid = false;
      continue;
    }
    // Check key presence
    const keysToCheck = ["welcomeHeading", "quickCheckButton", "chip1", "chip2", "questionsHistory", "schemeEligibility", "continue", "seeResult"];
    for (const k of keysToCheck) {
      if (!dict[k] || typeof dict[k] !== "string" || dict[k].trim() === "") {
        console.log(`   ❌ Language ${lang} missing or empty string for key: ${k}`);
        allLangsValid = false;
      }
    }
  }

  if (allLangsValid) {
    console.log("   ✅ PASS: All 8 languages have complete, non-empty dictionaries!");
    passed++;
  } else {
    failed++;
  }

  // Test 6: Verify Hindi line under welcome heading is removed for non-Hindi languages
  console.log("\n👉 [TEST 6] ChatWindow welcome heading conditional Hindi line");
  const chatWindowFile = readFileSync(resolve(process.cwd(), "components/ChatWindow.tsx"), "utf-8");
  const hasConditionalHindi = chatWindowFile.includes("selectedLanguage.startsWith(\"hi\")");
  const noHardcodedHindiLine = !chatWindowFile.includes("<p className=\"text-sm sm:text-base text-emerald-100/90 font-medium\">\n                    नमस्ते! अपनी आयुष्मान भारत पात्रता की जांच करें");
  
  if (hasConditionalHindi && noHardcodedHindiLine) {
    console.log("   ✅ PASS: Hardcoded Hindi line removed; only shown when Hindi is selected!");
    passed++;
  } else {
    console.log("   ❌ FAIL: Hindi line is still hardcoded or not properly conditional");
    failed++;
  }

  console.log("\n================================================================");
  console.log(`  RESULT: ${passed} PASSED, ${failed} FAILED`);
  console.log("================================================================");

  if (failed > 0) process.exit(1);
}

runLocalizationTests();
