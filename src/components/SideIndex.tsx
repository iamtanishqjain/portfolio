"use client";

import { useEffect, useState } from "react";

export function SideIndex({ sections }: { sections: { id: string; label: string }[] }) {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const els = sections.map((s) => document.getElementById(s.id)).filter((e): e is HTMLElement => !!e);
    const update = () => {
      const line = window.innerHeight * 0.35;
      let current: string | null = null;
      for (const el of els) if (el.getBoundingClientRect().top <= line) current = el.id;
      // the last section can be too short to ever reach the line
      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 2) current = els.at(-1)?.id ?? current;
      setActive(current);
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, [sections]);

  return (
    <nav
      aria-label="Index"
      className="fixed top-[13.5rem] left-[calc(50%+19.5rem)] hidden w-44 lg:block"
    >
      <h2 className="mb-4 font-mono text-[11px] tracking-[0.25em] text-subtle uppercase">Index</h2>
      <ul className="space-y-3">
        {sections.map((s) => {
          const on = active === s.id;
          return (
            <li key={s.id}>
              <a
                href={`#${s.id}`}
                className={`group flex items-center gap-2 text-sm transition-colors ${on ? "text-fg" : "text-subtle hover:text-muted"}`}
              >
                <span
                  className={`h-px bg-current transition-all duration-300 ${on ? "w-4" : "w-0 group-hover:w-2"}`}
                />
                {s.label}
              </a>
            </li>
          );
        })}
      </ul>
    </nav>
  );
}
