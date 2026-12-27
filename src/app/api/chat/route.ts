import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO } from "@/data/portfolio";
import {
  buildPortfolioSystemPrompt,
  createRateLimiter,
  generateGroundedFallbackAnswer,
  validateChatPayload,
} from "@/lib/ai-grounding";

const limiter = createRateLimiter(15, 10 * 60 * 1000);

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "local";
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

  const model = process.env.GEMINI_MODEL?.trim() || "gemini-2.5-flash";
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    model
  )}:generateContent`;

  try {
    const geminiRes = await fetch(endpoint, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "x-goog-api-key": apiKey,
      },
      body: JSON.stringify({
        system_instruction: {
          parts: [{ text: buildPortfolioSystemPrompt(PORTFOLIO) }],
        },
        contents: parsed.messages.map((m) => ({
          role: m.role === "assistant" ? "model" : "user",
          parts: [{ text: m.content }],
        })),
        generationConfig: {
          temperature: 0.3,
          maxOutputTokens: 320,
        },
      }),
      signal: AbortSignal.timeout(12000),
    });

    if (!geminiRes.ok) {
      return NextResponse.json({
        reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
        mode: "fallback",
        remaining: limit.remaining,
      });
    }

    const payload = (await geminiRes.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const text = payload.candidates?.[0]?.content?.parts
      ?.map((p) => p.text ?? "")
      .join("")
      .trim();

    if (!text) {
      return NextResponse.json({
        reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
        mode: "fallback",
        remaining: limit.remaining,
      });
    }

    return NextResponse.json({
      reply: text,
      mode: "gemini",
      model,
      remaining: limit.remaining,
    });
  } catch {
    return NextResponse.json({
      reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
      mode: "fallback",
      remaining: limit.remaining,
    });
  }
}
