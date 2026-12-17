import { cleanTextForSpeech } from "../lib/tts.ts";
import { parseResultCard } from "../lib/parseResultCard.ts";
import { getTranslations } from "../lib/i18n.ts";

const BASE_URL = "http://127.0.0.1:3000";

console.log('👉 Sending Kannada query: "ನನಗೆ 72 ವರ್ಷ" with language="kn-IN"');
const chatRes = await fetch(`${BASE_URL}/api/chat`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    messages: [{ role: "user", content: "ನನಗೆ 72 ವರ್ಷ" }],
    language: "kn-IN",
  }),
});
const chatData = await chatRes.json();
console.log(`   Provider: ${chatData.provider}, Model: ${chatData.model}`);
console.log(`   Raw reply preview: ${chatData.reply.slice(0, 220).replace(/\n/g, " ")}`);

const card = parseResultCard(chatData.reply);
const t = getTranslations("kn-IN");
const textToRead = card
  ? [
      `${t.schemeEligibility}: ${card.eligible || t.eligible}.`,
      card.why ? `${t.why}: ${card.why}.` : "",
      card.mustBring.length > 0 ? `${t.mustBring}: ${card.mustBring.join(", ")}.` : "",
      card.steps.length > 0 ? `${t.whatToDoNext}: ${card.steps.join(". ")}.` : "",
    ]
      .filter(Boolean)
      .join(" ")
  : chatData.reply;

const cleanedSpeechText = cleanTextForSpeech(textToRead);
console.log(`   Cleaned speech text: ${cleanedSpeechText.slice(0, 220)}...`);

console.log('👉 Testing POST /api/tts with the generated Kannada text...');
const ttsRes = await fetch(`${BASE_URL}/api/tts`, {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({ text: cleanedSpeechText, language: "kn-IN" }),
});
const audioBuf = Buffer.from(await ttsRes.arrayBuffer());
console.log(
  `   TTS HTTP ${ttsRes.status}, Content-Type=${ttsRes.headers.get("content-type")}, X-TTS-Model=${ttsRes.headers.get("x-tts-model")}, Bytes=${audioBuf.length}, Header=${audioBuf.subarray(0, 4).toString("ascii")}/${audioBuf.subarray(8, 12).toString("ascii")}`
);

if (
  chatRes.status === 200 &&
  ttsRes.status === 200 &&
  audioBuf.subarray(0, 4).toString("ascii") === "RIFF" &&
  audioBuf.length > 1000 &&
  /[\u0C80-\u0CFF]/.test(cleanedSpeechText)
) {
  console.log("✅ PASS: Full Kannada query -> ResultCard -> Gemini TTS WAV audio verified!");
} else {
  console.log("❌ FAIL");
  process.exit(1);
}
