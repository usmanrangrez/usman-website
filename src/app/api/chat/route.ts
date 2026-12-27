import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO } from "@/data/portfolio";
import {
  buildPortfolioSystemPrompt,
  createRateLimiter,
  generateGroundedFallbackAnswer,
  validateChatPayload,
  type ChatMessage,
} from "@/lib/ai-grounding";

const limiter = createRateLimiter(20, 10 * 60 * 1000);

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "local";
}

interface GeminiAttemptResult {
  text: string | null;
  status?: number;
  detail?: string;
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<GeminiAttemptResult> {
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  const isThinkingModel = model.startsWith("gemini-2.5");
  const generationConfig: Record<string, unknown> = {
    temperature: 0.35,
    maxOutputTokens: 512,
  };
  if (isThinkingModel) {
    // Prevent 2.5 Flash from burning output tokens on hidden thinking parts
    generationConfig.thinkingConfig = { thinkingBudget: 0 };
  }

  const res = await fetch(endpoint, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      "x-goog-api-key": apiKey,
    },
    body: JSON.stringify({
      systemInstruction: {
        parts: [{ text: systemPrompt }],
      },
      contents: messages.map((m) => ({
        role: m.role === "assistant" ? "model" : "user",
        parts: [{ text: m.content }],
      })),
      generationConfig,
    }),
    signal: AbortSignal.timeout(14000),
  });

  if (!res.ok) {
    const errText = await res.text().catch(() => "");
    return { text: null, status: res.status, detail: errText.slice(0, 200) };
  }

  const payload = (await res.json()) as {
    candidates?: Array<{
      content?: { parts?: Array<{ text?: string; thought?: boolean }> };
    }>;
  };

  const parts = payload.candidates?.[0]?.content?.parts ?? [];
  const text = parts
    .filter((p) => !p.thought && typeof p.text === "string")
    .map((p) => p.text)
    .join("")
    .trim();

  return { text: text || null, status: 200 };
}

export async function POST(req: NextRequest) {
  const ip = getClientIp(req);
  const limit = limiter.check(ip);

  if (!limit.allowed) {
    return NextResponse.json(
      { error: `Too many questions right now. Try again in ${limit.retryAfterSec}s.` },
      { status: 429, headers: { "Retry-After": String(limit.retryAfterSec) } }
    );
  }

  let body: unknown;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON payload." }, { status: 400 });
  }

  const parsed = validateChatPayload(body);
  if (!parsed.ok) {
    return NextResponse.json({ error: parsed.error }, { status: 400 });
  }

  const latestQuestion = parsed.messages[parsed.messages.length - 1].content;
  const apiKey = process.env.GEMINI_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json({
      reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
      mode: "local",
      remaining: limit.remaining,
    });
  }

  const primary = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const candidates = Array.from(
    new Set([primary, "gemini-2.5-flash-lite", "gemini-2.0-flash"])
  );
  const systemPrompt = buildPortfolioSystemPrompt(PORTFOLIO);
  let lastStatus: number | undefined;

  for (const model of candidates) {
    try {
      const result = await callGeminiModel(model, apiKey, systemPrompt, parsed.messages);
      if (result.text) {
        return NextResponse.json({
          reply: result.text,
          mode: "gemini",
          model,
          remaining: limit.remaining,
        });
      }
      lastStatus = result.status;
      console.error(`[chat] Gemini ${model} failed (${result.status ?? "empty"}): ${result.detail ?? ""}`);
      // Don't retry other models if key itself is rejected (401/403)
      if (result.status === 401 || result.status === 403) break;
    } catch (err) {
      console.error(`[chat] Gemini ${model} threw:`, err instanceof Error ? err.message : err);
    }
  }

  return NextResponse.json({
    reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
    mode: "fallback",
    reason: lastStatus ? `upstream_${lastStatus}` : "upstream_error",
    remaining: limit.remaining,
  });
}
