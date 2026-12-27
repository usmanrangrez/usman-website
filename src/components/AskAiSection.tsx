"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { RotateCcw, Send, Sparkles } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const INITIAL_MESSAGE: Message = {
  role: "assistant",
  content: `Ask me anything about **${PORTFOLIO.person.firstName}** — his fintech work at New Street Technologies, **DevGuard** (LangGraph + RAG & evals), **ParkandCharge** (Eureka + Circuit Breaker), stack, or Werkstudent availability in Germany.`,
};

function RichText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*)/g);
  return (
    <>
      {parts.map((part, i) =>
        part.startsWith("**") && part.endsWith("**") ? (
          <strong key={i} className="font-semibold text-[var(--foreground)]">
            {part.slice(2, -2)}
          </strong>
        ) : (
          <span key={i}>{part}</span>
        )
      )}
    </>
  );
}

export function AskAiSection() {
  const [messages, setMessages] = useState<Message[]>([INITIAL_MESSAGE]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [mode, setMode] = useState<"ready" | "gemini" | "local" | "fallback">("ready");
  const [error, setError] = useState<string | null>(null);

  const listRef = useRef<HTMLDivElement>(null);
  const messagesRef = useRef<Message[]>(messages);
  messagesRef.current = messages;

  const ask = useCallback(async (rawQuestion: string) => {
    const question = rawQuestion.trim();
    if (!question || loading) return;

    setError(null);
    const nextHistory: Message[] = [...messagesRef.current, { role: "user", content: question }];
    setMessages(nextHistory);
    setInput("");
    setLoading(true);

    try {
      // Send only real conversational turns (skip initial greeting)
      const payloadMessages = nextHistory.slice(1).slice(-6);
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: payloadMessages }),
      });

      const data = (await res.json()) as {
        reply?: string;
        error?: string;
        mode?: "gemini" | "local" | "fallback";
      };

      if (!res.ok || !data.reply) {
        setError(data.error || "Could not get a response right now.");
        return;
      }

      if (data.mode) setMode(data.mode);
      setMessages((prev) => [...prev, { role: "assistant", content: data.reply! }]);
    } catch {
      setError("Network error while reaching the portfolio assistant.");
    } finally {
      setLoading(false);
    }
  }, [loading]);

  // Allow Cmd+K palette to trigger an instant question
  useEffect(() => {
    const onPrompt = (e: Event) => {
      const q = (e as CustomEvent<{ question?: string }>).detail?.question;
      if (q) void ask(q);
    };
    window.addEventListener("portfolio:ask-ai", onPrompt);
    return () => window.removeEventListener("portfolio:ask-ai", onPrompt);
  }, [ask]);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading]);

  const badgeText =
    mode === "gemini"
      ? "Gemini Live"
      : mode === "local"
        ? "Grounded Preview · add GEMINI_API_KEY"
        : mode === "fallback"
          ? "Grounded Fallback"
          : "Gemini 2.5 Flash · Portfolio-Grounded";

  return (
    <section id="ask-ai" className="page-rail pb-14 scroll-mt-20">
      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
        <div className="flex items-center gap-2">
          <Sparkles className="w-4 h-4 text-[var(--accent)]" />
          <h2 className="text-base font-semibold text-[var(--foreground)]">Ask AI About Me</h2>
        </div>
        <span className="text-[11px] font-mono-ui text-[var(--muted)]">{badgeText}</span>
      </div>

      <div
        className="mt-4 rounded-2xl border border-[var(--border)] bg-[var(--surface)]/65 overflow-hidden"
        style={{ boxShadow: "var(--shadow-raised)" }}
      >
        {/* Top Context Strip */}
        <div className="px-4 py-2.5 border-b border-dashed border-[var(--border)] blueprint-bg flex items-center justify-between gap-2">
          <span className="text-[11px] font-mono-ui text-[var(--muted)] truncate">
            grounded on src/data/portfolio.ts · rate-limited · off-topic guarded
          </span>
          {messages.length > 1 && (
            <button
              type="button"
              onClick={() => {
                setMessages([INITIAL_MESSAGE]);
                setError(null);
              }}
              className="inline-flex items-center gap-1 text-[11px] font-mono-ui text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer shrink-0"
            >
              <RotateCcw className="w-3 h-3" /> Reset
            </button>
          )}
        </div>

        {/* One-Tap Recruiter Prompt Chips */}
        <div className="px-4 pt-3 flex flex-wrap gap-1.5">
          {PORTFOLIO.aiPresets.map((preset) => (
            <button
              key={preset}
              type="button"
              disabled={loading}
              onClick={() => void ask(preset)}
              className="px-2.5 py-1 rounded-full text-xs border border-[var(--border)] bg-[var(--background)]/80 text-[var(--prose)] hover:border-[var(--accent)] hover:text-[var(--foreground)] transition-colors cursor-pointer disabled:opacity-50 text-left"
            >
              {preset}
            </button>
          ))}
        </div>

        {/* Conversation Feed */}
        <div
          ref={listRef}
          className="px-4 py-3.5 space-y-3 max-h-80 overflow-y-auto"
          aria-live="polite"
        >
          {messages.map((m, idx) => (
            <div
              key={idx}
              className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
            >
              <div
                className={`max-w-[88%] rounded-xl px-3.5 py-2.5 text-xs sm:text-[13px] leading-relaxed whitespace-pre-line ${
                  m.role === "user"
                    ? "bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] font-medium"
                    : "bg-[var(--background)] border border-[var(--border)] text-[var(--prose)]"
                }`}
              >
                <RichText text={m.content} />
              </div>
            </div>
          ))}

          {loading && (
            <div className="flex justify-start">
              <div className="px-3.5 py-2.5 rounded-xl bg-[var(--background)] border border-[var(--border)] text-xs font-mono-ui text-[var(--muted)]">
                Reading portfolio context...
              </div>
            </div>
          )}

          {error && (
            <div className="text-xs font-mono-ui text-[var(--marker)] px-1">{error}</div>
          )}
        </div>

        {/* Composer */}
        <form
          onSubmit={(e) => {
            e.preventDefault();
            void ask(input);
          }}
          className="p-3 border-t border-dashed border-[var(--border)] bg-[var(--background)]/60 flex items-center gap-2"
        >
          <input
            type="text"
            value={input}
            maxLength={400}
            onChange={(e) => setInput(e.target.value)}
            placeholder="Ask about DevGuard, Circuit Breaker, migrations, or availability..."
            className="flex-1 bg-transparent px-2 py-1.5 text-xs sm:text-sm text-[var(--foreground)] placeholder:text-[var(--subtle)] outline-none"
          />
          <button
            type="submit"
            disabled={loading || !input.trim()}
            aria-label="Send question"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] hover:opacity-90 disabled:opacity-40 transition-opacity cursor-pointer shrink-0"
          >
            <Send className="w-3.5 h-3.5" />
            <span>Ask</span>
          </button>
        </form>
      </div>
    </section>
  );
}
