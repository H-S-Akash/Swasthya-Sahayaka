# Swasthya Sahayak (स्वास्थ्य सहायक)

An AI-powered multilingual eligibility verification chatbot built for Village Service Centres (Common Service Centres - CSC / Gram Panchayat / Arogya Mitra kiosks) in India. It explains Ayushman Bharat PM-JAY eligibility, required documents, and next steps in citizens' native languages.

---

## Quick Start

### 1. Install Dependencies
```bash
npm install
```

### 2. Configure Environment Variables
Copy `.env.local.example` to `.env.local`:
```bash
cp .env.local.example .env.local
```
Default configuration runs locally using the `ollama` Node.js module:
```env
LLM_PROVIDER=ollama
OLLAMA_URL=http://127.0.0.1:11434
OLLAMA_MODEL=gemma3:4b
OLLAMA_FALLBACK_MODEL=qwen2.5:3b

# Optional: Gemini API key for online mode (`LLM_PROVIDER=auto` or `gemini`) or TTS fallback
GEMINI_API_KEY=
GEMINI_MODEL=gemini-2.5-flash
```

### 3. Run Locally with Ollama
1. Start the Ollama daemon and ensure your model is pulled:
   ```bash
   ollama serve
   ollama pull gemma3:4b
   ollama pull qwen2.5:3b
   ```
2. The app uses the `ollama` module (`LLM_PROVIDER=ollama` by default), attempts `OLLAMA_MODEL` (`gemma3:4b`), and falls back to `OLLAMA_FALLBACK_MODEL` (`qwen2.5:3b`) or the offline rule engine if Ollama is unavailable.

> **Note:** Ollama only works when the application runs locally, not when deployed to serverless environments such as Vercel. Set `LLM_PROVIDER=gemini` (or `auto`) with a `GEMINI_API_KEY` for cloud deployments.

### 4. Start the Application
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## Features

- **Calm Healthcare UI**: Mobile-first design, teal/green palette, high readability (min 16px text), and large tap targets.
- **Provider Status Pill**: Live indicator in header:
  - 🟢 **Online · Gemini**
  - 🔵 **Offline · {model name}** (e.g. `Offline · gemma3:4b` or `Offline · qwen2.5:3b`)
  - ⚪ **Demo mode**
- **Dynamic ResultCard**:
  - Color-coded status badges: **Eligible** (green), **Not eligible** (red), **Maybe** (amber).
  - Clear "Why" explanation.
  - Interactive checkboxes for "Documents to bring" separated into "Must bring" and "May be asked for".
  - Numbered steps for "What to do next".
  - Amber warning banner: *"Confirm with your local health office before travelling."*
  - **Copy checklist** and **Print** buttons (print CSS isolates and formats only the card).
- **Privacy-Preserving Geolocation Language Selector**:
  - Optional consent card on first load: *"Allow location to pick your language automatically? We only use your state and never store your location."*
  - Client-side reverse geocoding via OpenStreetMap Nominatim reads `address.state` and discards coordinates immediately.
  - Maps Indian states to local languages: Karnataka → Kannada; Tamil Nadu/Puducherry → Tamil; Andhra Pradesh/Telangana → Telugu; Kerala → Malayalam; Maharashtra → Marathi; West Bengal → Bengali; UP, Bihar, MP, Rajasthan, Delhi, etc. → Hindi; others → English.
  - Manual selector supporting 8 Indian languages.
- **Speech Recognition**: Voice input button using browser Web Speech API matching selected language (automatically hidden if unsupported).
- **Demo Mode**: Instant preloaded village kiosk scenarios available via **Demo mode** button or `?demo=1` URL query parameter.
