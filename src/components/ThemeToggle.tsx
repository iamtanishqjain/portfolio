"use client";

import { useEffect, useRef } from "react";
import { playClick } from "@/lib/click";
import { symbiote } from "@/lib/symbiote";

export function ThemeToggle() {
  const ref = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!ref.current) return;
    const root = document.documentElement;
    // Without this, colour transitions replay the switch after the sweep has already painted it.
    const mute = new MutationObserver(() => {
      root.classList.add("theme-switching");
      requestAnimationFrame(() => requestAnimationFrame(() => root.classList.remove("theme-switching")));
    });
    mute.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    const theme = symbiote(ref.current);
    return () => {
      theme.destroy();
      mute.disconnect();
    };
  }, []);

  return (
    <button
      ref={ref}
      id="theme-toggle"
      type="button"
      onClick={playClick}
      aria-label="Toggle theme"
      className="grid size-8 place-items-center rounded-md text-muted transition-colors hover:bg-chip hover:text-fg"
    >
      <svg className="hidden size-[18px] dark:block" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" aria-hidden>
        <circle cx="12" cy="12" r="4" />
        <path d="M12 2v2M12 20v2M4.93 4.93l1.41 1.41M17.66 17.66l1.41 1.41M2 12h2M20 12h2M4.93 19.07l1.41-1.41M17.66 6.34l1.41-1.41" />
      </svg>
      <svg className="block size-[17px] dark:hidden" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden>
        <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z" />
      </svg>
    </button>
  );
}
