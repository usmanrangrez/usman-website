"use client";

import { useEffect, useRef, useState } from "react";
import {
  ArrowUpRight,
  Award,
  BookOpen,
  Copy,
  Cpu,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Sparkles,
} from "lucide-react";
import { PORTFOLIO, type SocialItem } from "@/data/portfolio";

const STICKERS = [
  {
    id: "langgraph",
    label: "LangGraph & RAG · Agentic AI systems",
    rot: "-6deg",
  },
  {
    id: "keyboard",
    label: "TypeScript · Python · C++",
    rot: "2deg",
  },
  {
    id: "nodejs",
    label: "Node.js & Express · Microservices",
    rot: "6deg",
  },
  {
    id: "coffee",
    label: "Fueled in Dortmund, Germany",
    rot: "-4deg",
  },
] as const;

function SocialIcon({ name }: { name: SocialItem["icon"] }) {
  switch (name) {
    case "github":
      return <Github className="w-4 h-4" />;
    case "linkedin":
      return <Linkedin className="w-4 h-4" />;
    case "book":
      return <BookOpen className="w-4 h-4" />;
    case "award":
      return <Award className="w-4 h-4" />;
    case "cpu":
      return <Cpu className="w-4 h-4" />;
  }
}

export function HalftoneHero() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [titleIdx, setTitleIdx] = useState(0);
  const [popped, setPopped] = useState<string | null>(null);
  const [showStatusTip, setShowStatusTip] = useState(false);
  const [avatarFailed, setAvatarFailed] = useState(false);

  useEffect(() => {
    const id = setInterval(() => {
      setTitleIdx((i) => (i + 1) % PORTFOLIO.person.titles.length);
    }, 3600);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    let rafId = 0;

    const draw = (t: number) => {
      const w = canvas.clientWidth;
      const h = canvas.clientHeight;
      if (!w || !h) return;

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }

      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, w, h);

      const isDark = document.documentElement.classList.contains("dark");
      const bgGrad = ctx.createLinearGradient(0, 0, 0, h);
      if (isDark) {
        bgGrad.addColorStop(0, "#151a2e");
        bgGrad.addColorStop(0.55, "#191c28");
        bgGrad.addColorStop(1, "#131110");
      } else {
        bgGrad.addColorStop(0, "#d7e3f3");
        bgGrad.addColorStop(0.55, "#ebe5da");
        bgGrad.addColorStop(1, "#faf7f2");
      }
      ctx.fillStyle = bgGrad;
      ctx.fillRect(0, 0, w, h);

      const step = 10;
      for (let y = 4; y < h - 18; y += step) {
        const verticalFade = Math.max(0, 1 - y / (h - 14));
        for (let x = 4; x < w; x += step) {
          const wave = Math.sin(x * 0.018 + y * 0.025) * 0.5 + 0.5;
          const r = (1.05 + wave * 1.15) * verticalFade;
          if (r < 0.35) continue;

          ctx.fillStyle = isDark
            ? `rgba(148, 179, 245, ${(0.09 + wave * 0.14) * verticalFade})`
            : `rgba(82, 108, 150, ${(0.1 + wave * 0.14) * verticalFade})`;
          ctx.fillRect(x, y, r * 2, r * 2);
        }
      }

      for (let i = 0; i < 42; i++) {
        const sx = (((i * 197 + 43) % 997) / 997) * w;
        const sy = (((i * 113 + 19) % 521) / 521) * (h * 0.68);
        const pulse = reducedMotion ? 0.85 : 0.45 + 0.55 * Math.sin(t * 0.0018 + i * 1.7);
        const size = i % 5 === 0 ? 3 : 2;
        ctx.fillStyle = isDark
          ? `rgba(244, 239, 232, ${0.35 + pulse * 0.55})`
          : `rgba(58, 80, 118, ${0.25 + pulse * 0.45})`;
        ctx.fillRect(Math.round(sx), Math.round(sy), size, size);
      }

      if (!reducedMotion) {
        rafId = requestAnimationFrame(draw);
      }
    };

    const start = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(draw);
    };

    start();
    const obs = new MutationObserver(() => start());
    obs.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
    window.addEventListener("resize", start);

    return () => {
      cancelAnimationFrame(rafId);
      obs.disconnect();
      window.removeEventListener("resize", start);
    };
  }, []);

  const triggerSticker = (id: string, label: string) => {
    setPopped(id);
    window.dispatchEvent(new CustomEvent("portfolio:toast", { detail: { message: label } }));
    setTimeout(() => setPopped((curr) => (curr === id ? null : curr)), 450);
  };

  return (
    <section id="top" className="relative">
      {/* Full-bleed Halftone Night-Sky Header */}
      <div className="relative w-full h-[238px] sm:h-[260px] overflow-hidden">
        <canvas ref={canvasRef} aria-hidden="true" className="w-full h-full block" />
        <div
          aria-hidden="true"
          className="absolute inset-x-0 bottom-0 h-28 pointer-events-none"
          style={{
            background: "linear-gradient(to bottom, transparent, var(--background))",
          }}
        />

        {/* Clickable Die-Cut Dev & AI Desk Stickers */}
        <div className="absolute inset-x-0 bottom-4 max-w-[680px] mx-auto px-5 flex items-end justify-center gap-3 sm:gap-5">
          {/* Sticker 1: LangGraph Agent Sketch */}
          <button
            type="button"
            onClick={() => triggerSticker(STICKERS[0].id, STICKERS[0].label)}
            aria-label={STICKERS[0].label}
            style={{ "--rot": STICKERS[0].rot } as React.CSSProperties}
            className={`cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-xl ${
              popped === "langgraph" ? "sticker-popping" : ""
            }`}
          >
            <svg width="86" height="72" viewBox="0 0 86 72" fill="none" className="drop-shadow-lg">
              <rect x="4" y="6" width="78" height="60" rx="10" fill="#faf7f2" stroke="#1b1815" strokeWidth="3.5" />
              <rect x="11" y="13" width="64" height="46" rx="5" fill="#1e1a17" />
              <circle cx="24" cy="36" r="6" fill="#d9b88c" />
              <circle cx="48" cy="24" r="5" fill="#38bdf8" />
              <circle cx="48" cy="48" r="5" fill="#a78bfa" />
              <circle cx="66" cy="36" r="5" fill="#3fcf6e" />
              <path d="M30 34L43 26M30 38L43 46M53 26L61 33M53 46L61 39" stroke="#f4efe8" strokeWidth="1.8" strokeLinecap="round" />
            </svg>
          </button>

          {/* Sticker 2: 65% Mechanical Keyboard */}
          <button
            type="button"
            onClick={() => triggerSticker(STICKERS[1].id, STICKERS[1].label)}
            aria-label={STICKERS[1].label}
            style={{ "--rot": STICKERS[1].rot } as React.CSSProperties}
            className={`cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-xl ${
              popped === "keyboard" ? "sticker-popping" : ""
            }`}
          >
            <svg width="136" height="68" viewBox="0 0 136 68" fill="none" className="drop-shadow-lg">
              <rect x="4" y="10" width="128" height="52" rx="10" fill="#faf7f2" stroke="#1b1815" strokeWidth="3.5" />
              <rect x="11" y="16" width="114" height="40" rx="5" fill="#26211d" />
              <rect x="15" y="20" width="10" height="8" rx="1.5" fill="#f97352" />
              <rect x="27" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="39" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="51" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="63" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="75" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="87" y="20" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="99" y="20" width="21" height="8" rx="1.5" fill="#d9b88c" />

              <rect x="15" y="31" width="15" height="8" rx="1.5" fill="#d4ccc0" />
              <rect x="32" y="31" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="44" y="31" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="56" y="31" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="68" y="31" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="80" y="31" width="10" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="92" y="31" width="28" height="8" rx="1.5" fill="#38bdf8" />

              <rect x="15" y="42" width="16" height="8" rx="1.5" fill="#d4ccc0" />
              <rect x="33" y="42" width="52" height="8" rx="1.5" fill="#ebe4da" />
              <rect x="87" y="42" width="15" height="8" rx="1.5" fill="#d4ccc0" />
              <rect x="104" y="42" width="16" height="8" rx="1.5" fill="#d9b88c" />
            </svg>
          </button>

          {/* Sticker 3: Node.js Hexagon Sticker */}
          <button
            type="button"
            onClick={() => triggerSticker(STICKERS[2].id, STICKERS[2].label)}
            aria-label={STICKERS[2].label}
            style={{ "--rot": STICKERS[2].rot } as React.CSSProperties}
            className={`hidden sm:block cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-xl ${
              popped === "nodejs" ? "sticker-popping" : ""
            }`}
          >
            <svg width="78" height="68" viewBox="0 0 78 68" fill="none" className="drop-shadow-lg">
              <polygon points="39,4 71,20 71,48 39,64 7,48 7,20" fill="#faf7f2" stroke="#1b1815" strokeWidth="3.5" />
              <polygon points="39,10 64,23 64,45 39,58 14,45 14,23" fill="#2f6f3e" />
              <path d="M27 42V26l14 16V26" stroke="#faf7f2" strokeWidth="3.2" strokeLinecap="round" strokeLinejoin="round" />
              <circle cx="51" cy="39" r="3" fill="#86efac" />
            </svg>
          </button>

          {/* Sticker 4: Espresso Cup */}
          <button
            type="button"
            onClick={() => triggerSticker(STICKERS[3].id, STICKERS[3].label)}
            aria-label={STICKERS[3].label}
            style={{ "--rot": STICKERS[3].rot } as React.CSSProperties}
            className={`cursor-pointer transition-transform hover:scale-105 focus-visible:outline-2 focus-visible:outline-[var(--accent)] rounded-xl ${
              popped === "coffee" ? "sticker-popping" : ""
            }`}
          >
            <svg width="68" height="66" viewBox="0 0 68 66" fill="none" className="drop-shadow-lg">
              <ellipse cx="32" cy="54" rx="25" ry="7" fill="#faf7f2" stroke="#1b1815" strokeWidth="3" />
              <path d="M16 26h32v18a14 14 0 0 1-14 14h-4a14 14 0 0 1-14-14V26Z" fill="#faf7f2" stroke="#1b1815" strokeWidth="3" />
              <path d="M48 30h5a6 6 0 0 1 0 12h-5" stroke="#1b1815" strokeWidth="3" strokeLinecap="round" />
              <ellipse cx="32" cy="26" rx="16" ry="5" fill="#2a1c14" stroke="#1b1815" strokeWidth="2.5" />
              <path d="M26 14c0-4 3-5 3-8M36 15c0-4 3-5 3-8" stroke="#d9b88c" strokeWidth="2.2" strokeLinecap="round" />
            </svg>
          </button>
        </div>
      </div>

      {/* Main 680px Dotted-Rail Hero Body */}
      <div className="page-rail pt-5 pb-12">
        {/* Avatar (automatically loads /avatar.jpg when dropped into public/, falls back cleanly to UR monogram) */}
        <div className="flex items-center justify-between gap-3 mb-4">
          <div className="flex items-center gap-3">
            <div
              className="relative w-16 h-16 rounded-2xl border border-[var(--border-strong)] bg-[var(--surface)] flex items-center justify-center overflow-hidden blueprint-bg shrink-0"
              style={{ boxShadow: "var(--shadow-raised)" }}
            >
              {PORTFOLIO.person.avatarSrc && !avatarFailed ? (
                <img
                  src={PORTFOLIO.person.avatarSrc}
                  alt={PORTFOLIO.person.shortName}
                  onError={() => setAvatarFailed(true)}
                  className="w-full h-full object-cover object-top transition-transform duration-300 hover:scale-105"
                />
              ) : (
                <span className="font-serif-editorial text-2xl text-[var(--foreground)] tracking-tight">
                  UR
                </span>
              )}
              <span
                className="live-dot absolute bottom-1.5 right-1.5 w-2.5 h-2.5 rounded-full border-2 border-[var(--surface)]"
                style={{ backgroundColor: "var(--live)" }}
              />
            </div>

            <div className="relative">
              <button
                type="button"
                onClick={() => setShowStatusTip((v) => !v)}
                className="inline-flex items-center gap-2 px-2.5 py-1 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[11px] font-mono-ui text-[var(--prose)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
              >
                <span
                  className="w-2 h-2 rounded-full"
                  style={{ backgroundColor: "var(--live)" }}
                />
                <span>{PORTFOLIO.person.statusLabel}</span>
              </button>
              {showStatusTip && (
                <div
                  className="absolute left-0 top-9 z-20 w-64 p-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--menu-bg)] text-xs text-[var(--prose)]"
                  style={{ boxShadow: "var(--shadow-float)" }}
                >
                  M.Sc. Digital Transformation (CS) at FH Dortmund (grade 1.8) · English C1, German A2 (B1 in progress).
                </div>
              )}
            </div>
          </div>

          <span className="hidden sm:inline-flex items-center gap-1.5 text-xs font-mono-ui text-[var(--muted)]">
            <MapPin className="w-3.5 h-3.5 text-[var(--marker)]" />
            {PORTFOLIO.person.location}
          </span>
        </div>

        {/* Name & Cycling Subtitle */}
        <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--foreground)] leading-tight">
          Hi, I&apos;m{" "}
          <span className="font-hand text-[36px] sm:text-[42px] font-bold text-[var(--foreground)] align-baseline">
            {PORTFOLIO.person.shortName}.
          </span>
        </h1>
        <p className="mt-1 text-sm font-mono-ui text-[var(--muted)] min-h-[22px]">
          {PORTFOLIO.person.titles[titleIdx]}
        </p>

        {/* Rich Editorial Bio — Finance + AI + Cloud + M.Sc. Digital Transformation */}
        <div className="mt-4 space-y-3 text-[15px] text-[var(--prose)]">
          <p>
            A software engineer in{" "}
            <span className="text-[var(--foreground)] font-medium">Dortmund, Germany</span> focused on
            merging{" "}
            <span className="font-hand text-xl font-bold text-[var(--marker)] px-0.5">finance</span>,{" "}
            <span className="relative inline-block text-[var(--foreground)] font-medium">
              cloud &amp; applied AI
              <svg
                aria-hidden="true"
                viewBox="0 0 180 10"
                className="absolute left-0 -bottom-1 w-full h-2 text-[var(--marker)]"
                preserveAspectRatio="none"
              >
                <path
                  d="M2 7 Q 45 1, 90 6 T 178 4"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.2"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            into resilient production software — working primarily with{" "}
            <span className="font-medium" style={{ color: "var(--tech-ts)" }}>TypeScript</span>,{" "}
            <span className="font-medium" style={{ color: "var(--tech-py)" }}>Python</span>,{" "}
            <span className="font-medium" style={{ color: "var(--tech-node)" }}>Node.js</span>,{" "}
            <span className="font-medium" style={{ color: "var(--tech-pg)" }}>PostgreSQL</span>, and{" "}
            <span className="font-medium" style={{ color: "var(--tech-ai)" }}>LangGraph</span>.
          </p>
          <p className="text-sm text-[var(--muted)]">
            Previously engineered lending microservices and zero-downtime migrations at{" "}
            <a
              href="#experience"
              className="text-[var(--foreground)] underline decoration-[var(--border-strong)] underline-offset-4 hover:decoration-[var(--accent)]"
            >
              New Street Technologies
            </a>
            . Currently pursuing my{" "}
            <span className="text-[var(--foreground)] font-medium">
              M.Sc. in Digital Transformation (Computer Science)
            </span>{" "}
            at FH Dortmund, exploring how AI and cloud-native engineering modernize real-world financial
            and enterprise systems.
          </p>
        </div>

        {/* Hero Action Pill Row — Clicking email opens mailto directly, with separate C copy button */}
        <div className="mt-5 flex flex-wrap items-center gap-2">
          <a
            href="#ask-ai"
            className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full text-xs font-medium bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] hover:opacity-90 transition-opacity"
          >
            <Sparkles className="w-3.5 h-3.5" />
            Ask my AI
          </a>
          <a
            href="#projects"
            className="px-3.5 py-1.5 rounded-full text-xs font-medium border border-[var(--border)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-2)] transition-colors"
          >
            Projects
          </a>
          <a
            href={`mailto:${PORTFOLIO.person.email}`}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-mono-ui border border-[var(--border)] bg-[var(--surface)] text-[var(--prose)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)] transition-colors"
          >
            <Mail className="w-3 h-3 text-[var(--accent)]" />
            <span>{PORTFOLIO.person.email}</span>
          </a>
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("portfolio:copy-email"))}
            title="Copy email (or press C anywhere)"
            aria-label="Copy email address"
            className="inline-flex items-center justify-center w-8 h-8 rounded-full border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--foreground)] hover:border-[var(--border-strong)] transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5" />
          </button>
        </div>

        {/* Clean Dashed Socials & Links Bento Box */}
        <div className="mt-8 border border-[var(--border)] rounded-xl overflow-hidden bg-[var(--surface)]/50">
          <div className="px-4 py-2.5 border-b border-dashed border-[var(--border)] flex items-center justify-between">
            <span className="text-xs font-medium text-[var(--foreground)]">Socials &amp; Links</span>
            <span className="text-[11px] font-mono-ui text-[var(--subtle)]">
              {PORTFOLIO.socials.length} verified links
            </span>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2">
            {PORTFOLIO.socials.map((item, idx) => {
              const total = PORTFOLIO.socials.length;
              const isOddLast = total % 2 === 1 && idx === total - 1;
              const isLeft = idx % 2 === 0;
              const isLastRow = isOddLast || (! (total % 2 === 1) && idx >= total - 2);
              return (
                <a
                  key={item.label}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`group relative flex items-center justify-between gap-3 px-4 py-3 blueprint-bg hover:bg-[var(--surface-2)]/70 transition-colors border-dashed border-[var(--border)] ${
                    isOddLast ? "sm:col-span-2" : isLeft ? "sm:border-r" : ""
                  } ${isLastRow ? "border-b sm:border-b-0 last:border-b-0" : "border-b"}`}
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <span className="w-8 h-8 rounded-lg border border-[var(--border)] bg-[var(--surface)] flex items-center justify-center text-[var(--muted)] group-hover:text-[var(--foreground)] group-hover:border-[var(--border-strong)] transition-colors shrink-0">
                      <SocialIcon name={item.icon} />
                    </span>
                    <div className="min-w-0">
                      <div className="text-xs font-medium text-[var(--foreground)] truncate">
                        {item.label}
                      </div>
                      <div className="text-[11px] font-mono-ui text-[var(--muted)] truncate">
                        {item.handle}
                      </div>
                    </div>
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 text-[var(--subtle)] group-hover:text-[var(--foreground)] group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all shrink-0" />
                </a>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
