import { readFileSync } from "fs";
import { resolve } from "path";

// Load .env.local
try {
  const envContent = readFileSync(resolve(process.cwd(), ".env.local"), "utf-8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const idx = trimmed.indexOf("=");
      if (idx !== -1) {
        process.env[trimmed.slice(0, idx).trim()] = trimmed.slice(idx + 1).trim();
      }
    }
  });
} catch {}

import { checkGuidedEligibility } from "../lib/eligibility.ts";
import { getTranslations } from "../lib/i18n.ts";
import { getChatReply } from "../lib/llm.ts";

async function runFeatureTests() {
  console.log("================================================================");
  console.log("  SWASTHYA SAHAYAK - GUIDED MODE & RELIABILITY TEST SUITE       ");
  console.log("================================================================\n");

  let passed = 0;
  let failed = 0;

  // Test 1: Quick check as 72-year-old (Senior Citizen Ayushman Vay Vandana)
  console.log("👉 [TEST 1] Guided Check: 72-year-old (Expected: Eligible - Ayushman Vay Vandana)");
  try {
    const res72 = checkGuidedEligibility({
      location: "village",
      age: "70_plus",
      specialGroup: "none",
    }, "en-IN");

    const isEligible = res72.statusType === "eligible" && (res72.eligible.includes("Yes") || res72.eligible.includes("Eligible"));
    const mentionsVayVandana = res72.why.toLowerCase().includes("vay vandana") || res72.why.toLowerCase().includes("70");
    const noIncomeMention = !res72.why.toLowerCase().includes("income limit") && !res72.why.toLowerCase().includes("lakh per annum income");

    if (isEligible && mentionsVayVandana && noIncomeMention) {
      console.log("   ✅ PASS: 72-year-old is marked Eligible with Ayushman Vay Vandana card without income limits!");
      passed++;
    } else {
      console.log("   ❌ FAIL: 72-year-old check did not meet criteria:", res72);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // Test 2: Quick check as Urban Rickshaw Puller (11 urban categories)
  console.log("\n👉 [TEST 2] Guided Check: Urban Rickshaw Puller (Expected: Eligible/Likely)");
  try {
    const resRickshaw = checkGuidedEligibility({
      location: "city",
      age: "below_70",
      urbanCategory: "rickshaw_puller",
      specialGroup: "none",
    }, "en-IN");

    const isEligible = resRickshaw.statusType === "eligible";
    const hasCategoryInWhy = resRickshaw.why.toLowerCase().includes("urban") || resRickshaw.why.toLowerCase().includes("rickshaw");
    const noIncomeMention = !resRickshaw.why.toLowerCase().includes("income limit");

    if (isEligible && hasCategoryInWhy && noIncomeMention) {
      console.log("   ✅ PASS: Urban Rickshaw puller is marked Eligible under 11 urban categories!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Rickshaw puller check failed:", resRickshaw);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // Test 3: Quick check as Rural SC Family (D5 rural criterion)
  console.log("\n👉 [TEST 3] Guided Check: Rural SC Family (Expected: Eligible - D5 SECC)");
  try {
    const resRuralSC = checkGuidedEligibility({
      location: "village",
      age: "below_70",
      ruralDeprivations: ["sc_st"],
      specialGroup: "none",
    }, "en-IN");

    const isEligible = resRuralSC.statusType === "eligible";
    const hasSECCWhy = resRuralSC.why.toLowerCase().includes("sc/st") || resRuralSC.why.toLowerCase().includes("rural");
    const noIncomeMention = !resRuralSC.why.toLowerCase().includes("income limit");

    if (isEligible && hasSECCWhy && noIncomeMention) {
      console.log("   ✅ PASS: Rural SC family is marked Eligible under rural SECC criteria!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Rural SC family check failed:", resRuralSC);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // Test 4: Kannada translation & Read Aloud support strings
  console.log("\n👉 [TEST 4] Guided Check & Read Aloud in Kannada (kn-IN)");
  try {
    const resKannada = checkGuidedEligibility({
      location: "village",
      age: "70_plus",
      specialGroup: "none",
    }, "kn-IN");

    const tKannada = getTranslations("kn-IN");
    const hasKannadaText = /[\u0C80-\u0CFF]/.test(resKannada.why);
    const hasReadAloudKey = !!tKannada.readAloud && /[\u0C80-\u0CFF]/.test(tKannada.readAloud);
    const hasStopKey = !!tKannada.stopReading;
    const hasVisitSlipKey = !!tKannada.printVisitSlip;

    if (hasKannadaText && hasReadAloudKey && hasStopKey && hasVisitSlipKey) {
      console.log("   ✅ PASS: Kannada translation returned valid Kannada script with read aloud & visit slip strings!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Kannada strings missing:", { hasKannadaText, hasReadAloudKey, hasVisitSlipKey });
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // Test 5: Fallback rule: Neither 70+, nor rural D1-D7, nor urban 11, nor special group -> "Maybe"
  console.log("\n👉 [TEST 5] Guided Check Fallback Rule (Expected: 'Maybe - check with your health office')");
  try {
    const resMaybe = checkGuidedEligibility({
      location: "city",
      age: "below_70",
      urbanCategory: "other",
      specialGroup: "none",
    }, "en-IN");

    const isMaybe = resMaybe.statusType === "maybe";
    const hasMaybeInWhy = resMaybe.why.toLowerCase().includes("maybe") || resMaybe.why.toLowerCase().includes("health office");
    const noIncomeMention = !resMaybe.why.toLowerCase().includes("income limit");

    if (isMaybe && hasMaybeInWhy && noIncomeMention) {
      console.log("   ✅ PASS: Other category safely evaluated to 'Maybe - check with your health office' with zero income limit mentions!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Fallback check failed:", resMaybe);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // Test 6: Reliability: Default GEMINI_MODEL check
  console.log("\n👉 [TEST 6] Reliability: GEMINI_MODEL check");
  try {
    const geminiModel = process.env.GEMINI_MODEL || "gemini-2.5-flash";
    if (geminiModel === "gemini-2.5-flash") {
      console.log(`   ✅ PASS: GEMINI_MODEL is configured: ${geminiModel}`);
      passed++;
    } else {
      console.log(`   ❌ FAIL: Expected GEMINI_MODEL=gemini-2.5-flash, got ${geminiModel}`);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  console.log("\n================================================================");
  console.log(`  FEATURE TEST SUMMARY: ${passed} OF ${passed + failed} TESTS PASSED`);
  console.log("================================================================");

  if (failed > 0) process.exit(1);
}

runFeatureTests().catch((e) => {
  console.error(e);
  process.exit(1);
});
