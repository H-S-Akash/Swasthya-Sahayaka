import { cleanTextForSpeech, splitIntoSpeechChunks, pickVoice } from "../lib/tts.ts";
import { getTranslations } from "../lib/i18n.ts";

console.log("================================================================");
console.log("  SWASTHYA SAHAYAK - TTS & VOICE SELECTION TEST SUITE           ");
console.log("================================================================\n");

let passed = 0;
let failed = 0;

// Test 1: Text cleaning removes markdown, emojis, bullets, URLs while preserving visible text + mixed English terms
console.log("👉 [TEST 1] cleanTextForSpeech cleans markdown, emojis, URLs");
const raw = "**Eligible?** ಅರ್ಹರು ✅\n* Must bring: Aadhaar Card, PM-JAY card\n- Visit https://beneficiary.nha.gov.in/now\n# Details";
const cleaned = cleanTextForSpeech(raw);
console.log("   Cleaned:", cleaned);
if (
  !cleaned.includes("**") &&
  !cleaned.includes("https://") &&
  !cleaned.includes("✅") &&
  !cleaned.includes("#") &&
  cleaned.includes("Aadhaar Card") &&
  cleaned.includes("ಅರ್ಹರು")
) {
  console.log("   ✅ PASS");
  passed++;
} else {
  console.log("   ❌ FAIL");
  failed++;
}

// Test 2: Chunking splits long text into <= 140-char chunks
console.log("\n👉 [TEST 2] splitIntoSpeechChunks splits into ~140 char chunks");
const longText =
  "70 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ಎಲ್ಲಾ ಹಿರಿಯ ನಾಗರಿಕರು ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಅಡಿಯಲ್ಲಿ ₹5 ಲಕ್ಷದವರೆಗೆ ವಾರ್ಷಿಕ ಉಚಿತ ಚಿಕಿತ್ಸೆಗೆ ಅರ್ಹರಾಗಿದ್ದಾರೆ. " +
  "ನಿಮ್ಮ ಹತ್ತಿರದ ಗ್ರಾಮ ಒನ್ ಅಥವಾ ಸಿಎಸ್‌ಸಿ ಕೇಂದ್ರಕ್ಕೆ ಭೇಟಿ ನೀಡಿ, ಆಧಾರ್ ಕಾರ್ಡ್ ನೀಡಿ ಇ-ಕೆವೈಸಿ ಮಾಡಿಸಿ, ಮತ್ತು ನಿಮ್ಮ ಆಯುಷ್ಮಾನ್ ವಯ ವಂದನಾ ಕಾರ್ಡ್ ಪಡೆದುಕೊಳ್ಳಿ.";
const chunks = splitIntoSpeechChunks(cleanTextForSpeech(longText), 140);
console.log("   Chunks:", chunks.length, chunks.map((c) => c.length));
if (chunks.length >= 2 && chunks.every((c) => c.length <= 140)) {
  console.log("   ✅ PASS");
  passed++;
} else {
  console.log("   ❌ FAIL");
  failed++;
}

// Test 3: Voice selection prefers Google/Microsoft and NEVER falls back to English for kn-IN
console.log("\n👉 [TEST 3] pickVoice exact/prefix/Google/Microsoft + no English fallback");
const onlyEnglish = [
  { name: "Microsoft David - English (United States)", lang: "en-US" },
  { name: "Google US English", lang: "en-US" },
];
const noKn = pickVoice(onlyEnglish, "kn-IN");

const mixedVoices = [
  { name: "Microsoft David - English (United States)", lang: "en-US" },
  { name: "Custom Kannada", lang: "kn" },
  { name: "Google ಕನ್ನಡ", lang: "kn-IN" },
  { name: "Microsoft Gagan Online (Natural) - Kannada (India)", lang: "kn-IN" },
];
const pickedKn = pickVoice(mixedVoices, "kn-IN");
const pickedKnPrefix = pickVoice([{ name: "Kannada Generic", lang: "kn" }, ...onlyEnglish], "kn-IN");

console.log("   With only English voices ->", noKn);
console.log("   With Google/MS kn-IN ->", pickedKn);
console.log("   With kn prefix only ->", pickedKnPrefix);

if (noKn === null && pickedKn?.lang === "kn-IN" && (pickedKn.name.includes("Google") || pickedKn.name.includes("Microsoft")) && pickedKnPrefix?.lang === "kn") {
  console.log("   ✅ PASS");
  passed++;
} else {
  console.log("   ❌ FAIL");
  failed++;
}

// Test 4: Kannada noVoiceNotice string
console.log("\n👉 [TEST 4] Kannada no-voice notice matches prompt exactly");
const knNotice = getTranslations("kn-IN").noVoiceNotice;
const expectedNotice = "ಕನ್ನಡ ಧ್ವನಿ ಈ ಸಾಧನದಲ್ಲಿ ಲಭ್ಯವಿಲ್ಲ. Windows Settings > Time & language > Language ನಲ್ಲಿ ಕನ್ನಡ ಸ್ಪೀಚ್ ಸ್ಥಾಪಿಸಿ.";
if (knNotice === expectedNotice) {
  console.log("   ✅ PASS:", knNotice);
  passed++;
} else {
  console.log("   ❌ FAIL: got", knNotice);
  failed++;
}

// Test 5: Live POST /api/tts endpoint check (if server is up)
console.log("\n👉 [TEST 5] Live POST /api/tts returns valid RIFF WAV audio for Kannada");
try {
  const res = await fetch("http://127.0.0.1:3000/api/tts", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      text: "ನೀವು ಆಯುಷ್ಮಾನ್ ಭಾರತ್ PM-JAY ಯೋಜನೆಗೆ ಅರ್ಹರು. Aadhaar Card ತರಬೇಕು.",
      language: "kn-IN",
    }),
  });
  const contentType = res.headers.get("content-type");
  const modelUsed = res.headers.get("x-tts-model");
  const buf = Buffer.from(await res.arrayBuffer());
  const riff = buf.subarray(0, 4).toString("ascii");
  const wave = buf.subarray(8, 12).toString("ascii");
  console.log(`   HTTP ${res.status}, Content-Type=${contentType}, Model=${modelUsed}, Size=${buf.length} bytes, Header=${riff}/${wave}`);
  if (res.status === 200 && contentType?.includes("audio/wav") && riff === "RIFF" && wave === "WAVE" && buf.length > 1000) {
    console.log("   ✅ PASS");
    passed++;
  } else {
    console.log("   ❌ FAIL");
    failed++;
  }
} catch (err) {
  console.log("   ❌ FAIL:", err.message);
  failed++;
}

console.log("\n================================================================");
console.log(`  RESULT: ${passed} PASSED, ${failed} FAILED`);
console.log("================================================================");
if (failed > 0) process.exit(1);
