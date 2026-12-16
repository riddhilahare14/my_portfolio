import { profile } from "@content/profile/profile";

// Optional live GitHub data. Everything here fails soft: on any error we return null/[]
// and the page shows a clean fallback with a link to your profile.
export interface Repo {
  name: string;
  url: string;
  description: string | null;
  language: string | null;
  stars: number;
}
export interface Contributions {
  total: number;
  weeks: { date: string; level: number }[][];
}

export async function getRepos(): Promise<Repo[]> {
  if (!profile.github.showActivity) return [];
  try {
    const headers: Record<string, string> = { Accept: "application/vnd.github+json" };
    if (process.env.GITHUB_TOKEN) headers.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
    const res = await fetch(
      `https://api.github.com/users/${profile.github.username}/repos?sort=pushed&per_page=30`,
      { headers, next: { revalidate: 3600 }, signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return [];
    const data = (await res.json()) as Array<{
      name: string; html_url: string; description: string | null;
      language: string | null; stargazers_count: number; fork: boolean;
    }>;
    const mapped = data
      .filter((r) => !r.fork)
      .map((r) => ({
        name: r.name, url: r.html_url, description: r.description,
        language: r.language, stars: r.stargazers_count,
      }));
    const wanted = profile.github.featuredRepos;
    const list = wanted.length ? mapped.filter((r) => wanted.includes(r.name)) : mapped;
    return list.slice(0, 4);
  } catch {
    return [];
  }
}

export async function getContributions(): Promise<Contributions | null> {
  if (!profile.github.showActivity) return null;
  try {
    // Community API that exposes the public contribution calendar (no token needed).
    const res = await fetch(
      `https://github-contributions-api.jogruber.de/v4/${profile.github.username}?y=last`,
      { next: { revalidate: 21600 }, signal: AbortSignal.timeout(6000) }
    );
    if (!res.ok) return null;
    const data = (await res.json()) as {
      total: Record<string, number>;
      contributions: { date: string; level: number }[];
    };
    const days = data.contributions;
    if (!days?.length) return null;
    const weeks: { date: string; level: number }[][] = [];
    // Pad the first week so columns start on Sunday.
    const pad = new Date(days[0].date + "T00:00:00Z").getUTCDay();
    let week: { date: string; level: number }[] = Array.from({ length: pad }, () => ({ date: "", level: -1 }));
    for (const d of days) {
      week.push(d);
      if (week.length === 7) { weeks.push(week); week = []; }
    }
    if (week.length) weeks.push(week);
    const total = Object.values(data.total ?? {}).reduce((a, b) => a + b, 0);
    return { total, weeks };
  } catch {
    return null;
  }
}
