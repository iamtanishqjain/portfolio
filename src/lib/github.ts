import { cacheLife } from "next/cache";
import { profile } from "./data";

const USER = profile.github;

function headers(): HeadersInit {
  const h: Record<string, string> = {
    Accept: "application/vnd.github+json",
    "User-Agent": "portfolio-site",
  };
  if (process.env.GITHUB_TOKEN) h.Authorization = `Bearer ${process.env.GITHUB_TOKEN}`;
  return h;
}

async function getJSON<T>(url: string): Promise<T | null> {
  try {
    const res = await fetch(url, { headers: headers() });
    if (!res.ok) return null;
    return (await res.json()) as T;
  } catch {
    return null;
  }
}

export type RepoCount = { repo: string; org: string; count: number };
export type Owner = { avatar: string; isOrg: boolean };
export type PRStats = {
  total: number;
  orgs: number;
  repos: RepoCount[];
  byOrg: Record<string, number>;
  owners: Record<string, Owner>;
};

export async function getMergedPRs(): Promise<PRStats | null> {
  "use cache";
  cacheLife("hours");

  type Search = { total_count: number; items: { repository_url: string }[] };
  const items: Search["items"] = [];
  let total = 0;
  for (let page = 1; page <= 5; page++) {
    const data = await getJSON<Search>(
      `https://api.github.com/search/issues?q=author:${USER}+is:pr+is:merged&per_page=100&page=${page}`,
    );
    if (!data) {
      if (page === 1) return null;
      break;
    }
    total = data.total_count;
    items.push(...data.items);
    if (items.length >= total || data.items.length < 100) break;
  }
  const stats = summarise(items, total);

  const names = Object.keys(stats.byOrg);
  const looked = await Promise.all(
    names.map((n) => getJSON<{ type: string; avatar_url: string }>(`https://api.github.com/users/${n}`)),
  );
  names.forEach((n, i) => {
    const u = looked[i];
    stats.owners[n] = {
      avatar: u?.avatar_url ?? `https://github.com/${n}.png`,
      isOrg: u ? u.type === "Organization" : true,
    };
  });
  stats.orgs = names.filter((n) => stats.owners[n].isOrg).length;
  return stats;
}

function summarise(items: { repository_url: string }[], total: number): PRStats {
  const counts = new Map<string, number>();
  for (const it of items) {
    const full = it.repository_url.replace("https://api.github.com/repos/", "");
    counts.set(full, (counts.get(full) ?? 0) + 1);
  }
  const repos = [...counts]
    .map(([full, count]) => {
      const [org, repo] = full.split("/");
      return { org, repo, count };
    })
    .filter((r) => r.org.toLowerCase() !== USER.toLowerCase())
    .sort((a, b) => b.count - a.count);
  const byOrg: Record<string, number> = {};
  for (const r of repos) byOrg[r.org] = (byOrg[r.org] ?? 0) + r.count;
  return { total, orgs: Object.keys(byOrg).length, repos, byOrg, owners: {} };
}

export type Day = { date: string; level: number; count: number };
export type Contributions = { total: number; weeks: Day[][] };

export async function getContributions(): Promise<Contributions | null> {
  "use cache";
  cacheLife("hours");

  try {
    const res = await fetch(`https://github.com/users/${USER}/contributions`, {
      headers: { "User-Agent": "portfolio-site" },
    });
    if (!res.ok) return null;
    const html = await res.text();

    const counts = new Map<string, number>();
    for (const m of html.matchAll(/for="(contribution-day-component-[\d-]+)"[^>]*>([^<]*)</g)) {
      const n = /^(\d+) contribution/.exec(m[2].trim());
      counts.set(m[1], n ? Number(n[1]) : 0);
    }

    const days: Day[] = [];
    for (const m of html.matchAll(/<td[^>]*ContributionCalendar-day[^>]*>/g)) {
      const tag = m[0];
      const date = /data-date="([^"]+)"/.exec(tag)?.[1];
      const id = /id="([^"]+)"/.exec(tag)?.[1];
      const level = Number(/data-level="(\d)"/.exec(tag)?.[1] ?? 0);
      if (date) days.push({ date, level, count: (id && counts.get(id)) || 0 });
    }
    if (!days.length) return null;

    days.sort((a, b) => a.date.localeCompare(b.date));
    const weeks: Day[][] = [];
    for (const d of days) {
      const dow = new Date(d.date + "T00:00:00Z").getUTCDay();
      if (!weeks.length || dow === 0) weeks.push([]);
      weeks[weeks.length - 1][dow] = d;
    }
    return { total: days.reduce((s, d) => s + d.count, 0), weeks };
  } catch {
    return null;
  }
}

export type RepoInfo = { stars: number; language: string | null; pushed: string; url: string };

export async function getRepos(): Promise<Record<string, RepoInfo>> {
  "use cache";
  cacheLife("hours");

  type Repo = { name: string; stargazers_count: number; language: string | null; pushed_at: string; html_url: string };
  const list = await getJSON<Repo[]>(`https://api.github.com/users/${USER}/repos?per_page=100`);
  const out: Record<string, RepoInfo> = {};
  for (const r of list ?? []) {
    out[r.name.toLowerCase()] = { stars: r.stargazers_count, language: r.language, pushed: r.pushed_at, url: r.html_url };
  }
  return out;
}
