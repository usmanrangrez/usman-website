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
let cachedWorkingModel: string | null = null;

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

async function discoverFlashModels(apiKey: string): Promise<string[]> {
  try {
    const res = await fetch("https://generativelanguage.googleapis.com/v1beta/models?pageSize=100", {
      headers: { "x-goog-api-key": apiKey },
      signal: AbortSignal.timeout(8000),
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

    // Prefer stable/latest/lite flash variants first, newest version order
    return names
      .sort((a, b) => {
        const score = (n: string) =>
          n === "gemini-flash-latest" ? 100 : n.includes("lite") ? 60 : 80;
        const diff = score(b) - score(a);
        return diff !== 0 ? diff : b.localeCompare(a);
      })
      .slice(0, 4);
  } catch {
    return [];
  }
}

async function callGeminiModel(
  model: string,
  apiKey: string,
  systemPrompt: string,
  messages: ChatMessage[]
): Promise<GeminiAttemptResult> {
  const cleanModel = model.replace(/^models\//, "");
  const endpoint = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(
    cleanModel
  )}:generateContent`;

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
        maxOutputTokens: 800,
      },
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

  const systemPrompt = buildPortfolioSystemPrompt(PORTFOLIO);
  const initialCandidates = Array.from(
    new Set(
      [
        cachedWorkingModel,
        process.env.GEMINI_MODEL?.trim(),
        "gemini-flash-latest",
      ].filter((m): m is string => Boolean(m))
    )
  );

  const tried = new Set<string>();
  let lastStatus: number | undefined;

  const tryList = async (models: string[]) => {
    for (const model of models) {
      if (tried.has(model)) continue;
      tried.add(model);
      try {
        const result = await callGeminiModel(model, apiKey, systemPrompt, parsed.messages);
        if (result.text) {
          cachedWorkingModel = model;
          return { text: result.text, model };
        }
        lastStatus = result.status;
        console.error(
          `[chat] Gemini ${model} failed (${result.status ?? "empty"}): ${result.detail ?? ""}`
        );
        if (result.status === 401 || result.status === 403) return null;
      } catch (err) {
        console.error(`[chat] Gemini ${model} threw:`, err instanceof Error ? err.message : err);
      }
    }
    return null;
  };

  let hit = await tryList(initialCandidates);
  if (!hit && lastStatus !== 401 && lastStatus !== 403) {
    const discovered = await discoverFlashModels(apiKey);
    if (discovered.length > 0) {
      hit = await tryList(discovered);
    }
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
    reason: lastStatus ? `upstream_${lastStatus}` : "upstream_error",
    remaining: limit.remaining,
  });
}
