"use client";

import { useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { PORTFOLIO } from "@/data/portfolio";
import type { ContributionDay, GithubContributionData } from "@/lib/github";
import { SkillLogo } from "@/components/SkillIcons";

function dotStyle(level: ContributionDay["level"], hasMilestone: boolean) {
  if (hasMilestone) {
    return {
      backgroundColor: "rgba(249, 115, 82, 0.22)",
      borderColor: "#f97352",
      color: "#f97352",
    };
  }
  switch (level) {
    case 0:
      return {
        backgroundColor: "var(--surface)",
        borderColor: "var(--border)",
        color: "transparent",
      };
    case 1:
      return {
        backgroundColor: "rgba(59, 130, 246, 0.16)",
        borderColor: "rgba(96, 165, 250, 0.35)",
        color: "#93c5fd",
      };
    case 2:
      return {
        backgroundColor: "rgba(59, 130, 246, 0.32)",
        borderColor: "rgba(96, 165, 250, 0.55)",
        color: "#dbeafe",
      };
    case 3:
      return {
        backgroundColor: "rgba(37, 99, 235, 0.58)",
        borderColor: "rgba(147, 197, 253, 0.72)",
        color: "#ffffff",
      };
    case 4:
      return {
        backgroundColor: "#2563eb",
        borderColor: "#93c5fd",
        color: "#ffffff",
      };
  }
}

export function SkillsAndGithub({ github }: { github: GithubContributionData }) {
  const [activeSkill, setActiveSkill] = useState<string | null>(null);
  const [hoveredName, setHoveredName] = useState<string | null>(null);
  const [selectedDay, setSelectedDay] = useState<ContributionDay | null>(null);

  return (
    <div className="page-rail space-y-[var(--section-gap)] pb-14">
      {/* Real SVG Logo Skills Matrix with Hover Color Reveal & Tooltips */}
      <section id="skills" className="scroll-mt-20 space-y-4">
        <div className="flex items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <h2 className="text-base font-semibold text-[var(--foreground)]">Skills</h2>
          <span className="text-xs font-mono-ui text-[var(--muted)] min-h-[18px]">
            {activeSkill ?? "Hover a logo to inspect"}
          </span>
        </div>

        <div className="grid grid-cols-4 sm:grid-cols-8 gap-2">
          {PORTFOLIO.skills.map((skill) => {
            const isHovered = hoveredName === skill.name;
            return (
              <button
                key={skill.name}
                type="button"
                title={`${skill.name} · ${skill.category}`}
                onMouseEnter={() => {
                  setHoveredName(skill.name);
                  setActiveSkill(`${skill.name} · ${skill.category}`);
                }}
                onFocus={() => {
                  setHoveredName(skill.name);
                  setActiveSkill(`${skill.name} · ${skill.category}`);
                }}
                onMouseLeave={() => {
                  setHoveredName(null);
                  setActiveSkill(null);
                }}
                onBlur={() => {
                  setHoveredName(null);
                  setActiveSkill(null);
                }}
                aria-label={`${skill.name} (${skill.category})`}
                style={{
                  color: isHovered ? skill.accent : "var(--muted)",
                  borderColor: isHovered ? skill.accent : "var(--border)",
                }}
                className="group relative h-11 rounded-lg border bg-[var(--surface)] flex items-center justify-center transition-all hover:-translate-y-0.5 cursor-default"
              >
                <SkillLogo icon={skill.icon} className="w-5 h-5" />
              </button>
            );
          })}
        </div>
      </section>

      {/* Custom Numbered Circular GitHub Contribution Matrix */}
      <section id="github" className="scroll-mt-20 space-y-3.5">
        <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 border-b border-dashed border-[var(--border)]">
          <div className="flex items-baseline gap-2">
            <h2 className="text-base font-semibold text-[var(--foreground)]">GitHub Activity</h2>
            <span className="text-xs font-mono-ui text-[var(--muted)]">
              {github.totalLastYear.toLocaleString()} in the last year
            </span>
          </div>
          <a
            href={PORTFOLIO.person.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-mono-ui text-[var(--muted)] hover:text-[var(--foreground)] inline-flex items-center gap-1"
          >
            @{github.username} <ArrowUpRight className="w-3 h-3" />
          </a>
        </div>

        <div className="p-3.5 rounded-xl border border-[var(--border)] bg-[var(--surface)]/45 space-y-3">
          <div className="overflow-x-auto pb-1">
            <div className="inline-flex gap-[5px]">
              {github.weeks.map((week, wIdx) => (
                <div key={wIdx} className="flex flex-col gap-[5px]">
                  {week.map((day) => {
                    const style = dotStyle(day.level, Boolean(day.milestone));
                    return (
                      <button
                        key={day.date}
                        type="button"
                        onMouseEnter={() => setSelectedDay(day)}
                        onFocus={() => setSelectedDay(day)}
                        aria-label={`${day.date}: ${day.count} contributions${
                          day.milestone ? ` (${day.milestone})` : ""
                        }`}
                        style={style}
                        className="w-[17px] h-[17px] rounded-full border text-[9px] font-mono-ui font-semibold flex items-center justify-center transition-transform hover:scale-125 focus-visible:scale-125 cursor-pointer"
                      >
                        {day.milestone ? "✳" : day.count > 0 ? Math.min(day.count, 9) : ""}
                      </button>
                    );
                  })}
                </div>
              ))}
            </div>
          </div>

          <div className="flex flex-wrap items-center justify-between gap-2 pt-2 border-t border-dashed border-[var(--border)] text-[11px] font-mono-ui text-[var(--muted)]">
            <span className="truncate">
              {selectedDay
                ? `${selectedDay.date} · ${selectedDay.count} contribution${
                    selectedDay.count === 1 ? "" : "s"
                  }${selectedDay.milestone ? ` · ✳ ${selectedDay.milestone}` : ""}`
                : `Last 26 weeks · ${
                    github.source === "live" ? "synced from GitHub" : "cached activity snapshot"
                  }`}
            </span>
            <div className="flex items-center gap-1.5 shrink-0">
              <span>Less</span>
              {([0, 1, 2, 3, 4] as const).map((lvl) => (
                <span
                  key={lvl}
                  style={dotStyle(lvl, false)}
                  className="w-3 h-3 rounded-full border inline-block"
                />
              ))}
              <span>More</span>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
