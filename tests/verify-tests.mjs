import { readFileSync } from "fs";
import { resolve } from "path";

// Load .env.local variables
try {
  const envContent = readFileSync(resolve(process.cwd(), ".env.local"), "utf-8");
  envContent.split("\n").forEach((line) => {
    const trimmed = line.trim();
    if (trimmed && !trimmed.startsWith("#")) {
      const idx = trimmed.indexOf("=");
      if (idx !== -1) {
        const k = trimmed.slice(0, idx).trim();
        const v = trimmed.slice(idx + 1).trim();
        process.env[k] = v;
      }
    }
  });
} catch (e) {
  console.log("No .env.local found or error loading:", e.message);
}

import { getChatReply } from "../lib/llm.ts";
import { parseResultCard } from "../lib/parseResultCard.ts";
import { getLanguageForState } from "../lib/stateLanguage.ts";

async function runTests() {
  console.log("=================================================");
  console.log("   RUNNING SWASTHYA SAHAYAK VERIFICATION TESTS   ");
  console.log("=================================================\n");

  let passed = 0;
  let failed = 0;

  // TEST 1: "I am 72 years old"
  console.log("👉 Test 1: 'I am 72 years old' → Eligible card");
  try {
    const res = await getChatReply({
      messages: [{ role: "user", content: "I am 72 years old, can I get Ayushman card?" }],
      language: "en-IN",
    });
    console.log("   Provider:", res.provider);
    console.log("   Reply snippet:", res.reply.slice(0, 150).replace(/\n/g, " "), "...");

    const parsed = parseResultCard(res.reply);
    if (parsed && (parsed.statusType === "eligible" || parsed.eligible.toLowerCase().includes("yes"))) {
      console.log("   ✅ PASSED: Parsed into Eligible ResultCard! (Eligible: " + parsed.eligible + ")");
      passed++;
    } else {
      console.log("   ❌ FAILED: Did not parse into Eligible card. Parsed:", parsed);
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  // TEST 2: "I am a rickshaw puller in a city"
  console.log("\n👉 Test 2: 'I am a rickshaw puller in a city' → Eligible card");
  try {
    const res = await getChatReply({
      messages: [{ role: "user", content: "I am a rickshaw puller in a city, am I eligible?" }],
      language: "en-IN",
    });
    console.log("   Provider:", res.provider);
    console.log("   Reply snippet:", res.reply.slice(0, 150).replace(/\n/g, " "), "...");

    const parsed = parseResultCard(res.reply);
    if (parsed && (parsed.statusType === "eligible" || parsed.eligible.toLowerCase().includes("yes"))) {
      console.log("   ✅ PASSED: Parsed into Eligible ResultCard! (Eligible: " + parsed.eligible + ")");
      passed++;
    } else {
      console.log("   ❌ FAILED: Did not parse into Eligible card. Parsed:", parsed);
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  // TEST 3: "Which documents do I need?"
  console.log("\n👉 Test 3: 'Which documents do I need?' → Must bring / May be asked for");
  try {
    const res = await getChatReply({
      messages: [{ role: "user", content: "Which documents do I need for Ayushman card?" }],
      language: "en-IN",
    });
    console.log("   Provider:", res.provider);
    console.log("   Reply snippet:", res.reply.slice(0, 150).replace(/\n/g, " "), "...");

    const lower = res.reply.toLowerCase();
    const hasMustBring = lower.includes("must bring") || lower.includes("aadhaar");
    const hasMayBeAsked = lower.includes("may be asked") || lower.includes("ration");

    if (hasMustBring && hasMayBeAsked) {
      console.log("   ✅ PASSED: Documents checklist properly returned with Must bring & May be asked for");
      passed++;
    } else {
      console.log("   ❌ FAILED: Missing document categories. Content:", res.reply);
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  // TEST 4: Hindi question → Hindi answer
  console.log("\n👉 Test 4: Hindi question → Hindi answer");
  try {
    const res = await getChatReply({
      messages: [{ role: "user", content: "मेरी उम्र 72 वर्ष है, क्या मुझे आयुष्मान कार्ड मिलेगा?" }],
      language: "hi-IN",
    });
    console.log("   Provider:", res.provider);
    console.log("   Reply snippet:", res.reply.slice(0, 150).replace(/\n/g, " "), "...");

    // Check for Devanagari characters
    const hasDevanagari = /[\u0900-\u097F]/.test(res.reply);
    if (hasDevanagari) {
      console.log("   ✅ PASSED: Hindi question received Hindi response containing Devanagari script!");
      passed++;
    } else {
      console.log("   ❌ FAILED: Response was not in Hindi:", res.reply);
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  // TEST 5: Set LLM_PROVIDER=ollama and test behavior
  console.log("\n👉 Test 5: LLM_PROVIDER=ollama mode");
  try {
    const prevProvider = process.env.LLM_PROVIDER;
    process.env.LLM_PROVIDER = "ollama";
    const res = await getChatReply({
      messages: [{ role: "user", content: "I am 72 years old" }],
      language: "en-IN",
    });
    console.log("   Provider returned:", res.provider);
    console.log("   Reply snippet:", res.reply.slice(0, 150).replace(/\n/g, " "), "...");

    const parsed = parseResultCard(res.reply);
    if (parsed && (res.provider === "ollama" || res.provider === "demo")) {
      console.log("   ✅ PASSED: Handled offline provider safely without crashing! Card parsed:", parsed.eligible);
      passed++;
    } else {
      console.log("   ❌ FAILED: Unexpected response or crash in offline mode:", res);
      failed++;
    }
    process.env.LLM_PROVIDER = prevProvider;
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  // TEST 6: Location denial & State to language mapping
  console.log("\n👉 Test 6: Deny location & State language mapping");
  try {
    // When denied or null:
    const fallbackLang = getLanguageForState(null);
    const karnatakaLang = getLanguageForState("Karnataka");
    const upLang = getLanguageForState("Uttar Pradesh");
    const tnLang = getLanguageForState("Tamil Nadu");
    const maharashtraLang = getLanguageForState("Maharashtra");

    if (
      fallbackLang === "en-IN" &&
      karnatakaLang === "kn-IN" &&
      upLang === "hi-IN" &&
      tnLang === "ta-IN" &&
      maharashtraLang === "mr-IN"
    ) {
      console.log("   ✅ PASSED: State mapping and null fallback to en-IN verified!");
      passed++;
    } else {
      console.log("   ❌ FAILED: Mapping mismatch:", { fallbackLang, karnatakaLang, upLang, tnLang, maharashtraLang });
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAILED with error:", err.message);
    failed++;
  }

  console.log("\n=================================================");
  console.log(`TEST SUMMARY: ${passed} PASSED, ${failed} FAILED`);
  console.log("=================================================");

  if (failed > 0) {
    process.exit(1);
  }
}

runTests().catch((e) => {
  console.error("Test runner failed:", e);
  process.exit(1);
});
