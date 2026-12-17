"use client";

import React, { useState, useEffect, useRef } from "react";
import {
  Send,
  Mic,
  MicOff,
  Sparkles,
  HeartPulse,
  ShieldCheck,
  Bot,
  CheckCircle2,
  Menu,
  HelpCircle,
  ArrowRight,
} from "lucide-react";
import { StatusPill } from "./StatusPill";
import { LanguageSelect } from "./LanguageSelect";
import { LocationConsent } from "./LocationConsent";
import { MessageBubble } from "./MessageBubble";
import { GuidedCheckCard } from "./GuidedCheckCard";
import { Sidebar } from "./Sidebar";
import { AboutModal } from "./AboutModal";
import { HowThisWorksPopover } from "./HowThisWorksPopover";
import { getLanguageForState } from "@/lib/stateLanguage";
import { getTranslations } from "@/lib/i18n";
import { DEMO_CONVERSATIONS } from "@/lib/demoData";
import { preloadVoices } from "@/lib/tts";

export interface Message {
  id: string;
  role: "user" | "assistant";
  content: string;
}

export type ProviderType = "gemini" | "ollama" | "rules" | "demo";

const LOCAL_STORAGE_HISTORY_KEY = "sahayak_history";

export const ChatWindow: React.FC = () => {
  // Session states (no storage of location)
  const [selectedLanguage, setSelectedLanguage] = useState<string>("en-IN");
  const [detectedState, setDetectedState] = useState<string | null>(null);
  const [showLocationConsent, setShowLocationConsent] = useState<boolean>(true);
  const [isLocating, setIsLocating] = useState<boolean>(false);

  // Sidebar states
  const [isSidebarOpenMobile, setIsSidebarOpenMobile] = useState<boolean>(false);
  const [history, setHistory] = useState<string[]>([]);
  const [isAboutModalOpen, setIsAboutModalOpen] = useState<boolean>(false);

  // Chat states
  const [messages, setMessages] = useState<Message[]>([]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [defaultProvider, setDefaultProvider] = useState<ProviderType>("ollama");
  const [defaultModel, setDefaultModel] = useState<string>(
    process.env.NEXT_PUBLIC_OLLAMA_MODEL || "gemma3:4b"
  );
  const [provider, setProvider] = useState<ProviderType>("ollama");
  const [activeModel, setActiveModel] = useState<string>(
    process.env.NEXT_PUBLIC_OLLAMA_MODEL || "gemma3:4b"
  );

  // Guided check mode state
  const [showGuidedCheck, setShowGuidedCheck] = useState<boolean>(false);

  // Speech Recognition states
  const [isListening, setIsListening] = useState<boolean>(false);
  const [speechSupported, setSpeechSupported] = useState<boolean>(false);
  const recognitionRef = useRef<any>(null);

  // Demo mode states
  const [isDemoMode, setIsDemoMode] = useState<boolean>(false);
  const [activeDemoId, setActiveDemoId] = useState<string>("senior-citizen");

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const heroInputRef = useRef<HTMLInputElement>(null);

  const t = getTranslations(selectedLanguage);

  // Auto-scroll to newest message
  const scrollToBottom = (smooth = true) => {
    messagesEndRef.current?.scrollIntoView({
      behavior: smooth ? "smooth" : "auto",
      block: "end",
    });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, showGuidedCheck]);

  // Load history from browser localStorage on mount (questions only, no location, no replies)
  useEffect(() => {
    try {
      const raw = localStorage.getItem(LOCAL_STORAGE_HISTORY_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed)) {
          setHistory(parsed.slice(0, 20));
        }
      }
    } catch (err) {
      console.warn("Unable to read history from localStorage:", err);
    }
  }, []);

  // Save a question to browser localStorage (max 20, questions only, no location, wrapped in try/catch)
  const saveQuestionToHistory = (questionText: string) => {
    try {
      const clean = questionText.trim();
      if (!clean) return;

      setHistory((prev) => {
        const updated = [clean, ...prev.filter((q) => q !== clean)].slice(0, 20);
        try {
          localStorage.setItem(LOCAL_STORAGE_HISTORY_KEY, JSON.stringify(updated));
        } catch (e) {
          console.warn("Unable to save history to localStorage:", e);
        }
        return updated;
      });
    } catch (err) {
      console.warn("History save error:", err);
    }
  };

  // Clear questions history from localStorage
  const handleClearHistory = () => {
    try {
      localStorage.removeItem(LOCAL_STORAGE_HISTORY_KEY);
      setHistory([]);
    } catch (err) {
      console.warn("Unable to clear history:", err);
    }
  };

  // Detect active LLM provider/model on mount via /api/health
  useEffect(() => {
    let cancelled = false;
    fetch("/api/health")
      .then((res) => (res.ok ? res.json() : null))
      .then((h) => {
        if (cancelled || !h) return;
        const cfg = String(h.configuredProvider || "ollama").toLowerCase();
        const ollamaModels: string[] = Array.isArray(h.ollama?.models) ? h.ollama.models : [];
        const preferredOllama = String(h.configuredOllamaModel || "gemma3:4b");
        const matchedOllama =
          ollamaModels.find((m) => m.toLowerCase() === preferredOllama.toLowerCase()) ||
          ollamaModels.find((m) => !/embed|coder/i.test(m)) ||
          preferredOllama;

        let nextProvider: ProviderType = "ollama";
        let nextModel = matchedOllama;

        if (cfg === "rules") {
          nextProvider = "rules";
          nextModel = "offline-rules";
        } else if (cfg === "gemini") {
          if (h.online && h.geminiModels?.length) {
            nextProvider = "gemini";
            nextModel = h.geminiModels[0];
          } else {
            nextProvider = "rules";
            nextModel = "offline-rules";
          }
        } else if (cfg === "auto") {
          if (h.online && h.geminiModels?.length) {
            nextProvider = "gemini";
            nextModel = h.geminiModels[0];
          } else if (h.ollama?.reachable && ollamaModels.length > 0) {
            nextProvider = "ollama";
            nextModel = matchedOllama;
          } else {
            nextProvider = "rules";
            nextModel = "offline-rules";
          }
        } else {
          // Default "ollama" mode
          if (h.ollama?.reachable && ollamaModels.length > 0) {
            nextProvider = "ollama";
            nextModel = matchedOllama;
          } else if (h.ollama?.reachable === false) {
            nextProvider = "rules";
            nextModel = "offline-rules";
          }
        }

        setDefaultProvider(nextProvider);
        setDefaultModel(nextModel);
        if (!isDemoMode) {
          setProvider(nextProvider);
          setActiveModel(nextModel);
        }
      })
      .catch(() => {});

    return () => {
      cancelled = true;
    };
  }, []);

  // Preload speechSynthesis voices on mount and re-pick when selectedLanguage changes
  useEffect(() => {
    return preloadVoices(selectedLanguage);
  }, [selectedLanguage]);

  // Handle URL parameter ?demo=1 and SpeechRecognition support on mount
  useEffect(() => {
    if (typeof window !== "undefined") {
      const urlParams = new URLSearchParams(window.location.search);
      if (urlParams.get("demo") === "1" || urlParams.get("demo") === "true") {
        activateDemo("senior-citizen");
      }

      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      if (SpeechRecognition) {
        setSpeechSupported(true);
      }
    }
  }, []);

  // Location handler (ephemeral state only, never stored in history or DB)
  const handleAllowLocation = () => {
    setIsLocating(true);
    setShowLocationConsent(false);

    if (!navigator.geolocation) {
      setIsLocating(false);
      return;
    }

    navigator.geolocation.getCurrentPosition(
      async (pos) => {
        try {
          const { latitude, longitude } = pos.coords;
          const res = await fetch(
            `https://nominatim.openstreetmap.org/reverse?format=jsonv2&zoom=5&addressdetails=1&lat=${latitude}&lon=${longitude}`
          );
          if (!res.ok) throw new Error("Reverse geocode failed");
          const data = await res.json();
          const stateName = data?.address?.state || data?.address?.province;

          // Discard coordinates immediately, keep only state name in React state
          if (stateName) {
            setDetectedState(stateName);
            const mappedLang = getLanguageForState(stateName);
            setSelectedLanguage(mappedLang);
          }
        } catch {
          // Silently fall back to manual selector
        } finally {
          setIsLocating(false);
        }
      },
      () => {
        setIsLocating(false);
      },
      { timeout: 10000, enableHighAccuracy: false, maximumAge: 0 }
    );
  };

  const handleDismissLocation = () => {
    setShowLocationConsent(false);
  };

  // Speech Recognition Toggle
  const toggleSpeechRecognition = () => {
    if (!speechSupported) return;

    if (isListening) {
      recognitionRef.current?.stop();
      setIsListening(false);
      return;
    }

    try {
      const SpeechRecognition =
        (window as any).SpeechRecognition ||
        (window as any).webkitSpeechRecognition;
      const recognition = new SpeechRecognition();

      recognition.lang = selectedLanguage;
      recognition.continuous = false;
      recognition.interimResults = false;

      recognition.onstart = () => setIsListening(true);
      recognition.onresult = (event: any) => {
        const transcript = event.results?.[0]?.[0]?.transcript;
        if (transcript) {
          setInputValue((prev) => (prev ? `${prev} ${transcript}` : transcript));
        }
      };
      recognition.onerror = () => setIsListening(false);
      recognition.onend = () => setIsListening(false);

      recognitionRef.current = recognition;
      recognition.start();
    } catch {
      setIsListening(false);
    }
  };

  // Send message
  const handleSendMessage = async (textToSend?: string) => {
    const text = (textToSend || inputValue).trim();
    if (!text || isLoading) return;

    // Save only question text to localStorage
    saveQuestionToHistory(text);

    // Close guided check if open
    setShowGuidedCheck(false);

    const userMessage: Message = {
      id: `usr-${Date.now()}`,
      role: "user",
      content: text,
    };

    const newMessages = [...messages, userMessage];
    setMessages(newMessages);
    setInputValue("");
    setIsLoading(true);

    try {
      const payloadMessages = newMessages.map((m) => ({
        role: m.role,
        content: m.content,
      }));

      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: payloadMessages,
          language: selectedLanguage,
          state: detectedState || undefined,
        }),
      });

      if (!res.ok) throw new Error(`HTTP error ${res.status}`);

      const data = await res.json();
      setProvider(data.provider || defaultProvider);
      setActiveModel(data.model || defaultModel);

      const assistantMessage: Message = {
        id: `ast-${Date.now()}`,
        role: "assistant",
        content: data.reply,
      };

      setMessages((prev) => [...prev, assistantMessage]);
    } catch {
      setProvider("demo");
      setActiveModel("demo");
      const fallbackMsg: Message = {
        id: `ast-${Date.now()}`,
        role: "assistant",
        content: t.demoFallbackMessage,
      };
      setMessages((prev) => [...prev, fallbackMsg]);
    } finally {
      setIsLoading(false);
    }
  };

  // Reset to Welcome / Home screen
  const handleHome = () => {
    setMessages([]);
    setInputValue("");
    setIsDemoMode(false);
    setShowGuidedCheck(false);
    setProvider(defaultProvider);
    setActiveModel(defaultModel);
  };

  // Back to previous view
  const handleBack = () => {
    if (messages.length > 0) {
      setMessages([]);
    }
    setShowGuidedCheck(false);
  };

  // Activate Demo Scenario
  const activateDemo = (demoId: string) => {
    setIsDemoMode(true);
    setActiveDemoId(demoId);
    setProvider("demo");
    setActiveModel("demo");
    setShowGuidedCheck(false);

    const scenario = DEMO_CONVERSATIONS.find((d) => d.id === demoId);
    if (scenario) {
      setMessages(
        scenario.messages.map((m, idx) => ({
          id: `demo-${demoId}-${idx}`,
          role: m.role,
          content: m.content,
        }))
      );
    }
  };

  // Common Question Chips in the active selected language
  const commonChips = [t.chip1, t.chip2];

  return (
    <div className="main-page-wrapper flex min-h-screen w-full relative font-sans text-white">
      {/* 1. LEFT SIDEBAR: desktop 260px fixed glass panel, mobile slide-in drawer */}
      <Sidebar
        history={history}
        onSelectQuestion={(q) => handleSendMessage(q)}
        onClearHistory={handleClearHistory}
        onOpenAbout={() => setIsAboutModalOpen(true)}
        onHome={handleHome}
        onBack={handleBack}
        canGoBack={messages.length > 0 || showGuidedCheck}
        isOpenMobile={isSidebarOpenMobile}
        onCloseMobile={() => setIsSidebarOpenMobile(false)}
        language={selectedLanguage}
      />

      {/* 2. MAIN APP CONTAINER */}
      <div className="flex-1 flex flex-col min-h-screen min-w-0 relative">
        {/* Header Bar */}
        <header className="sticky top-0 z-30 bg-white/12 backdrop-blur-[14px] border-b border-white/25 shadow-md print:hidden">
          {/* Subtle Tricolour Stripe at very top */}
          <div className="h-1.5 w-full grid grid-cols-3 shrink-0" aria-hidden="true">
            <div className="bg-[#FF9933]" />
            <div className="bg-white/90 border-y border-white/30" />
            <div className="bg-[#138808]" />
          </div>

          <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between gap-3">
            {/* Left Controls: Menu button (mobile) + Heart Icon + Titles */}
            <div className="flex items-center gap-3">
              {/* Mobile Menu Button */}
              <button
                type="button"
                onClick={() => setIsSidebarOpenMobile(true)}
                className="md:hidden p-2 rounded-xl bg-white/10 hover:bg-white/20 border border-white/20 text-white transition active:scale-95 cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400"
                aria-label="Open navigation menu"
              >
                <Menu className="w-5 h-5" />
              </button>

              {/* Heart / Health Icon (NO official government logo) */}
              <div className="w-10 h-10 rounded-2xl bg-emerald-600/90 border border-white/30 flex items-center justify-center text-white shadow-md shadow-emerald-950/30 shrink-0">
                <HeartPulse className="w-5 h-5" />
              </div>

              <div>
                <div className="flex items-center gap-2">
                  <h1 className="text-base sm:text-lg font-black tracking-tight text-white drop-shadow-xs">
                    Swasthya Sahayak (स्वास्थ्य सहायक)
                  </h1>
                  <StatusPill provider={provider} modelName={activeModel} />
                </div>
                <p className="text-xs text-white/80 font-medium hidden sm:block">
                  {t.appSubtitle}
                </p>
              </div>
            </div>

            {/* Right Header Controls: Demo Toggle & Language Selector */}
            <div className="flex items-center gap-2 ml-auto">
              <button
                type="button"
                onClick={() => {
                  if (isDemoMode) {
                    handleHome();
                  } else {
                    activateDemo("senior-citizen");
                  }
                }}
                className={`hidden sm:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition min-h-[38px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                  isDemoMode
                    ? "bg-amber-500/80 text-white border-amber-300"
                    : "bg-white/10 text-white border-white/25 hover:bg-white/20"
                }`}
                title="Toggle Preloaded Village Scenarios"
              >
                <Sparkles className="w-3.5 h-3.5 text-amber-300" />
                <span>{isDemoMode ? t.exitDemo : t.demoMode}</span>
              </button>

              <LanguageSelect
                selectedLanguage={selectedLanguage}
                onLanguageChange={setSelectedLanguage}
                detectedState={detectedState}
              />
            </div>
          </div>
        </header>

        {/* Main Body */}
        <main className="flex-1 max-w-4xl w-full mx-auto px-4 flex flex-col relative z-10 py-6">
          {/* Location Consent Notice (if allowed) */}
          {showLocationConsent && (
            <LocationConsent
              onAllow={handleAllowLocation}
              onChooseMyself={handleDismissLocation}
              isLocating={isLocating}
              language={selectedLanguage}
            />
          )}

          {/* Demo Scenario Picker Bar */}
          {isDemoMode && (
            <div className="mb-4 p-3.5 bg-amber-950/60 backdrop-blur-md border border-amber-400/40 rounded-2xl shadow-lg print:hidden animate-fade-in">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs font-bold uppercase tracking-wider text-amber-200 flex items-center gap-1.5">
                  <Sparkles className="w-4 h-4 text-amber-300" />
                  Demo Mode: Preloaded Village Kiosk Scenarios
                </span>
                <button
                  type="button"
                  onClick={handleHome}
                  className="text-xs text-amber-200 underline hover:text-white font-bold cursor-pointer"
                >
                  Clear
                </button>
              </div>
              <div className="flex flex-wrap gap-2">
                {DEMO_CONVERSATIONS.map((demo) => (
                  <button
                    key={demo.id}
                    type="button"
                    onClick={() => activateDemo(demo.id)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition border min-h-[36px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-amber-400 ${
                      activeDemoId === demo.id
                        ? "bg-amber-600 text-white border-amber-300 shadow-xs"
                        : "bg-white/10 text-amber-100 border-white/20 hover:bg-white/20"
                    }`}
                  >
                    {demo.title}
                  </button>
                ))}
              </div>
            </div>
          )}

          {/* HERO CARD (When messages are empty): Frosted-glass style with input bar, Quick check, and chips */}
          {messages.length === 0 && !showGuidedCheck && (
            <div className="my-auto py-6 sm:py-10 flex flex-col items-center max-w-2xl mx-auto w-full">
              <div className="w-full bg-white/12 backdrop-blur-[14px] border border-white/25 rounded-2xl p-6 sm:p-8 shadow-2xl text-left space-y-5 animate-fade-in">
                {/* Title and Hindi subtitle (shown only when Hindi is selected) */}
                <div className="space-y-1.5">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
                      Ayushman Bharat PM-JAY
                    </span>
                    <span className="text-white/40">•</span>
                    <span className="text-xs text-white/70">{t.communityHelper}</span>
                  </div>
                  <h2 className="text-xl sm:text-2xl font-black text-white tracking-tight leading-snug">
                    {t.welcomeHeading}
                  </h2>
                  {selectedLanguage.startsWith("hi") && (
                    <p className="text-sm sm:text-base text-emerald-100/90 font-medium">
                      {t.welcomeSubtitle}
                    </p>
                  )}
                </div>

                {/* Input Bar inside the Hero Card */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    handleSendMessage();
                  }}
                  className="flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-2xl p-2 border border-white/30 shadow-inner focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400/30 transition"
                >
                  {speechSupported && (
                    <button
                      type="button"
                      onClick={toggleSpeechRecognition}
                      className={`p-2.5 rounded-xl transition min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                        isListening
                          ? "bg-rose-500 text-white animate-pulse"
                          : "text-white/70 hover:text-white hover:bg-white/15"
                      }`}
                      title={isListening ? "Stop listening" : "Speak in your language"}
                      aria-label={isListening ? "Stop listening" : "Speak in your language"}
                    >
                      {isListening ? (
                        <MicOff className="w-5 h-5" />
                      ) : (
                        <Mic className="w-5 h-5" />
                      )}
                    </button>
                  )}

                  <input
                    ref={heroInputRef}
                    type="text"
                    value={inputValue}
                    onChange={(e) => setInputValue(e.target.value)}
                    placeholder={isListening ? t.listening : t.inputPlaceholder}
                    disabled={isLoading}
                    className="flex-1 bg-transparent px-3 py-2 text-base text-white placeholder:text-white/60 focus:outline-none disabled:opacity-50 min-h-[44px]"
                    aria-label={t.inputPlaceholder}
                  />

                  <button
                    type="submit"
                    disabled={!inputValue.trim() || isLoading}
                    className="p-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md shadow-emerald-950/40 disabled:opacity-40 disabled:cursor-not-allowed transition active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                    title={t.sendButton}
                    aria-label={t.sendButton}
                  >
                    <Send className="w-5 h-5" />
                  </button>
                </form>

                {/* Green "Quick eligibility check" button */}
                <div>
                  <button
                    type="button"
                    onClick={() => setShowGuidedCheck(true)}
                    className="w-full flex items-center justify-center gap-2.5 px-6 py-3.5 bg-emerald-600 hover:bg-emerald-500 text-white font-extrabold text-base rounded-2xl shadow-lg shadow-emerald-950/40 transition active:scale-[0.99] focus:outline-none focus:ring-3 focus:ring-emerald-400 cursor-pointer min-h-[50px] border border-emerald-400/30"
                  >
                    <CheckCircle2 className="w-5 h-5 text-white" />
                    <span>{t.quickCheckButton}</span>
                  </button>
                </div>

                {/* Two Common-Question Chips in Active Language */}
                <div className="pt-2 border-t border-white/15 space-y-2">
                  <div className="flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-emerald-200">
                    <Sparkles className="w-3.5 h-3.5 text-emerald-300" />
                    <span>{t.commonQuestionsLabel}</span>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                    {[t.chip1, t.chip2].map((chip, idx) => (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => handleSendMessage(chip)}
                        className="w-full p-3.5 bg-white/10 hover:bg-white/20 border border-white/20 hover:border-white/35 rounded-xl text-left text-xs sm:text-sm text-white font-medium shadow-sm transition active:scale-[0.98] flex items-center justify-between group min-h-[46px] cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400"
                      >
                        <span className="leading-snug pr-2">{chip}</span>
                        <ArrowRight className="w-4 h-4 text-emerald-300 shrink-0 opacity-70 group-hover:opacity-100 group-hover:translate-x-1 transition" />
                      </button>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* CHAT MESSAGES AREA (When messages > 0) */}
          {messages.length > 0 && (
            <div className="flex-1 py-4 space-y-4 pb-40">
              {messages.map((msg) => (
                <MessageBubble
                  key={msg.id}
                  role={msg.role}
                  content={msg.content}
                  language={selectedLanguage}
                  onAskFollowUp={(query) => handleSendMessage(query)}
                />
              ))}

              {/* Skeleton Shimmer Loading Indicator */}
              {isLoading && (
                <div className="flex items-start gap-3 animate-fade-in" aria-live="polite">
                  <div className="w-9 h-9 rounded-2xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                    <Bot className="w-5 h-5" />
                  </div>
                  <div className="bg-white/12 backdrop-blur-[14px] border border-white/25 rounded-2xl px-5 py-4 shadow-xl w-72 sm:w-96 space-y-2">
                    <div className="h-3 w-3/4 rounded-full skeleton-shimmer" />
                    <div className="h-3 w-full rounded-full skeleton-shimmer" />
                    <div className="h-3 w-5/6 rounded-full skeleton-shimmer" />
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>
          )}
        </main>

        {/* 3. FIXED BOTTOM INPUT BAR & FOOTER (When messages > 0 and Quick Check is closed) */}
        {messages.length > 0 && !showGuidedCheck && (
          <div className="fixed bottom-0 left-0 right-0 md:left-[260px] z-20 bg-[#06281e]/90 backdrop-blur-[16px] border-t border-white/20 pt-3 pb-3 px-4 print:hidden">
            <div className="max-w-4xl mx-auto w-full">
              {/* Input Form */}
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSendMessage();
                }}
                className="flex items-center gap-2 bg-white/15 backdrop-blur-md rounded-2xl p-2 border border-white/25 shadow-md focus-within:border-emerald-400 focus-within:ring-2 focus-within:ring-emerald-400/30 transition"
              >
                {speechSupported && (
                  <button
                    type="button"
                    onClick={toggleSpeechRecognition}
                    className={`p-2.5 rounded-xl transition min-h-[44px] min-w-[44px] flex items-center justify-center cursor-pointer focus:outline-none focus:ring-2 focus:ring-emerald-400 ${
                      isListening
                        ? "bg-rose-500 text-white animate-pulse"
                        : "text-white/70 hover:text-white hover:bg-white/15"
                    }`}
                    title={isListening ? "Stop listening" : "Speak in your language"}
                    aria-label={isListening ? "Stop listening" : "Speak in your language"}
                  >
                    {isListening ? (
                      <MicOff className="w-5 h-5" />
                    ) : (
                      <Mic className="w-5 h-5" />
                    )}
                  </button>
                )}

                <input
                  ref={inputRef}
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  placeholder={isListening ? t.listening : t.inputPlaceholder}
                  disabled={isLoading}
                  className="flex-1 bg-transparent px-3 py-2 text-base text-white placeholder:text-white/60 focus:outline-none disabled:opacity-50 min-h-[44px]"
                  aria-label="Ask questions about eligibility or documents"
                />

                <button
                  type="submit"
                  disabled={!inputValue.trim() || isLoading}
                  className="p-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-bold shadow-md shadow-emerald-950/40 disabled:opacity-40 disabled:cursor-not-allowed transition active:scale-95 min-h-[44px] min-w-[44px] flex items-center justify-center focus:outline-none focus:ring-2 focus:ring-emerald-400 cursor-pointer"
                  title={t.sendButton}
                  aria-label={t.sendButton}
                >
                  <Send className="w-5 h-5" />
                </button>
              </form>

              {/* Requirement 4: Footer Disclaimer */}
              <div className="mt-2 px-1 flex flex-wrap items-center justify-between gap-2 text-xs text-white/70">
                <div className="flex items-center gap-1.5">
                  <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>
                    {t.footerDisclaimer}
                  </span>
                </div>

                <div className="flex items-center gap-2 ml-auto">
                  <button
                    type="button"
                    onClick={() => setIsAboutModalOpen(true)}
                    className="underline text-emerald-300 hover:text-white font-semibold cursor-pointer"
                  >
                    {t.aboutProject}
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Global Footer when on Welcome Screen */}
        {messages.length === 0 && !showGuidedCheck && (
          <footer className="w-full max-w-4xl mx-auto px-4 py-3 text-center text-xs text-white/70 flex flex-wrap items-center justify-center gap-2 print:hidden z-10">
            <ShieldCheck className="w-4 h-4 text-emerald-400 shrink-0" />
            <span>
              {t.footerDisclaimer}
            </span>
          </footer>
        )}
      </div>

      {/* 4. FULL-SCREEN QUICK ELIGIBILITY CHECK OVERLAY */}
      {showGuidedCheck && (
        <GuidedCheckCard
          language={selectedLanguage}
          onClose={() => setShowGuidedCheck(false)}
          onComplete={(_cardData, markdownText) => {
            setShowGuidedCheck(false);
            const assistantMessage: Message = {
              id: `ast-${Date.now()}`,
              role: "assistant",
              content: markdownText,
            };
            setMessages((prev) => [...prev, assistantMessage]);
          }}
        />
      )}

      {/* 5. ABOUT PROJECT MODAL */}
      <AboutModal
        isOpen={isAboutModalOpen}
        onClose={() => setIsAboutModalOpen(false)}
        language={selectedLanguage}
      />
    </div>
  );
};
