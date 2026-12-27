export interface ContributionDay {
  date: string;
  count: number;
  level: 0 | 1 | 2 | 3 | 4;
  milestone?: string;
}

export interface GithubContributionData {
  username: string;
  totalLastYear: number;
  weeks: ContributionDay[][];
  source: "live" | "fallback";
}

function buildFallbackData(username: string): GithubContributionData {
  const totalWeeks = 26;
  const weeks: ContributionDay[][] = [];
  const today = new Date();
  let total = 0;

  // Deterministic pseudo-random pattern reflecting active full-stack/AI shipping
  for (let w = totalWeeks - 1; w >= 0; w--) {
    const week: ContributionDay[] = [];
    for (let d = 0; d < 7; d++) {
      const date = new Date(today);
      date.setDate(today.getDate() - (w * 7 + (6 - d)));
      const seed = (w * 31 + d * 17 + 13) % 29;
      let count = 0;
      if (seed > 19) count = (seed % 7) + 4;
      else if (seed > 12) count = (seed % 4) + 1;
      else if (seed === 7) count = 2;

      const level = (count === 0 ? 0 : count <= 2 ? 1 : count <= 4 ? 2 : count <= 7 ? 3 : 4) as
        | 0
        | 1
        | 2
        | 3
        | 4;
      const iso = date.toISOString().slice(0, 10);
      total += count;
      week.push({
        date: iso,
        count,
        level,
        milestone:
          w === 2 && d === 3
            ? "DevGuard PR Agent"
            : w === 9 && d === 4
              ? "K8s HPA Benchmark"
              : w === 16 && d === 2
                ? "ParkandCharge"
                : undefined,
      });
    }
    weeks.push(week);
  }

  return {
    username,
    totalLastYear: total,
    weeks,
    source: "fallback",
  };
}

/**
 * Fetches public GitHub contributions with Next.js 1-hour ISR caching.
 * Falls back cleanly to deterministic activity data if offline or rate-limited.
 */
export async function getGithubContributions(username: string): Promise<GithubContributionData> {
  try {
    const res = await fetch(`https://github.com/users/${encodeURIComponent(username)}/contributions`, {
      headers: {
        "User-Agent": "usman-portfolio/1.0",
        Accept: "text/html",
      },
      next: { revalidate: 3600 },
    });

    if (!res.ok) return buildFallbackData(username);
    const html = await res.text();

    // Parse tooltip counts mapped by cell id, plus td data-date / data-level attributes
    const countById = new Map<string, number>();
    const tipRegex = /for="(contribution-day-component-\d+-\d+)"[^>]*>([^<]+)</g;
    let m: RegExpExecArray | null;
    while ((m = tipRegex.exec(html)) !== null) {
      const numMatch = m[2].match(/(\d+)\s+contribution/i);
      countById.set(m[1], numMatch ? Number(numMatch[1]) : 0);
    }

    const days: ContributionDay[] = [];
    const cellRegex =
      /id="(contribution-day-component-\d+-\d+)"[^>]*data-date="(\d{4}-\d{2}-\d{2})"[^>]*data-level="([0-4])"/g;
    while ((m = cellRegex.exec(html)) !== null) {
      const [, id, date, levelStr] = m;
      const level = Number(levelStr) as 0 | 1 | 2 | 3 | 4;
      const parsedCount = countById.get(id);
      const count = parsedCount ?? (level === 0 ? 0 : level * 2);
      days.push({ date, count, level });
    }

    if (days.length < 70) return buildFallbackData(username);

    days.sort((a, b) => a.date.localeCompare(b.date));
    const totalMatch = html.match(/([\d,]+)\s+contributions?\s+in\s+the\s+last\s+year/i);
    const totalLastYear = totalMatch
      ? Number(totalMatch[1].replace(/,/g, ""))
      : days.reduce((acc, d) => acc + d.count, 0);

    // Keep the most recent 26 weeks (6 months) so circular numbered cells stay crisp inside 680px
    const recent = days.slice(-182);
    const weeks: ContributionDay[][] = [];
    for (let i = 0; i < recent.length; i += 7) {
      weeks.push(recent.slice(i, i + 7));
    }

    return {
      username,
      totalLastYear,
      weeks,
      source: "live",
    };
  } catch {
    return buildFallbackData(username);
  }
}
