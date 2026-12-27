"use client";

import { ArrowUpRight, Copy, Mail } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

export function ContactFooter() {
  return (
    <footer id="contact" className="page-rail pt-2 pb-16 scroll-mt-20">
      {/* Contact Section */}
      <div className="pb-10 space-y-4">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">Get in touch</h2>
          <span className="text-xs font-mono-ui text-[var(--live)]">● Werkstudent open</span>
        </div>

        <p className="text-sm text-[var(--prose)] max-w-xl">
          Looking for a <span className="text-[var(--foreground)] font-medium">Werkstudent</span> or
          full-stack / AI engineering role in Germany. Happy to talk distributed backends, database
          migrations, or applied agentic AI.
        </p>

        <div className="flex flex-wrap items-center gap-2">
          <button
            type="button"
            onClick={() => window.dispatchEvent(new CustomEvent("portfolio:copy-email"))}
            className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full text-xs font-mono-ui border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--foreground)] hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
          >
            <Copy className="w-3.5 h-3.5 text-[var(--accent)]" />
            <span>{PORTFOLIO.person.email}</span>
          </button>
          <a
            href={`mailto:${PORTFOLIO.person.email}`}
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full text-xs font-medium bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] hover:opacity-90 transition-opacity"
          >
            <Mail className="w-3.5 h-3.5" />
            Email me
          </a>
        </div>

        <div className="flex flex-wrap items-center gap-4 pt-1 text-xs font-mono-ui text-[var(--muted)]">
          <a
            href={PORTFOLIO.person.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--foreground)] inline-flex items-center gap-0.5"
          >
            GitHub <ArrowUpRight className="w-3 h-3" />
          </a>
          <a
            href={PORTFOLIO.person.linkedinUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--foreground)] inline-flex items-center gap-0.5"
          >
            LinkedIn <ArrowUpRight className="w-3 h-3" />
          </a>
          <span>{PORTFOLIO.person.location}</span>
        </div>
      </div>

      {/* Editorial Footer + Dithered Earth Horizon */}
      <div className="pt-8 border-t border-dashed border-[var(--border)] space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-6">
          <div className="space-y-1">
            <div className="font-hand text-3xl font-bold text-[var(--foreground)]">
              {PORTFOLIO.person.firstName}
            </div>
            <p className="text-xs text-[var(--muted)] max-w-xs">
              Full-stack systems, fintech reliability &amp; grounded AI engineering.
            </p>
          </div>
          <div className="flex gap-10 text-xs">
            <div className="space-y-1.5">
              <div className="font-mono-ui text-[11px] uppercase text-[var(--subtle)]">Navigate</div>
              <div className="flex flex-col gap-1 text-[var(--muted)]">
                <a href="#projects" className="hover:text-[var(--foreground)]">Projects</a>
                <a href="#experience" className="hover:text-[var(--foreground)]">Experience</a>
                <a href="#github" className="hover:text-[var(--foreground)]">GitHub</a>
                <a href="#ask-ai" className="hover:text-[var(--foreground)]">Ask AI</a>
              </div>
            </div>
            <div className="space-y-1.5">
              <div className="font-mono-ui text-[11px] uppercase text-[var(--subtle)]">Elsewhere</div>
              <div className="flex flex-col gap-1 text-[var(--muted)]">
                <a href={PORTFOLIO.person.githubUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--foreground)]">GitHub</a>
                <a href={PORTFOLIO.person.linkedinUrl} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--foreground)]">LinkedIn</a>
                <a href={`mailto:${PORTFOLIO.person.email}`} className="hover:text-[var(--foreground)]">Email</a>
              </div>
            </div>
          </div>
        </div>

        {/* Serif Closing Quote */}
        <div className="text-center pt-2 space-y-1">
          <p className="font-serif-editorial italic text-xl sm:text-2xl text-[var(--prose)]">
            &ldquo;{PORTFOLIO.quote.text}&rdquo;
          </p>
          <p className="text-[11px] font-mono-ui text-[var(--subtle)]">
            {PORTFOLIO.quote.attribution}
          </p>
        </div>

        {/* Dithered Halftone Earth Horizon with Orbiting Pixel Satellite */}
        <div className="relative h-28 rounded-xl overflow-hidden border border-[var(--border)] bg-[var(--surface)]/40 flex items-end justify-center">
          <div className="satellite-orbit absolute top-6 z-10 pointer-events-none" aria-hidden="true">
            <svg width="26" height="14" viewBox="0 0 26 14" fill="none">
              <rect x="0" y="4" width="7" height="6" fill="#38bdf8" />
              <rect x="9" y="2" width="8" height="10" rx="1" fill="#d9b88c" />
              <rect x="19" y="4" width="7" height="6" fill="#38bdf8" />
            </svg>
          </div>
          <svg
            viewBox="0 0 640 120"
            className="w-full h-full"
            preserveAspectRatio="xMidYMax slice"
            aria-hidden="true"
          >
            <defs>
              <pattern id="earth-dither" width="6" height="6" patternUnits="userSpaceOnUse">
                <rect width="3" height="3" fill="rgba(169, 220, 249, 0.32)" />
                <rect x="3" y="3" width="2" height="2" fill="rgba(246, 251, 255, 0.18)" />
              </pattern>
              <radialGradient id="earth-glow" cx="50%" cy="100%" r="70%">
                <stop offset="0%" stopColor="#a9dcf9" stopOpacity="0.6" />
                <stop offset="45%" stopColor="#2370be" stopOpacity="0.45" />
                <stop offset="85%" stopColor="#133667" stopOpacity="0.18" />
                <stop offset="100%" stopColor="transparent" />
              </radialGradient>
            </defs>
            <ellipse cx="320" cy="185" rx="340" ry="135" fill="url(#earth-glow)" />
            <ellipse cx="320" cy="195" rx="320" ry="125" fill="url(#earth-dither)" />
            <ellipse
              cx="320"
              cy="195"
              rx="320"
              ry="125"
              fill="none"
              stroke="rgba(169, 220, 249, 0.45)"
              strokeWidth="1.5"
              strokeDasharray="4 4"
            />
          </svg>
          <span className="absolute bottom-3 px-3 py-1 rounded-full border border-[var(--border-strong)] bg-[var(--menu-bg)] text-[11px] font-mono-ui text-[var(--prose)]">
            Dortmund, DE · Built with Next.js &amp; Gemini
          </span>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-2 text-[11px] font-mono-ui text-[var(--subtle)] pb-4">
          <span>© 2026 {PORTFOLIO.person.shortName}</span>
          <span>Press ⌘K for commands · C for email</span>
        </div>
      </div>
    </footer>
  );
}
