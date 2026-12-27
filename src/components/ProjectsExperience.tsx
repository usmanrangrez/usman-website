"use client";

import { useState } from "react";
import { ArrowUpRight, Award, ChevronDown, ExternalLink, Github, GraduationCap } from "lucide-react";
import { PORTFOLIO, type ProjectItem } from "@/data/portfolio";

function ProjectMiniPreview({ type }: { type: ProjectItem["previewType"] }) {
  if (type === "devguard") {
    return (
      <div className="p-3 rounded-lg bg-[#14110f] border border-[#3a332d] text-[#f4efe8] font-mono-ui text-[11px] space-y-2">
        <div className="flex items-center justify-between text-[#a39788]">
          <span>PR #142 · LangGraph</span>
          <span className="text-[#3fcf6e]">Pydantic ✓</span>
        </div>
        <div className="grid grid-cols-2 gap-1.5">
          <div className="p-1.5 rounded bg-[#211d1a] border border-[#38bdf8]/40 text-[#7dd3fc]">
            security_audit
          </div>
          <div className="p-1.5 rounded bg-[#211d1a] border border-[#c084fc]/40 text-[#d8b4fe]">
            policy_rag · p.14
          </div>
        </div>
        <div className="px-2 py-1 rounded bg-[#26211d] text-[#d9b88c] flex justify-between">
          <span>interrupt() Gate</span>
          <span>Approve / Edit</span>
        </div>
      </div>
    );
  }

  if (type === "parkandcharge") {
    return (
      <div className="p-3 rounded-lg bg-[#14110f] border border-[#3a332d] text-[#f4efe8] font-mono-ui text-[11px] space-y-2">
        <div className="flex items-center justify-between text-[#a39788]">
          <span>Eureka :8761</span>
          <span className="text-[#3fcf6e]">Opossum CB ✓</span>
        </div>
        <div className="flex items-center justify-between gap-1 text-center">
          <span className="flex-1 py-1 rounded bg-[#211d1a] border border-[#3a332d]">Config</span>
          <span className="text-[#d9b88c]">→</span>
          <span className="flex-1 py-1 rounded bg-[#211d1a] border border-[#f97352]/40 text-[#fdba74]">
            Breaker
          </span>
          <span className="text-[#d9b88c]">→</span>
          <span className="flex-1 py-1 rounded bg-[#211d1a] border border-[#3fcf6e]/40 text-[#86efac]">
            5 APIs
          </span>
        </div>
      </div>
    );
  }

  if (type === "k8s") {
    return (
      <div className="p-3 rounded-lg bg-[#14110f] border border-[#3a332d] text-[#f4efe8] font-mono-ui text-[11px] space-y-2">
        <div className="flex items-center justify-between text-[#a39788]">
          <span>NGINX + HPA Lab</span>
          <span className="text-[#3fcf6e]">2 → 10 pods</span>
        </div>
        <div className="flex items-end gap-1 h-9 pt-1">
          {[22, 34, 58, 86, 100, 92, 64, 40].map((pct, i) => (
            <span
              key={i}
              className="flex-1 rounded-t"
              style={{
                height: `${pct}%`,
                backgroundColor: pct > 75 ? "#f97352" : "#38bdf8",
              }}
            />
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className="p-3 rounded-lg bg-[#14110f] border border-[#3a332d] text-[#f4efe8] font-mono-ui text-[11px] space-y-1.5">
      <div className="flex justify-between text-[#a39788]">
        <span>Express 5 · Redis</span>
        <span className="text-[#3fcf6e]">RBAC ✓</span>
      </div>
      <div className="flex justify-between px-2 py-1 rounded bg-[#211d1a]">
        <span>PostgreSQL Ledger</span>
        <span className="text-[#86efac]">+48 units</span>
      </div>
      <div className="flex justify-between px-2 py-1 rounded bg-[#211d1a]">
        <span>PDFKit Report</span>
        <span className="text-[#d9b88c]">Ready</span>
      </div>
    </div>
  );
}

export function ProjectsExperience() {
  const [openProject, setOpenProject] = useState<string | null>("devguard");
  const [hoveredProject, setHoveredProject] = useState<string | null>(null);
  const [openExp, setOpenExp] = useState<string | null>("nst-dev");

  return (
    <div className="page-rail space-y-[var(--section-gap)] pb-14">
      {/* Projects Section */}
      <section id="projects" className="scroll-mt-20">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <div className="flex items-baseline gap-2">
            <h2 className="text-base font-semibold text-[var(--foreground)]">Projects</h2>
            <span className="text-xs font-mono-ui text-[var(--subtle)]">selected builds</span>
          </div>
          <a
            href={PORTFOLIO.person.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono-ui text-[var(--muted)] hover:text-[var(--foreground)] inline-flex items-center gap-1"
          >
            All repos <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <div className="divide-y divide-[var(--border)]/70">
          {PORTFOLIO.projects.map((project) => {
            const expanded = openProject === project.id;
            const showHoverCard = hoveredProject === project.id && !expanded;

            return (
              <div
                key={project.id}
                className="relative"
                onMouseEnter={() => setHoveredProject(project.id)}
                onMouseLeave={() => setHoveredProject((curr) => (curr === project.id ? null : curr))}
              >
                <div className="py-3.5 flex items-center justify-between gap-3">
                  <button
                    type="button"
                    onClick={() => setOpenProject(expanded ? null : project.id)}
                    aria-expanded={expanded}
                    className="min-w-0 flex-1 flex flex-wrap items-baseline gap-x-2 gap-y-0.5 text-left group cursor-pointer"
                  >
                    <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {project.name}
                    </span>
                    <span className="text-xs text-[var(--subtle)]">~</span>
                    <span className="text-xs sm:text-sm text-[var(--muted)] truncate">
                      {project.tagline}
                    </span>
                  </button>

                  {/* Separate directly clickable GitHub & Live Demo links on every row */}
                  <div className="flex items-center gap-1.5 shrink-0">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} GitHub repository`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono-ui border border-[var(--border)] bg-[var(--surface)] text-[var(--prose)] hover:border-[var(--border-strong)] hover:text-[var(--foreground)] transition-colors"
                      >
                        <Github className="w-3 h-3" />
                        <span>GitHub</span>
                      </a>
                    )}
                    {project.demoUrl && (
                      <a
                        href={project.demoUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`${project.name} live demo`}
                        className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[11px] font-mono-ui border border-[var(--accent)]/45 bg-[var(--accent-soft)] text-[var(--accent)] hover:border-[var(--accent)] transition-colors"
                      >
                        <span>Live</span>
                        <ExternalLink className="w-2.5 h-2.5" />
                      </a>
                    )}
                    {project.badgeLabel && !project.githubUrl && (
                      <span className="px-2 py-0.5 rounded-full text-[11px] font-mono-ui border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)]">
                        {project.badgeLabel}
                      </span>
                    )}
                    <button
                      type="button"
                      onClick={() => setOpenProject(expanded ? null : project.id)}
                      aria-label={expanded ? `Collapse ${project.name}` : `Expand ${project.name}`}
                      className="p-1 text-[var(--subtle)] hover:text-[var(--foreground)] cursor-pointer"
                    >
                      <ChevronDown
                        className={`w-4 h-4 transition-transform ${
                          expanded ? "rotate-180 text-[var(--foreground)]" : ""
                        }`}
                      />
                    </button>
                  </div>
                </div>

                {/* Desktop Floating Architecture Preview Card on Hover */}
                {showHoverCard && (
                  <div
                    className="hidden md:block absolute right-0 top-12 z-20 w-72 p-2.5 rounded-xl border border-[var(--border-strong)] bg-[var(--menu-bg)] pointer-events-none"
                    style={{ boxShadow: "var(--shadow-float)" }}
                  >
                    <div className="flex items-center justify-between text-[11px] font-mono-ui text-[var(--muted)] mb-2">
                      <span>{project.name} · Preview</span>
                      <span>{project.year}</span>
                    </div>
                    <ProjectMiniPreview type={project.previewType} />
                  </div>
                )}

                {/* Expanded Inline Case-Study Drawer */}
                {expanded && (
                  <div className="pb-4 pt-1 space-y-3">
                    <div className="grid grid-cols-1 sm:grid-cols-12 gap-3 items-start">
                      <div className="sm:col-span-7 space-y-2">
                        <p className="text-xs sm:text-sm text-[var(--prose)]">{project.summary}</p>
                        <ul className="space-y-1.5 text-xs text-[var(--muted)]">
                          {project.highlights.map((h) => (
                            <li key={h} className="flex gap-2">
                              <span className="text-[var(--accent)] shrink-0">›</span>
                              <span>{h}</span>
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="sm:col-span-5">
                        <ProjectMiniPreview type={project.previewType} />
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-[var(--border)]">
                      <div className="flex flex-wrap gap-1.5">
                        {project.stack.map((tech) => (
                          <span
                            key={tech}
                            className="px-2 py-0.5 rounded-full text-[11px] font-mono-ui bg-[var(--surface)] text-[var(--prose)] border border-[var(--border)]"
                          >
                            {tech}
                          </span>
                        ))}
                      </div>
                      <div className="flex items-center gap-3 text-xs font-mono-ui">
                        {project.githubUrl && (
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--prose)] hover:text-[var(--accent)]"
                          >
                            GitHub <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                        {project.demoUrl && (
                          <a
                            href={project.demoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1 text-[var(--accent)] hover:underline"
                          >
                            Live Demo <ArrowUpRight className="w-3.5 h-3.5" />
                          </a>
                        )}
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Experience Section */}
      <section id="experience" className="scroll-mt-20">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">Experience</h2>
          <span className="text-xs font-mono-ui text-[var(--subtle)]">fintech production systems</span>
        </div>

        <div className="divide-y divide-[var(--border)]/70">
          {PORTFOLIO.experience.map((exp) => {
            const expanded = openExp === exp.id;
            return (
              <div key={exp.id}>
                <button
                  type="button"
                  onClick={() => setOpenExp(expanded ? null : exp.id)}
                  aria-expanded={expanded}
                  className="w-full py-3.5 flex items-center justify-between gap-3 text-left group cursor-pointer"
                >
                  <div className="min-w-0 flex flex-wrap items-baseline gap-x-2">
                    <span className="text-sm font-medium text-[var(--foreground)] group-hover:text-[var(--accent)] transition-colors">
                      {exp.company}
                    </span>
                    <span className="text-xs text-[var(--subtle)]">~</span>
                    <span className="text-xs sm:text-sm text-[var(--muted)]">{exp.role}</span>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="text-xs font-mono-ui text-[var(--subtle)]">{exp.period}</span>
                    <ChevronDown
                      className={`w-4 h-4 text-[var(--subtle)] transition-transform ${
                        expanded ? "rotate-180 text-[var(--foreground)]" : ""
                      }`}
                    />
                  </div>
                </button>

                {expanded && (
                  <div className="pb-4 space-y-3">
                    <div className="text-xs font-mono-ui text-[var(--subtle)]">
                      {exp.context} · {exp.location}
                    </div>
                    <ul className="space-y-1.5 text-xs sm:text-sm text-[var(--prose)]">
                      {exp.bullets.map((b) => (
                        <li key={b} className="flex gap-2">
                          <span className="text-[var(--accent)] shrink-0">›</span>
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                    <div className="flex flex-wrap gap-1.5 pt-1">
                      {exp.stack.map((tech) => (
                        <span
                          key={tech}
                          className="px-2 py-0.5 rounded-full text-[11px] font-mono-ui bg-[var(--surface)] text-[var(--muted)] border border-[var(--border)]"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Engineering Highlights ("How I Build") */}
      <section id="highlights" className="scroll-mt-20 space-y-4">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">How I Build</h2>
          <span className="text-xs font-mono-ui text-[var(--subtle)]">fintech · cloud · ai</span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {PORTFOLIO.highlights.map((item) => (
            <div
              key={item.id}
              className="p-3.5 rounded-xl border border-dashed border-[var(--border)] bg-[var(--surface)]/55 blueprint-bg flex flex-col justify-between gap-3"
            >
              <div className="space-y-1.5">
                <span className="text-[10px] font-mono-ui uppercase tracking-wider text-[var(--accent)]">
                  {item.eyebrow}
                </span>
                <h3 className="text-sm font-medium text-[var(--foreground)] leading-snug">
                  {item.title}
                </h3>
                <p className="text-xs text-[var(--muted)] leading-relaxed">{item.detail}</p>
              </div>
              <div className="flex flex-wrap gap-1">
                {item.tags.map((tag) => (
                  <span
                    key={tag}
                    className="px-1.5 py-0.5 rounded text-[10px] font-mono-ui bg-[var(--background)] border border-[var(--border)] text-[var(--prose)]"
                  >
                    {tag}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Compact Education & Recognition Strip */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
          <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/45 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-mono-ui text-[var(--muted)]">
              <GraduationCap className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>EDUCATION</span>
            </div>
            {PORTFOLIO.education.map((ed) => (
              <div key={ed.school} className="space-y-0.5">
                <div className="text-xs font-medium text-[var(--foreground)]">{ed.degree}</div>
                <div className="text-[11px] text-[var(--muted)]">{ed.school}</div>
                <div className="text-[11px] font-mono-ui text-[var(--subtle)]">
                  {ed.period} · {ed.meta}
                </div>
              </div>
            ))}
          </div>

          <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/45 space-y-2.5">
            <div className="flex items-center gap-1.5 text-xs font-mono-ui text-[var(--muted)]">
              <Award className="w-3.5 h-3.5 text-[var(--accent)]" />
              <span>AWARDS &amp; RESEARCH</span>
            </div>
            {PORTFOLIO.awards.map((aw) => (
              <div key={aw.title} className="space-y-0.5">
                {"href" in aw && aw.href ? (
                  <a
                    href={aw.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-xs font-medium text-[var(--foreground)] hover:text-[var(--accent)] inline-flex items-center gap-1"
                  >
                    {aw.title} <ArrowUpRight className="w-3 h-3" />
                  </a>
                ) : (
                  <div className="text-xs font-medium text-[var(--foreground)]">{aw.title}</div>
                )}
                <div className="text-[11px] text-[var(--muted)]">{aw.meta}</div>
              </div>
            ))}
            <div className="pt-1 border-t border-dashed border-[var(--border)] text-[11px] font-mono-ui text-[var(--subtle)]">
              Languages: English (C1) · German (A2 certified, B1 in progress)
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
