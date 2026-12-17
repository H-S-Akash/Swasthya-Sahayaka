import { NextResponse } from "next/server";
import { getHealthStatus } from "@/lib/llm";

export const dynamic = "force-dynamic";

export async function GET() {
  try {
    const health = await getHealthStatus();
    return NextResponse.json(health, { status: 200 });
  } catch (err: any) {
    console.error("[API /api/health Error]:", err?.name, err?.message, err?.cause?.code, err?.cause?.message);
    return NextResponse.json(
      {
        node: process.version,
        online: false,
        configuredProvider: (process.env.LLM_PROVIDER || "ollama").toLowerCase(),
        configuredOllamaModel: process.env.OLLAMA_MODEL || "gemma3:4b",
        geminiKeyPresent: false,
        geminiModels: [],
        geminiError: err?.message || "Health check failed",
        ollama: {
          url: process.env.OLLAMA_URL || "http://127.0.0.1:11434",
          reachable: false,
          models: [],
          error: "Health check error",
        },
      },
      { status: 500 }
    );
  }
}
