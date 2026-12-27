import { NextRequest, NextResponse } from "next/server";
import { PORTFOLIO } from "@/data/portfolio";
import {
  buildPortfolioSystemPrompt,
  createRateLimiter,
  generateGroundedFallbackAnswer,
  validateChatPayload,
  type ChatMessage,
} from "@/lib/ai-grounding";

export const maxDuration = 30;

const limiter = createRateLimiter(20, 10 * 60 * 1000);
let cachedWorkingModel: string | null = null;

function getClientIp(req: NextRequest): string {
  const fwd = req.headers.get("x-forwarded-for");
  if (fwd) return fwd.split(",")[0]?.trim() || "unknown";
  return req.headers.get("x-real-ip") ?? "local";
}

interface GeminiAttemptResult {
  model: string;
  text: string | null;
  status?: number;
  detail?: string;
}

async function discoverFlashModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", {
      headers: { "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(5000),
    });
    if (!res.ok) return [];
    const data = (await res.json()) as {
      models?: Array<{ name?: string; supportedGenerationMethods?: string[] }>;
    };

    const names = (data.models ?? [])
      .filter((m) => m.supportedGenerationMethods?.includes("generateContent"))
      .map((m) => (m.name ?? "").replace(/^models\//, ""))
      .filter(
        (name) =>
          name.startsWith("gemini-") &&
          name.includes("flash") &&
          !/(image|audio|tts|embedding|vision|live|omni)/.test(name)
      );

    // Prefer lite/low-congestion flash models first for snappy portfolio Q&A
    return names
      .sort((a, b) => {
        const score = (n: string) =>
          n.includes("lite") ? 100 : n === "gemini-flash-latest" ? 90 : 75;
        const diff = score(b) - score(a);
        return diff !== 0 ? diff : b.localeCompare(a);
      })
      .slice(0, 5);
  } catch {
    return [];
  }
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[],
  timeoutMs = 6500
): Promise<GeminiAttemptResult> {
  const cleanModel = model.replace(/^models\//, "");
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cleanModel
  )}:generateContent`;

  try {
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
        generationConfig: {
          temperature: 0.35,
          maxOutputTokens: 600,
        },
      }),
      signal: AbortSignal.timeout(timeoutMs),
    });

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return { model: cleanModel, text: null, status: res.status, detail: errText.slice(0, 160) };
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

    return { model: cleanModel, text: text || null, status: 200 };
  } catch (err) {
    return {
      model: cleanModel,
      text: null,
      status: 504,
      detail: err instanceof Error ? err.message.slice(0, 120) : "timeout",
    };
  }
}

async function raceModels(
  models: string[],
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[],
  diagnostics: string[]
): Promise<{ text: string; model: string } | null> {
  if (models.length === 0) return null;

  try {
    const winner = await Promise.any(
      models.map(async (model) => {
        const res = await callGeminiModel(model, apiKey, systemPrompt, messages);
        if (res.text) return { text: res.text, model: res.model };
        diagnostics.push(`${res.model}:${res.status ?? "empty"}`);
        console.error(`[chat] Gemini ${res.model} failed (${res.status}): ${res.detail ?? ""}`);
        throw new Error(`${res.model}:${res.status ?? "empty"}`);
      })
    );
    cachedWorkingModel = winner.model;
    return winner;
  } catch {
    return null;
  }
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

  const systemPrompt = buildPortfolioSystemPrompt(PORTFOLIO);
  const diagnostics: string[] = [];

  // Fast path: if we already have a healthy cached model, try it first
  if (cachedWorkingModel) {
    const quick = await callGeminiModel(cachedWorkingModel, apiKey, systemPrompt, parsed.messages, 6500);
    if (quick.text) {
      return NextResponse.json({
        reply: quick.text,
        mode: "gemini",
        model: quick.model,
        remaining: limit.remaining,
      });
    }
    diagnostics.push(`${quick.model}:${quick.status ?? "empty"}`);
    cachedWorkingModel = null;
  }

  // Wave 1: race low-congestion Flash-Lite + Flash-Latest (plus optional GEMINI_MODEL) in parallel
  const wave1 = Array.from(
    new Set(
      [
        process.env.GEMINI_MODEL?.trim(),
        "gemini-flash-lite-latest",
        "gemini-flash-latest",
      ].filter((m): m is string => Boolean(m))
    )
  );

  let hit = await raceModels(wave1, apiKey, systemPrompt, parsed.messages, diagnostics);

  // Wave 2: discover live available Flash models for this key if wave 1 missed (skip on 401/403 key errors)
  const keyRejected = diagnostics.some((d) => d.endsWith(":401") || d.endsWith(":403"));
  if (!hit && !keyRejected) {
    const discovered = (await discoverFlashModels(apiKey)).filter((m) => !wave1.includes(m));
    hit = await raceModels(discovered.slice(0, 3), apiKey, systemPrompt, parsed.messages, diagnostics);
  }

  if (hit) {
    return NextResponse.json({
      reply: hit.text,
      mode: "gemini",
      model: hit.model,
      remaining: limit.remaining,
    });
  }

  return NextResponse.json({
    reply: generateGroundedFallbackAnswer(latestQuestion, PORTFOLIO),
    mode: "fallback",
    reason: diagnostics.join(", ") || "upstream_error",
    remaining: limit.remaining,
  });
}
