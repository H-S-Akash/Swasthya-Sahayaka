"use client";

import React from "react";
import { User, Bot } from "lucide-react";
import { ResultCard, parseResultCard } from "@/components/ResultCard";
import { SpeechButton } from "./SpeechButton";

export interface MessageBubbleProps {
  role: "user" | "assistant";
  content: string;
  language?: string;
  onAskFollowUp?: (context: string) => void;
}

export const MessageBubble: React.FC<MessageBubbleProps> = ({
  role,
  content,
  language = "en-IN",
  onAskFollowUp,
}) => {
  const isUser = role === "user";
  const parsedResult = !isUser ? parseResultCard(content) : null;

  return (
    <div
      className={`flex items-start gap-3 w-full animate-fade-in ${
        isUser ? "flex-row-reverse" : "flex-row"
      }`}
    >
      {/* Avatar */}
      <div
        className={`w-9 h-9 rounded-2xl flex items-center justify-center shrink-0 shadow-sm border border-white/25 ${
          isUser
            ? "bg-white/20 text-white"
            : "bg-emerald-600 text-white"
        }`}
        aria-hidden="true"
      >
        {isUser ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
      </div>

      {/* Content */}
      <div className={`max-w-[88%] sm:max-w-[80%] ${isUser ? "text-right" : "text-left"}`}>
        {isUser ? (
          <div className="inline-block bg-emerald-700/90 border border-emerald-400/30 text-white px-5 py-3 rounded-2xl rounded-tr-sm text-base leading-relaxed shadow-md text-left">
            {content}
          </div>
        ) : (
          <div className="w-full">
            {parsedResult ? (
              <ResultCard
                cardData={parsedResult}
                language={language}
                onAskFollowUp={onAskFollowUp}
              />
            ) : (
              <div className="group relative inline-block bg-white/15 backdrop-blur-[14px] border border-white/25 text-white px-5 py-3.5 rounded-2xl rounded-tl-sm text-base leading-relaxed shadow-lg whitespace-pre-line text-left">
                <div>{content}</div>

                {/* Read Aloud button for regular text replies */}
                <div className="mt-2.5 pt-2 border-t border-white/15 flex items-center justify-end">
                  <SpeechButton textToRead={content} language={language} compact={false} />
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
