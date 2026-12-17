import { NextRequest, NextResponse } from "next/server";
import { getChatReply, ChatMessage, formatErrorCause } from "@/lib/llm";
import { getTranslations } from "@/lib/i18n";

export async function POST(req: NextRequest) {
  let reqLanguage = "en-IN";

  try {
    const body = await req.json().catch(() => null);

    if (!body || !Array.isArray(body.messages) || body.messages.length === 0) {
      return NextResponse.json(
        { error: "Invalid request payload. 'messages' array is required." },
        { status: 400 }
      );
    }

    const { messages, language, state } = body as {
      messages: ChatMessage[];
      language?: string;
      state?: string;
    };

    reqLanguage = language && typeof language === "string" ? language : "en-IN";

    const response = await getChatReply({
      messages,
      language: reqLanguage,
      state: state && typeof state === "string" ? state : undefined,
    });

    return NextResponse.json(response);
  } catch (err: unknown) {
    console.error("[API /api/chat Internal Error]:", formatErrorCause(err));
    const t = getTranslations(reqLanguage);

    return NextResponse.json(
      {
        reply: t.demoFallbackMessage,
        provider: "demo",
        model: "demo",
      },
      { status: 200 }
    );
  }
}
