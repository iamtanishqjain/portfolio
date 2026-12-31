import Image from "next/image";
import {
  achievements,
  education,
  experience,
  highlights,
  profile,
  projects,
  sections,
  skills,
  type Experience as Exp,
} from "@/lib/data";
import type { Contributions, PRStats, RepoInfo } from "@/lib/github";
import { Clock } from "./Clock";
import { CommandPalette } from "./CommandPalette";
import {
  ArrowIcon,
  ChevronIcon,
  DownloadIcon,
  FileIcon,
  GithubIcon,
  LinkedinIcon,
  MailIcon,
  PinIcon,
  StarIcon,
  TechIcon,
} from "./Icons";
import { RadialGlowLink } from "./fx";
import { ThemeToggle } from "./ThemeToggle";
import { Badge, Chip, Rich, Section, Stat } from "./ui";

export type Counts = { total: string; orgs: string; volcano: string; os: string; osOrgs: string };

// Round down to a friendly "N+" so the copy stays true as the live numbers grow.
const approx = (n: number) => (n >= 10 ? `${Math.floor(n / 10) * 10}+` : n >= 5 ? "5+" : String(n));

export function counts(stats: PRStats | null): Counts {
  if (!stats) return { total: "70+", orgs: "5+", volcano: "20+", os: "50+", osOrgs: "5+" };
  const volcano = stats.byOrg["volcano-sh"] ?? 0;
  const os = stats.repos.filter((r) => r.org !== "volcano-sh").reduce((s, r) => s + r.count, 0);
  const osOrgs = Object.entries(stats.owners).filter(([n, o]) => o.isOrg && n !== "volcano-sh").length;
  return {
    total: approx(stats.total),
    orgs: approx(stats.orgs),
    volcano: approx(volcano),
    os: approx(os),
    osOrgs: approx(osOrgs),
  };
}

const fill = (s: string, c: Counts) =>
  s.replace("{volcano}", c.volcano).replace("{osOrgs}", c.osOrgs).replace("{os}", c.os);

const AVATAR = "https://avatars.githubusercontent.com/u/71930864?v=4&s=200";
const ghPRs = `https://github.com/pulls?q=is%3Apr+author%3A${profile.github}+is%3Amerged`;

export function Hero({ c }: { c: Counts }) {
  const social =
    "inline-flex items-center gap-1.5 rounded-md border border-line bg-chip px-2.5 py-1.5 text-[13px] text-muted transition-colors hover:border-line-strong hover:text-fg";
  return (
    <header>
      <div data-symbiote-ignore className="relative h-44 overflow-hidden bg-black sm:h-52">
        <video
          src="/banner.mp4"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          aria-hidden
          className="absolute inset-0 size-full object-cover object-[50%_60%]"
        />
        <div className="absolute inset-x-0 bottom-0 h-16 bg-gradient-to-t from-black/50 to-transparent" />
        <div className="absolute right-3.5 bottom-2">
          <Clock timeZone={profile.timezone} />
        </div>
      </div>

      <div className="px-5 pt-5 pb-8 sm:px-6">
        <div className="flex items-start justify-between gap-4">
          <div className="flex items-center gap-4">
            <div className="rounded-xl border border-line-strong p-1">
              <Image
                src={AVATAR}
                alt={profile.name}
                width={84}
                height={84}
                priority
                className="size-[76px] rounded-lg object-cover grayscale sm:size-[84px]"
              />
            </div>
            <div>
              <h1 className="text-[26px] leading-tight font-bold tracking-tight">{profile.name}</h1>
              <p className="mt-1 flex items-center gap-1 text-sm text-muted">
                <PinIcon className="size-3.5" />
                {profile.location}
              </p>
            </div>
          </div>
          <div className="flex items-center gap-1.5">
            <CommandPalette
              sections={sections}
              email={profile.email}
              github={profile.github}
              linkedin={profile.linkedin}
              resume={profile.resume}
            />
            <ThemeToggle />
          </div>
        </div>

        <p className="mt-6 text-[15px] leading-7">
          AI/ML engineer and open-source contributor. I work on Kubernetes schedulers, LLM inference and computer
          vision.
        </p>
        <ul className="mt-3 space-y-1.5 pl-4 text-[15px] leading-7 text-muted marker:text-subtle [&>li]:list-disc [&>li]:pl-1">
          <li>
            <Rich text={`Member of **CNCF Volcano**, with **${c.volcano} merged PRs** in Go across Volcano and its LLM inference gateway, Kthena.`} />
          </li>
          <li>
            <Rich text="Built cross-camera person re-ID at TangibleX with **96.8% accuracy**, then made the pipeline **3.5x faster**." />
          </li>
          <li>
            <Rich text={`**${c.total} merged PRs** across **${c.orgs} open-source orgs**.`} />
          </li>
        </ul>

        <div className="mt-6 flex flex-wrap gap-2.5">
          <RadialGlowLink href={`mailto:${profile.email}`}>
            <MailIcon className="size-4" />
            Send an email
          </RadialGlowLink>
          <RadialGlowLink href={profile.resume} external>
            <DownloadIcon className="size-4" />
            Download résumé
          </RadialGlowLink>
        </div>

        <p className="mt-7 text-sm text-muted">
          Here are my <span className="font-semibold text-fg">socials</span>
        </p>
        <div className="mt-3 flex flex-wrap gap-2">
          <a className={social} href={`https://github.com/${profile.github}`} target="_blank" rel="noopener">
            <GithubIcon className="size-3.5" /> GitHub
          </a>
          <a className={social} href={profile.linkedin} target="_blank" rel="noopener">
            <LinkedinIcon className="size-3.5" /> LinkedIn
          </a>
          <a className={social} href={`mailto:${profile.email}`}>
            <MailIcon className="size-3.5" /> Email
          </a>
          <a className={social} href={profile.resume} target="_blank" rel="noopener">
            <FileIcon className="size-3.5" /> Résumé
          </a>
        </div>
      </div>
    </header>
  );
}

function Logo({ e, stats }: { e: Exp; stats: PRStats | null }) {
  if (e.company === "Open Source" && stats) {
    const owners = Object.entries(stats.owners)
      .filter(([n, o]) => o.isOrg && n !== "volcano-sh")
      .slice(0, 4);
    return (
      <div className="grid size-11 shrink-0 grid-cols-2 gap-0.5 overflow-hidden rounded-lg border border-line-strong bg-white p-0.5">
        {owners.map(([n, o]) => (
          <Image key={n} src={o.avatar} alt="" width={20} height={20} className="size-full rounded-[3px]" />
        ))}
      </div>
    );
  }
  if (e.logo) {
    return (
      <div className={`size-11 shrink-0 overflow-hidden rounded-lg border border-line-strong ${e.logo.endsWith(".svg") ? "" : "bg-white p-1"}`}>
        <Image src={e.logo} alt="" width={44} height={44} unoptimized={e.logo.endsWith(".svg")} className={`size-full ${e.logo.endsWith(".svg") ? "" : "rounded-md"}`} />
      </div>
    );
  }
  return (
    <div className="grid size-11 shrink-0 place-items-center rounded-lg border border-line-strong bg-fg font-mono text-xs font-bold text-bg">
      {e.initials}
    </div>
  );
}

export function Experience({ c, stats }: { c: Counts; stats: PRStats | null }) {
  return (
    <Section id="experience" title="Experience">
      <div className="divide-y divide-line">
        {experience.map((e, i) => (
          <details key={e.company} open={i === 0} className="group py-4 first:pt-0 last:pb-0">
            <summary className="flex cursor-pointer items-start gap-4">
              <Logo e={e} stats={stats} />
              <div className="flex min-w-0 flex-1 flex-col gap-1.5 sm:flex-row sm:justify-between sm:gap-4">
                <div className="min-w-0">
                  <div className="flex flex-wrap items-center gap-2">
                    <h3 className="text-[17px] font-semibold">{e.company}</h3>
                    {e.badge && <Badge>{e.badge}</Badge>}
                  </div>
                  <p className="text-sm text-muted">{e.role}</p>
                </div>
                <div className="shrink-0 sm:text-right">
                  <p className="flex items-center gap-1 text-[13px] font-medium sm:justify-end">
                    {e.period}
                    <ChevronIcon className="chev size-3.5 text-subtle transition-transform" />
                  </p>
                  <p className="text-[13px] text-subtle">{e.location}</p>
                </div>
              </div>
            </summary>
            <div className="mt-4 sm:pl-[60px]">
              <p className="mb-3 font-mono text-[11px] text-subtle">{e.team}</p>
              <ul className="space-y-2.5 text-sm leading-6 text-muted">
                {e.points.map((p) => (
                  <li key={p} className="relative pl-4 before:absolute before:top-[0.7em] before:left-0 before:h-px before:w-2 before:bg-subtle">
                    <Rich text={fill(p, c)} />
                  </li>
                ))}
              </ul>
              <div className="mt-4 flex flex-wrap gap-1.5">
                {e.stack.map((s) => (
                  <Chip key={s} name={s} small />
                ))}
              </div>
              {e.href && (
                <a
                  href={e.href}
                  target="_blank"
                  rel="noopener"
                  className="mt-4 inline-flex items-center gap-1 text-[13px] text-muted hover:text-fg"
                >
                  View on GitHub <ArrowIcon />
                </a>
              )}
            </div>
          </details>
        ))}
      </div>
    </Section>
  );
}

export function OpenSource({ stats, contrib }: { stats: PRStats | null; contrib: Contributions | null }) {
  const top = stats?.repos.slice(0, 8) ?? [];
  const max = top[0]?.count ?? 1;
  return (
    <Section
      id="open-source"
      title="Open Source"
      meta={
        <span className="inline-flex items-center gap-1.5">
          <span className="size-1.5 animate-pulse rounded-full bg-emerald-500" /> live from GitHub
        </span>
      }
    >
      {stats ? (
        <>
          <div className="grid grid-cols-3 gap-4 border border-line bg-card p-4">
            <Stat value={approx(stats.total)} label="Merged PRs" />
            <Stat value={approx(stats.orgs)} label="Organisations" />
            <Stat value={approx(stats.repos.length)} label="Repositories" />
          </div>
          <ul className="mt-5 space-y-3">
            {top.map((r) => (
              <li key={`${r.org}/${r.repo}`}>
                <a
                  href={`https://github.com/${r.org}/${r.repo}/pulls?q=is%3Apr+author%3A${profile.github}+is%3Amerged`}
                  target="_blank"
                  rel="noopener"
                  className="group flex items-center gap-3"
                >
                  <Image
                    src={stats.owners[r.org]?.avatar ?? AVATAR}
                    alt=""
                    width={22}
                    height={22}
                    className="size-[22px] shrink-0 rounded border border-line bg-white"
                  />
                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="truncate font-mono text-[12.5px] text-muted group-hover:text-fg">
                        {r.org}/<span className="text-fg">{r.repo}</span>
                      </span>
                      <span className="font-mono text-[12px] tabular-nums text-subtle">{r.count}</span>
                    </div>
                    <div className="mt-1 h-1 overflow-hidden rounded-full bg-chip">
                      <div className="h-full rounded-full bg-fg/70" style={{ width: `${(r.count / max) * 100}%` }} />
                    </div>
                  </div>
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-6 flex justify-center">
            <a
              href={ghPRs}
              target="_blank"
              rel="noopener"
              className="inline-flex items-center gap-1.5 rounded-md border border-line bg-chip px-3 py-1.5 text-[13px] text-muted hover:border-line-strong hover:text-fg"
            >
              View all PRs <ArrowIcon />
            </a>
          </div>
        </>
      ) : (
        <p className="text-sm text-muted">
          GitHub is not responding right now.{" "}
          <a className="underline" href={ghPRs}>
            See merged PRs on GitHub
          </a>
          .
        </p>
      )}

      {contrib && <Activity contrib={contrib} />}
    </Section>
  );
}

const levels = ["bg-chip", "bg-fg/20", "bg-fg/40", "bg-fg/65", "bg-fg"];
const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

function Activity({ contrib }: { contrib: Contributions }) {
  const weeks = contrib.weeks;
  const monthOf = (w: (typeof weeks)[number]) => {
    const first = w.find(Boolean);
    return first ? new Date(first.date + "T00:00:00Z").getUTCMonth() : -1;
  };
  const labels = weeks.map((w, i) => {
    const m = monthOf(w);
    // the first month gets a label only if it has room before the next one
    const starts = i === 0 ? weeks.length > 2 && monthOf(weeks[2]) === m : m !== monthOf(weeks[i - 1]);
    return m >= 0 && starts ? months[m] : "";
  });
  return (
    <div className="mt-10">
      <div className="mb-3 flex items-baseline justify-between">
        <h3 className="text-base font-semibold">GitHub Activity</h3>
        <span className="text-[12px] text-muted">
          <span className="font-semibold text-fg">{contrib.total.toLocaleString("en-IN")}</span> contributions in the
          last year
        </span>
      </div>
      {/* rtl so narrow screens open on the most recent weeks */}
      <div className="overflow-x-auto" dir="rtl">
        <div className="min-w-[480px]" dir="ltr">
          <div className="mb-1 grid gap-[2px] font-mono text-[9px] text-subtle" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {labels.map((l, i) => (
              <span key={i} className="overflow-visible whitespace-nowrap leading-none">
                {l}
              </span>
            ))}
          </div>
          <div className="grid gap-[2px]" style={{ gridTemplateColumns: `repeat(${weeks.length}, minmax(0, 1fr))` }}>
            {weeks.map((w, i) => (
              <div key={i} className="grid grid-rows-7 gap-[2px]">
                {Array.from({ length: 7 }, (_, d) => {
                  const day = w[d];
                  return day ? (
                    <div
                      key={d}
                      title={`${day.count} contribution${day.count === 1 ? "" : "s"} on ${day.date}`}
                      className={`aspect-square rounded-[2px] ${levels[day.level]}`}
                    />
                  ) : (
                    <div key={d} className="aspect-square" />
                  );
                })}
              </div>
            ))}
          </div>
        </div>
      </div>
      <div className="mt-2 flex items-center justify-end gap-1 font-mono text-[10px] text-subtle">
        Less
        {levels.map((l) => (
          <span key={l} className={`size-2.5 rounded-[2px] ${l}`} />
        ))}
        More
      </div>
    </div>
  );
}

// Original sunburst artwork per card, revealed on hover: [base, ...ray colours].
const palettes = [
  ["#f2e8d5", "#d9482b", "#e8b23a", "#3d4fb8", "#1f7a7a"],
  ["#eef0e6", "#2f6f4f", "#e07a3a", "#5a4fcf", "#c9a227"],
  ["#f4ebe4", "#b8325a", "#2b6cb0", "#e2a53b", "#3a8f7b"],
  ["#e9eef2", "#1f5f8b", "#e4572e", "#7a9e3b", "#f0b429"],
  ["#f1efe6", "#0f766e", "#db2777", "#ca8a04", "#4338ca"],
  ["#f3ece0", "#6d28d9", "#ea580c", "#0e7490", "#be123c"],
];

function rays([base, ...colors]: string[]) {
  // Conic stops are clipped below 0deg, so the burst runs 0→360 and is rotated with `from` instead.
  const stops: string[] = [];
  let a = 0;
  for (let i = 0; a < 352; i++) {
    const gap = 9 + ((i * 5) % 7);
    const w = Math.min(10 + ((i * 7) % 8), 360 - a - gap);
    stops.push(`${base} ${a}deg ${a + gap}deg`, `${colors[i % colors.length]} ${a + gap}deg ${a + gap + w}deg`);
    a += gap + w;
  }
  stops.push(`${base} ${a}deg 360deg`);
  return `conic-gradient(from -8deg at 50% 62%, ${stops.join(", ")})`;
}

const PinGlyph = () => (
  <svg viewBox="0 0 24 24" className="size-3.5" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
    <path d="M12 17v5" />
    <path d="M9 10.76a2 2 0 0 1-1.11 1.79l-1.78.9A2 2 0 0 0 5 15.24V16a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-.76a2 2 0 0 0-1.11-1.79l-1.78-.9A2 2 0 0 1 15 10.76V7a1 1 0 0 1 1-1 2 2 0 0 0 0-4H8a2 2 0 0 0 0 4 1 1 0 0 1 1 1z" />
  </svg>
);

export function Projects({ repos }: { repos: Record<string, RepoInfo> }) {
  return (
    <Section id="projects" title="Projects" meta={`${projects.length} selected`}>
      <div className="grid gap-x-5 gap-y-10 sm:grid-cols-2">
        {projects.map((p, i) => {
          const info = repos[p.repo.toLowerCase()];
          const url = info?.url ?? `https://github.com/${profile.github}/${p.repo}`;
          const main = p.live ?? url;
          return (
            <article key={p.repo} className="group flex flex-col">
              <a
                href={main}
                target="_blank"
                rel="noopener"
                aria-label={`Open ${p.name}`}
                className="relative block aspect-[1.25] overflow-hidden rounded-xl border border-line bg-card p-3.5 pb-0 shadow-sm transition-[border-color,box-shadow] duration-200 hover:border-line-strong hover:shadow-md sm:aspect-[1.4]"
              >
                <div
                  aria-hidden
                  data-symbiote-ignore
                  className="pointer-events-none absolute inset-0 scale-100 opacity-0 transition-[opacity,transform] duration-300 ease-out group-hover:scale-[1.04] group-hover:opacity-100"
                  style={{ backgroundImage: rays(palettes[i % palettes.length]) }}
                />
                <div className="relative z-10 flex min-h-6 justify-end">
                  <span className="grid size-6 place-items-center rounded-[6px] border border-line-strong bg-bg/60 text-subtle backdrop-blur-sm">
                    <PinGlyph />
                  </span>
                </div>
                <div className="absolute bottom-0 left-1/2 z-20 h-[66%] w-[85%] -translate-x-1/2 overflow-hidden rounded-t-[10px] border border-b-0 border-line-strong bg-white shadow-[0_-8px_30px_rgba(0,0,0,0.08)] transition-transform duration-300 ease-out group-hover:-translate-y-1 sm:h-[74%] dark:bg-[#0a0a0a] dark:shadow-[0_-8px_30px_rgba(0,0,0,0.5)]">
                  <Image
                    src={`/projects/${p.repo.toLowerCase()}.webp`}
                    alt={`${p.name} screenshot`}
                    fill
                    sizes="(min-width: 640px) 260px, 85vw"
                    className="object-cover object-top"
                  />
                </div>
              </a>

              <div className="mt-4 flex items-center justify-between gap-2">
                <h3 className="text-lg font-bold tracking-tight">{p.name}</h3>
                {p.live ? <Badge live>Live</Badge> : <Badge>{info?.language === "Jupyter Notebook" ? "Notebook" : "Repo"}</Badge>}
              </div>
              <p className="mt-2 text-sm leading-6 text-muted">{p.blurb}</p>
              <ul className="mt-2 space-y-1.5 text-[13px] leading-6 text-muted">
                {p.points.map((pt) => (
                  <li key={pt} className="relative pl-3 before:absolute before:top-[0.75em] before:left-0 before:size-1 before:rounded-full before:bg-subtle">
                    {pt}
                  </li>
                ))}
              </ul>
              <div className="mt-auto flex items-center justify-between gap-3 pt-4">
                <div className="flex flex-wrap items-center gap-2.5 text-muted">
                  {p.stack.map((s) => (
                    <span key={s} title={s} className="inline-flex">
                      <TechIcon name={s} className="size-[18px]" />
                      <span className="sr-only">{s}</span>
                    </span>
                  ))}
                  {info && info.stars > 0 && (
                    <span className="inline-flex items-center gap-0.5 font-mono text-[11px] text-subtle">
                      <StarIcon /> {info.stars}
                    </span>
                  )}
                </div>
                <div className="flex shrink-0 gap-3 text-[13px]">
                  {p.live && (
                    <a href={url} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-muted hover:text-fg">
                      Code <ArrowIcon />
                    </a>
                  )}
                  <a href={main} target="_blank" rel="noopener" className="inline-flex items-center gap-1 text-muted hover:text-fg">
                    View Project <ArrowIcon />
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </div>
      <div className="mt-10 flex justify-center">
        <a
          href={`https://github.com/${profile.github}?tab=repositories`}
          target="_blank"
          rel="noopener"
          className="inline-flex items-center gap-1.5 rounded-md border border-line bg-chip px-3 py-1.5 text-[13px] text-muted hover:border-line-strong hover:text-fg"
        >
          View All <ArrowIcon />
        </a>
      </div>
    </Section>
  );
}

export function Achievements() {
  return (
    <Section id="achievements" title="Achievements">
      <div className="space-y-4">
        {achievements.map((a) => (
          <div key={a.title} className="border border-line bg-card p-4">
            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-2">
                <h3 className="font-semibold">{a.title}</h3>
                <Badge>{a.tag}</Badge>
              </div>
              <span className="font-mono text-[12px] text-subtle">{a.year}</span>
            </div>
            <p className="mt-1 text-[13px] text-muted">{a.sub}</p>
            <div className="mt-4 grid grid-cols-3 gap-4">
              {a.stats.map((s) => (
                <Stat key={s.label} value={s.value} label={s.label} />
              ))}
            </div>
          </div>
        ))}
      </div>
      <div className="mt-4 grid gap-3 sm:grid-cols-2">
        {highlights.map((h) => (
          <div key={h.text} className="border border-line bg-card p-4">
            <span className="inline-block rounded border border-line bg-chip px-1.5 py-px font-mono text-[10px] tracking-wider text-muted">
              {h.tag}
            </span>
            <p className="mt-2.5 text-[13px] leading-5 font-medium">{h.text}</p>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Skills() {
  return (
    <Section id="skills" title="Skills & Technologies">
      <div className="space-y-6">
        {skills.map((g) => (
          <div key={g.group}>
            <h3 className="mb-2.5 font-mono text-[11px] tracking-[0.18em] text-subtle uppercase">{g.group}</h3>
            <div className="flex flex-wrap gap-2">
              {g.items.map((s) => (
                <Chip key={s} name={s} />
              ))}
            </div>
          </div>
        ))}
      </div>
    </Section>
  );
}

export function Education() {
  return (
    <Section id="education" title="Education">
      <div className="flex gap-4 border border-line bg-card p-4">
        <Image
          src="/jecrc.png"
          alt={education.short}
          width={48}
          height={48}
          className="size-12 shrink-0 rounded-full border border-line-strong bg-white"
        />
        <div className="min-w-0 flex-1">
          <h3 className="font-semibold">{education.school}</h3>
          <p className="text-sm text-muted">{education.degree}</p>
          <p className="mt-1.5 text-[13px] font-medium">{education.period}</p>
          <p className="text-[13px] text-subtle">{education.location}</p>
        </div>
        <div className="text-right">
          <div className="text-xl font-bold tabular-nums">{education.cgpa}</div>
          <div className="font-mono text-[10px] tracking-wider text-subtle uppercase">CGPA</div>
        </div>
      </div>
    </Section>
  );
}

export function Footer() {
  const pill =
    "inline-flex items-center gap-1.5 rounded-md border border-line px-2.5 py-1 font-mono text-[10px] tracking-[0.15em] text-subtle uppercase hover:border-line-strong hover:text-muted";
  return (
    <footer className="px-5 pt-14 pb-16 text-center sm:px-6">
      <blockquote className="text-lg text-muted italic">&ldquo;Talk is cheap. Show me the code.&rdquo;</blockquote>
      <p className="mt-4 flex items-center justify-center gap-3 font-mono text-[11px] tracking-[0.2em] text-subtle uppercase">
        <span className="h-px w-8 bg-line-strong" /> Linus Torvalds <span className="h-px w-8 bg-line-strong" />
      </p>
      <div className="mt-8 flex flex-wrap justify-center gap-2">
        <a className={pill} href={`mailto:${profile.email}`}>
          <MailIcon className="size-3" /> Say hello
        </a>
        <a className={pill} href="https://github.com/vishalx0707/symbiote" target="_blank" rel="noopener">
          Theme toggle: Symbiote by Vishal Kaithoju
        </a>
      </div>
      <p className="mt-6 font-mono text-[10px] text-subtle">© 2026 {profile.name}</p>
    </footer>
  );
}
