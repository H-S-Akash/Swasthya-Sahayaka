import { readFileSync } from "node:fs";
import { resolve } from "node:path";

// Load .env.local if running standalone
try {
  const envContent = readFileSync(resolve(process.cwd(), ".env.local"), "utf-8");
  for (const line of envContent.split(/\r?\n/)) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const idx = trimmed.indexOf("=");
    if (idx !== -1) {
      const k = trimmed.slice(0, idx).trim();
      const v = trimmed.slice(idx + 1).trim();
      if (!process.env[k]) process.env[k] = v;
    }
  }
} catch {}

import { parseResultCard } from "../lib/parseResultCard.ts";
import { getTranslations } from "../lib/i18n.ts";
import { getChatReply, isOnline } from "../lib/llm.ts";

const BASE_URL = process.env.TEST_BASE_URL || "http://127.0.0.1:3000";

async function runTests() {
  console.log("================================================================");
  console.log("  SWASTHYA SAHAYAK - END-TO-END PROVIDER & FALLBACK TESTS       ");
  console.log("================================================================\n");

  let passed = 0;
  let failed = 0;

  // Test 0: /api/health
  console.log("👉 [HEALTH] GET /api/health");
  const healthRes = await fetch(`${BASE_URL}/api/health`);
  const health = await healthRes.json();
  console.log("   Health response:", JSON.stringify({
    node: health.node,
    online: health.online,
    geminiKeyPresent: health.geminiKeyPresent,
    geminiModelsCount: health.geminiModels?.length,
    geminiError: health.geminiError,
    ollama: {
      url: health.ollama?.url,
      reachable: health.ollama?.reachable,
      models: health.ollama?.models,
      error: health.ollama?.error,
    },
  }));

  // Test (a) & (b): With internet & Ollama stopped -> Gemini answers with Eligible card
  console.log('\n👉 [TEST a & b] With internet (Ollama stopped): "I am 72 years old"');
  try {
    const chatRes = await fetch(`${BASE_URL}/api/chat`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        messages: [{ role: "user", content: "I am 72 years old" }],
        language: "en-IN",
      }),
    });
    const data = await chatRes.json();
    const card = parseResultCard(data.reply);
    console.log(`   Provider: ${data.provider}, Model: ${data.model}, Pill: "Online · ${data.model}"`);
    console.log(`   Card parsed: ${Boolean(card)}, statusType: ${card?.statusType}, eligible: ${card?.eligible}`);
    if (data.provider === "gemini" && card && card.statusType === "eligible") {
      console.log("   ✅ PASS (a & b): Gemini responded with Online pill and Eligible card!");
      passed++;
    } else {
      console.log("   ❌ FAIL (a & b): Reply:", data.reply?.slice(0, 200));
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAIL (a & b):", err.message);
    failed++;
  }

  // Test (d): Offline + Ollama stopped -> Offline rules + Eligible card
  console.log('\n👉 [TEST d] Offline rules ("I am 72 years old" with no Gemini/Ollama)');
  try {
    // Force offline condition by pointing LLM_PROVIDER=rules or blocking network via getChatReply offline simulation
    const prevProvider = process.env.LLM_PROVIDER;
    const prevUrl = process.env.OLLAMA_URL;
    const prevKey = process.env.GEMINI_API_KEY;
    process.env.LLM_PROVIDER = "auto";
    process.env.OLLAMA_URL = "http://127.0.0.1:19999";
    process.env.GEMINI_API_KEY = ""; // Simulate unreachable/unavailable Gemini cleanly after testing live Gemini above

    // Also verify unmatched question returns follow-up question in selected language
    const res72 = await getChatReply({
      messages: [{ role: "user", content: "I am 72 years old" }],
      language: "en-IN",
    });
    const card72 = parseResultCard(res72.reply);
    const resUnknown = await getChatReply({
      messages: [{ role: "user", content: "Hello" }],
      language: "en-IN",
    });

    process.env.LLM_PROVIDER = prevProvider;
    process.env.OLLAMA_URL = prevUrl;
    process.env.GEMINI_API_KEY = prevKey;

    console.log(`   Provider: ${res72.provider}, Model: ${res72.model}, Eligible: ${card72?.eligible}`);
    console.log(`   Unmatched follow-up: "${resUnknown.reply}"`);
    if (
      res72.provider === "rules" &&
      card72?.statusType === "eligible" &&
      res72.reply.includes("**Documents to bring:**") &&
      !res72.reply.toLowerCase().includes("income limit") &&
      resUnknown.provider === "rules" &&
      resUnknown.reply.includes("village or a city")
    ) {
      console.log("   ✅ PASS (d): Offline rules pill & Eligible card + follow-up question verified!");
      passed++;
    } else {
      console.log("   ❌ FAIL (d):", { res72, resUnknown });
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAIL (d):", err.message);
    failed++;
  }

  // Test (e): Kannada fallback & rule messages
  console.log("\n👉 [TEST e] Select Kannada: every message & fallback appears in Kannada");
  try {
    const prevKey = process.env.GEMINI_API_KEY;
    process.env.GEMINI_API_KEY = "";
    const kn72 = await getChatReply({
      messages: [{ role: "user", content: "I am 72 years old" }],
      language: "kn-IN",
    });
    const knUnknown = await getChatReply({
      messages: [{ role: "user", content: "Hello" }],
      language: "kn-IN",
    });
    const tKn = getTranslations("kn-IN");

    process.env.GEMINI_API_KEY = prevKey;

    const cardKn = parseResultCard(kn72.reply);
    const hasKannadaCard = Boolean(cardKn && /[\u0C80-\u0CFF]/.test(cardKn.why) && /[\u0C80-\u0CFF]/.test(cardKn.eligible));
    const hasKannadaFollowUp = /[\u0C80-\u0CFF]/.test(knUnknown.reply) && !/[a-zA-Z]{4,}/.test(knUnknown.reply);
    const hasKannadaDemo = /[\u0C80-\u0CFF]/.test(tKn.demoFallbackMessage);

    console.log(`   Kn rule card eligible: "${cardKn?.eligible}", follow-up: "${knUnknown.reply}"`);
    console.log(`   Kn demo fallback: "${tKn.demoFallbackMessage.slice(0, 80)}..."`);

    if (hasKannadaCard && hasKannadaFollowUp && hasKannadaDemo) {
      console.log("   ✅ PASS (e): Kannada rule card, follow-up, and demo fallback are all in Kannada!");
      passed++;
    } else {
      console.log("   ❌ FAIL (e):", { hasKannadaCard, hasKannadaFollowUp, hasKannadaDemo });
      failed++;
    }
  } catch (err) {
    console.log("   ❌ FAIL (e):", err.message);
    failed++;
  }

  console.log("\n================================================================");
  console.log(`  RESULT: ${passed} PASSED, ${failed} FAILED`);
  console.log("================================================================");
  if (failed > 0) process.exit(1);
}

runTests().catch((err) => {
  console.error(err);
  process.exit(1);
});
