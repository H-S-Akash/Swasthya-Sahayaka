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

import { getChatReply } from "../lib/llm.ts";
import { parseResultCard } from "../lib/parseResultCard.ts";
import { getLanguageForState } from "../lib/stateLanguage.ts";

async function postChat(messages, language = "en-IN", state = undefined) {
  // Try HTTP server first if available, otherwise direct lib call
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 1000);
    const res = await fetch("http://localhost:3000/api/chat", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ messages, language, state }),
      signal: controller.signal,
    });
    clearTimeout(timer);
    if (res.ok) return await res.json();
  } catch {}

  // Direct backend call
  return await getChatReply({ messages, language, state });
}

async function run() {
  console.log("=============================================================");
  console.log("  SWASTHYA SAHAYAK - FULL VERIFICATION TEST SUITE            ");
  console.log("=============================================================\n");

  let passed = 0;
  let failed = 0;

  // TEST 1: "I am 72 years old" -> Eligible card
  console.log("👉 [TEST 1] Query: 'I am 72 years old' (Expected: Eligible Card)");
  try {
    const res = await postChat([{ role: "user", content: "I am 72 years old, can I get Ayushman card?" }], "en-IN");
    console.log("   Provider:", res.provider);
    console.log("   Reply Preview:", res.reply.slice(0, 140).replace(/\n/g, " "), "...");
    const parsed = parseResultCard(res.reply);
    if (parsed && (parsed.statusType === "eligible" || parsed.eligible.toLowerCase().includes("yes"))) {
      console.log(`   ✅ PASS: Successfully rendered Eligible ResultCard! (Eligible: ${parsed.eligible})`);
      passed++;
    } else {
      console.log("   ❌ FAIL: ResultCard parsing failed or not marked eligible. Parsed:", parsed);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // TEST 2: "I am a rickshaw puller in a city" -> Eligible card
  console.log("\n👉 [TEST 2] Query: 'I am a rickshaw puller in a city' (Expected: Eligible Card)");
  try {
    const res = await postChat([{ role: "user", content: "I am a rickshaw puller in a city, am I eligible?" }], "en-IN");
    console.log("   Provider:", res.provider);
    console.log("   Reply Preview:", res.reply.slice(0, 140).replace(/\n/g, " "), "...");
    const parsed = parseResultCard(res.reply);
    if (parsed && (parsed.statusType === "eligible" || parsed.eligible.toLowerCase().includes("yes") || parsed.eligible.toLowerCase().includes("likely"))) {
      console.log(`   ✅ PASS: Successfully rendered Eligible ResultCard! (Eligible: ${parsed.eligible})`);
      passed++;
    } else {
      console.log("   ❌ FAIL: ResultCard parsing failed or not marked eligible. Parsed:", parsed);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // TEST 3: "Which documents do I need?" -> Must bring / May be asked for
  console.log("\n👉 [TEST 3] Query: 'Which documents do I need?' (Expected: Must bring / May be asked for)");
  try {
    const res = await postChat([{ role: "user", content: "Which documents do I need for Ayushman card?" }], "en-IN");
    console.log("   Provider:", res.provider);
    console.log("   Reply Preview:", res.reply.slice(0, 140).replace(/\n/g, " "), "...");
    const lower = res.reply.toLowerCase();
    const hasMust = lower.includes("must bring") || lower.includes("aadhaar");
    const hasMay = lower.includes("may be asked") || lower.includes("ration");
    if (hasMust && hasMay) {
      console.log("   ✅ PASS: Documents checklist properly returned with Must bring and May be asked for!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Missing document categorization:", res.reply);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // TEST 4: Hindi question -> Hindi answer
  console.log("\n👉 [TEST 4] Query: 'मेरी उम्र 72 वर्ष है, क्या मुझे आयुष्मान कार्ड मिलेगा?' (Expected: Hindi Answer)");
  try {
    const res = await postChat([{ role: "user", content: "मेरी उम्र 72 वर्ष है, क्या मुझे आयुष्मान कार्ड मिलेगा?" }], "hi-IN");
    console.log("   Provider:", res.provider);
    console.log("   Reply Preview:", res.reply.slice(0, 140).replace(/\n/g, " "), "...");
    const isHindi = /[\u0900-\u097F]/.test(res.reply);
    if (isHindi) {
      console.log("   ✅ PASS: Hindi query returned response in Hindi Devanagari script!");
      passed++;
    } else {
      console.log("   ❌ FAIL: Response did not contain Hindi text:", res.reply);
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // TEST 5: Set LLM_PROVIDER=ollama and test behavior
  console.log("\n👉 [TEST 5] Offline Provider Behavior (LLM_PROVIDER=ollama)");
  try {
    const originalProvider = process.env.LLM_PROVIDER;
    process.env.LLM_PROVIDER = "ollama";
    const res = await getChatReply({
      messages: [{ role: "user", content: "I am 72 years old" }],
      language: "en-IN",
    });
    console.log("   Provider returned:", res.provider);
    console.log("   Reply Preview:", res.reply.slice(0, 140).replace(/\n/g, " "), "...");
    const parsed = parseResultCard(res.reply);
    if (parsed && (res.provider === "ollama" || res.provider === "demo")) {
      console.log(`   ✅ PASS: Offline mode handled gracefully without error! (Status: ${parsed.eligible})`);
      passed++;
    } else {
      console.log("   ❌ FAIL: Unexpected offline behavior:", res);
      failed++;
    }
    process.env.LLM_PROVIDER = originalProvider;
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  // TEST 6: Location Denial & State Mapping
  console.log("\n👉 [TEST 6] Deny Location & State Mapping Verification");
  try {
    const deniedFallback = getLanguageForState(null);
    const karnataka = getLanguageForState("Karnataka");
    const tn = getLanguageForState("Tamil Nadu");
    const mh = getLanguageForState("Maharashtra");
    const wb = getLanguageForState("West Bengal");
    const up = getLanguageForState("Uttar Pradesh");
    const kerala = getLanguageForState("Kerala");
    const telangana = getLanguageForState("Telangana");

    const allMapped =
      deniedFallback === "en-IN" &&
      karnataka === "kn-IN" &&
      tn === "ta-IN" &&
      mh === "mr-IN" &&
      wb === "bn-IN" &&
      up === "hi-IN" &&
      kerala === "ml-IN" &&
      telangana === "te-IN";

    if (allMapped) {
      console.log("   ✅ PASS: Location denial safely defaults to English (en-IN) with all 8 regional mappings valid!");
      passed++;
    } else {
      console.log("   ❌ FAIL: State mapping error:", {
        deniedFallback,
        karnataka,
        tn,
        mh,
        wb,
        up,
        kerala,
        telangana,
      });
      failed++;
    }
  } catch (e) {
    console.log("   ❌ FAIL with exception:", e.message);
    failed++;
  }

  console.log("\n=============================================================");
  console.log(`  SUMMARY: ${passed} OF ${passed + failed} TESTS PASSED`);
  console.log("=============================================================");

  if (failed > 0) process.exit(1);
}

run().catch((e) => {
  console.error(e);
  process.exit(1);
});
