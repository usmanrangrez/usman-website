"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  ArrowUp,
  Check,
  Command,
  Copy,
  ExternalLink,
  Moon,
  Search,
  Sparkles,
  Sun,
  X,
} from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";

const SECTIONS = [
  { id: "top", label: "Top" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "highlights", label: "How I Build" },
  { id: "skills", label: "Skills" },
  { id: "github", label: "Activity" },
  { id: "ask-ai", label: "Ask AI" },
  { id: "contact", label: "Contact" },
] as const;

const NAV_LINKS = [
  { id: "top", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "ask-ai", label: "Ask AI" },
] as const;

export function PortfolioShell({ children }: { children: React.ReactNode }) {
  const [dark, setDark] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("top");
  const [hoveredTick, setHoveredTick] = useState<number | null>(null);
  const [cmdOpen, setCmdOpen] = useState(false);
  const [cmdQuery, setCmdQuery] = useState("");
  const [cmdIndex, setCmdIndex] = useState(0);
  const [toast, setToast] = useState<string | null>(null);
  const [showTopBtn, setShowTopBtn] = useState(false);

  const searchInputRef = useRef<HTMLInputElement>(null);
  const toastTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  const notify = useCallback((msg: string) => {
    setToast(msg);
    if (toastTimer.current) clearTimeout(toastTimer.current);
    toastTimer.current = setTimeout(() => setToast(null), 2200);
  }, []);

  const copyEmail = useCallback(async () => {
    try {
      await navigator.clipboard.writeText(PORTFOLIO.person.email);
      notify(`Copied ${PORTFOLIO.person.email}`);
    } catch {
      notify(PORTFOLIO.person.email);
    }
  }, [notify]);

  const toggleTheme = useCallback(
    (e?: React.MouseEvent<HTMLButtonElement>) => {
      const nextDark = !document.documentElement.classList.contains("dark");
      const apply = () => {
        document.documentElement.classList.toggle("dark", nextDark);
        setDark(nextDark);
        try {
          localStorage.setItem("usman-theme-v2", nextDark ? "dark" : "light");
        } catch {
          // ignore storage restrictions
        }
      };

      const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      const docWithTransition = document as Document & {
        startViewTransition?: (cb: () => void) => unknown;
      };

      if (e && !prefersReduced && typeof docWithTransition.startViewTransition === "function") {
        const rect = e.currentTarget.getBoundingClientRect();
        document.documentElement.style.setProperty("--reveal-x", `${rect.left + rect.width / 2}px`);
        document.documentElement.style.setProperty("--reveal-y", `${rect.top + rect.height / 2}px`);
        docWithTransition.startViewTransition(apply);
      } else {
        apply();
      }
    },
    []
  );

  const jumpTo = useCallback((id: string) => {
    setCmdOpen(false);
    if (id === "top") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
  }, []);

  const triggerAiPrompt = useCallback((question: string) => {
    setCmdOpen(false);
    document.getElementById("ask-ai")?.scrollIntoView({ behavior: "smooth", block: "center" });
    window.dispatchEvent(new CustomEvent("portfolio:ask-ai", { detail: { question } }));
  }, []);

  // Sync theme state on mount
  useEffect(() => {
    setDark(document.documentElement.classList.contains("dark"));
  }, []);

  // Listen for copy-email events triggered from child components
  useEffect(() => {
    const onCopyEvt = () => void copyEmail();
    const onToastEvt = (ev: Event) => {
      const msg = (ev as CustomEvent<{ message?: string }>).detail?.message;
      if (msg) notify(msg);
    };
    window.addEventListener("portfolio:copy-email", onCopyEvt);
    window.addEventListener("portfolio:toast", onToastEvt);
    return () => {
      window.removeEventListener("portfolio:copy-email", onCopyEvt);
      window.removeEventListener("portfolio:toast", onToastEvt);
    };
  }, [copyEmail, notify]);

  // Track active section and back-to-top button visibility
  useEffect(() => {
    const onScroll = () => {
      setShowTopBtn(window.scrollY > 360);
      const marker = window.scrollY + 180;
      let current = "top";
      for (const s of SECTIONS) {
        if (s.id === "top") continue;
        const el = document.getElementById(s.id);
        if (el && el.offsetTop <= marker) current = s.id;
      }
      setActiveSection(current);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Global keyboard shortcuts: Cmd/Ctrl+K, C to copy email, Esc to close palette
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement | null;
      const inInput =
        target?.tagName === "INPUT" ||
        target?.tagName === "TEXTAREA" ||
        target?.isContentEditable;

      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setCmdOpen((open) => !open);
        return;
      }

      if (e.key === "Escape" && cmdOpen) {
        e.preventDefault();
        setCmdOpen(false);
        return;
      }

      if (!inInput && !cmdOpen && !e.metaKey && !e.ctrlKey && !e.altKey && e.key.toLowerCase() === "c") {
        e.preventDefault();
        void copyEmail();
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [cmdOpen, copyEmail]);

  useEffect(() => {
    if (cmdOpen) {
      setCmdQuery("");
      setCmdIndex(0);
      requestAnimationFrame(() => searchInputRef.current?.focus());
    }
  }, [cmdOpen]);

  const commands = useMemo(() => {
    const all = [
      ...SECTIONS.map((s) => ({
        group: "Sections",
        label: `Jump to ${s.label}`,
        hint: `#${s.id}`,
        run: () => jumpTo(s.id),
      })),
      ...PORTFOLIO.aiPresets.map((q) => ({
        group: "Ask AI",
        label: q,
        hint: "AI",
        run: () => triggerAiPrompt(q),
      })),
      {
        group: "Actions",
        label: "Copy email address",
        hint: "C",
        run: () => {
          setCmdOpen(false);
          void copyEmail();
        },
      },
      {
        group: "Actions",
        label: dark ? "Switch to Light Theme" : "Switch to Dark Theme",
        hint: "Theme",
        run: () => {
          setCmdOpen(false);
          toggleTheme();
        },
      },
      {
        group: "Links",
        label: "Open GitHub (@usmanrangrez)",
        hint: "↗",
        run: () => {
          setCmdOpen(false);
          window.open(PORTFOLIO.person.githubUrl, "_blank", "noopener,noreferrer");
        },
      },
      {
        group: "Links",
        label: "Open LinkedIn",
        hint: "↗",
        run: () => {
          setCmdOpen(false);
          window.open(PORTFOLIO.person.linkedinUrl, "_blank", "noopener,noreferrer");
        },
      },
    ];

    const q = cmdQuery.trim().toLowerCase();
    if (!q) return all;
    return all.filter(
      (item) => item.label.toLowerCase().includes(q) || item.group.toLowerCase().includes(q)
    );
  }, [cmdQuery, copyEmail, dark, jumpTo, toggleTheme, triggerAiPrompt]);

  const activeIndex = SECTIONS.findIndex((s) => s.id === activeSection);

  return (
    <>
      {/* Split Floating Glass Pill Navbar */}
      <header className="fixed top-3.5 left-1/2 -translate-x-1/2 z-40 w-[calc(100%-24px)] max-w-[660px] flex items-center justify-between gap-2 pointer-events-none">
        <nav
          aria-label="Primary navigation"
          className="pointer-events-auto flex items-center gap-1 h-9 px-1.5 rounded-full border border-[var(--border)] backdrop-blur-md"
          style={{ backgroundColor: "var(--nav-bg)", boxShadow: "var(--shadow-raised)" }}
        >
          <button
            type="button"
            onClick={() => jumpTo("top")}
            aria-label="Scroll to top"
            className="w-6 h-6 rounded-full flex items-center justify-center font-mono-ui text-xs font-bold bg-[var(--btn-solid-bg)] text-[var(--btn-solid-text)] cursor-pointer transition-transform hover:scale-105"
          >
            {PORTFOLIO.person.monogram}
          </button>
          {NAV_LINKS.map((item) => {
            const isActive =
              activeSection === item.id || (item.id === "top" && activeSection === "top");
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => jumpTo(item.id)}
                className={`px-2.5 py-1 rounded-full text-xs transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[var(--surface-2)] text-[var(--foreground)] font-medium"
                    : "text-[var(--muted)] hover:text-[var(--foreground)]"
                }`}
              >
                {item.label}
              </button>
            );
          })}
        </nav>

        <div
          className="pointer-events-auto flex items-center gap-1 h-9 px-1.5 rounded-full border border-[var(--border)] backdrop-blur-md"
          style={{ backgroundColor: "var(--nav-bg)", boxShadow: "var(--shadow-raised)" }}
        >
          <button
            type="button"
            onClick={() => setCmdOpen(true)}
            aria-label="Open command palette (Cmd+K)"
            className="flex items-center gap-1 px-2 h-7 rounded-full text-xs font-mono-ui text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          >
            <Command className="w-3 h-3" />
            <span>K</span>
          </button>
          <button
            type="button"
            onClick={() => jumpTo("ask-ai")}
            aria-label="Ask AI about Usman"
            title="Ask AI about Usman"
            className="flex items-center justify-center w-7 h-7 rounded-full text-[var(--accent)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          >
            <Sparkles className="w-3.5 h-3.5" />
          </button>
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={dark ? "Switch to light theme" : "Switch to dark theme"}
            className="flex items-center justify-center w-7 h-7 rounded-full text-[var(--muted)] hover:text-[var(--foreground)] hover:bg-[var(--surface)] transition-colors cursor-pointer"
          >
            {dark ? <Sun className="w-3.5 h-3.5" /> : <Moon className="w-3.5 h-3.5" />}
          </button>
        </div>
      </header>

      {/* Left-Edge Proximity-Scaled Section Tick Rail (Desktop) */}
      <aside
        aria-label="Section progress rail"
        className="hidden xl:flex fixed left-0 top-1/2 -translate-y-1/2 z-30 flex-col gap-3 py-3 pl-0 pr-4 border-l border-dashed border-[var(--border)]"
        onMouseLeave={() => setHoveredTick(null)}
      >
        {SECTIONS.map((s, idx) => {
          const focusIdx = hoveredTick ?? activeIndex;
          const dist = Math.abs(idx - focusIdx);
          const scale = dist === 0 ? 2 : dist === 1 ? 1.5 : dist === 2 ? 1.25 : 1;
          const isActive = idx === activeIndex;
          return (
            <button
              key={s.id}
              type="button"
              onMouseEnter={() => setHoveredTick(idx)}
              onClick={() => jumpTo(s.id)}
              aria-label={`Scroll to ${s.label}`}
              className="group relative flex items-center h-3 cursor-pointer"
            >
              <span
                className="block h-[1.5px] w-3.5 origin-left transition-all duration-200"
                style={{
                  transform: `scaleX(${scale})`,
                  backgroundColor: isActive ? "var(--accent)" : "var(--subtle)",
                  boxShadow: isActive ? "0 0 8px var(--accent)" : "none",
                }}
              />
              <span className="ml-6 text-[11px] font-mono-ui text-[var(--muted)] opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap pointer-events-none">
                {s.label}
              </span>
            </button>
          );
        })}
      </aside>

      {/* Main Content */}
      {children}

      {/* Bottom 8px Checkerboard Pixel-Dissolve Edge */}
      <div className="pixel-dissolve" aria-hidden="true" />

      {/* Back to Top Button */}
      {showTopBtn && (
        <button
          type="button"
          onClick={() => jumpTo("top")}
          aria-label="Back to top"
          className="fixed bottom-5 right-5 z-40 w-9 h-9 rounded-full border border-[var(--border-strong)] bg-[var(--surface)] text-[var(--foreground)] flex items-center justify-center hover:bg-[var(--surface-2)] transition-colors cursor-pointer"
          style={{ boxShadow: "var(--shadow-raised)" }}
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {/* Subtle Floating Toast */}
      {toast && (
        <div
          role="status"
          aria-live="polite"
          className="fixed bottom-12 left-1/2 -translate-x-1/2 z-50 flex items-center gap-2 px-3.5 py-2 rounded-full border border-[var(--border-strong)] bg-[var(--menu-bg)] text-xs font-mono-ui text-[var(--foreground)]"
          style={{ boxShadow: "var(--shadow-float)" }}
        >
          <Check className="w-3.5 h-3.5 text-[var(--live)]" />
          <span>{toast}</span>
        </div>
      )}

      {/* Cmd+K Command Palette */}
      {cmdOpen && (
        <div
          className="fixed inset-0 z-50 bg-black/60 backdrop-blur-xs flex items-start justify-center pt-[14vh] px-4"
          role="dialog"
          aria-modal="true"
          aria-label="Command palette"
          onClick={() => setCmdOpen(false)}
        >
          <div
            className="w-full max-w-lg rounded-2xl border border-[var(--border-strong)] overflow-hidden"
            style={{ backgroundColor: "var(--menu-bg)", boxShadow: "var(--shadow-float)" }}
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center gap-2.5 px-4 py-3 border-b border-[var(--border)]">
              <Search className="w-4 h-4 text-[var(--muted)] shrink-0" />
              <input
                ref={searchInputRef}
                type="text"
                value={cmdQuery}
                onChange={(e) => {
                  setCmdQuery(e.target.value);
                  setCmdIndex(0);
                }}
                onKeyDown={(e) => {
                  if (e.key === "ArrowDown") {
                    e.preventDefault();
                    setCmdIndex((i) => (commands.length ? (i + 1) % commands.length : 0));
                  } else if (e.key === "ArrowUp") {
                    e.preventDefault();
                    setCmdIndex((i) =>
                      commands.length ? (i - 1 + commands.length) % commands.length : 0
                    );
                  } else if (e.key === "Enter" && commands[cmdIndex]) {
                    e.preventDefault();
                    commands[cmdIndex].run();
                  }
                }}
                placeholder="Jump to section, ask AI, or run action..."
                className="flex-1 bg-transparent text-sm text-[var(--foreground)] placeholder:text-[var(--subtle)] outline-none"
              />
              <button
                type="button"
                onClick={() => setCmdOpen(false)}
                aria-label="Close command palette"
                className="p-1 rounded-md text-[var(--muted)] hover:text-[var(--foreground)] cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <div className="max-h-80 overflow-y-auto p-2 space-y-0.5">
              {commands.length === 0 ? (
                <div className="px-3 py-6 text-center text-xs text-[var(--muted)]">
                  No matching command. Try asking the AI directly!
                </div>
              ) : (
                commands.map((cmd, idx) => {
                  const selected = idx === cmdIndex;
                  return (
                    <button
                      key={`${cmd.group}-${cmd.label}`}
                      type="button"
                      onMouseEnter={() => setCmdIndex(idx)}
                      onClick={cmd.run}
                      className={`w-full flex items-center justify-between gap-3 px-3 py-2 rounded-lg text-left text-xs transition-colors cursor-pointer ${
                        selected
                          ? "bg-[var(--surface-2)] text-[var(--foreground)]"
                          : "text-[var(--prose)] hover:bg-[var(--surface)]"
                      }`}
                    >
                      <span className="flex items-center gap-2 min-w-0">
                        <span className="font-mono-ui text-[10px] uppercase tracking-wider px-1.5 py-0.5 rounded bg-[var(--surface)] text-[var(--muted)] shrink-0">
                          {cmd.group}
                        </span>
                        <span className="truncate">{cmd.label}</span>
                      </span>
                      <span className="font-mono-ui text-[11px] text-[var(--subtle)] shrink-0">
                        {cmd.hint === "↗" ? (
                          <ExternalLink className="w-3 h-3" />
                        ) : cmd.hint === "C" ? (
                          <Copy className="w-3 h-3" />
                        ) : (
                          cmd.hint
                        )}
                      </span>
                    </button>
                  );
                })
              )}
            </div>

            <div className="flex items-center justify-between px-4 py-2 border-t border-[var(--border)] text-[11px] font-mono-ui text-[var(--subtle)]">
              <span>↑↓ navigate · ↵ select</span>
              <span>press C anywhere to copy email</span>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
