"use client";

import { useEffect, useMemo, useRef, useState } from "react";

type Command = { id: string; label: string; group: string; hint?: string; run: () => void };

type Props = {
  sections: { id: string; label: string }[];
  email: string;
  github: string;
  linkedin: string;
  resume: string;
};

export function CommandPalette({ sections, email, github, linkedin, resume }: Props) {
  const [open, setOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const commands = useMemo<Command[]>(() => {
    const go = (id: string) => () => document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
    const ext = (url: string) => () => window.open(url, "_blank", "noopener");
    return [
      ...sections.map((s) => ({ id: s.id, label: s.label, group: "Jump to", run: go(s.id) })),
      { id: "top", label: "Back to top", group: "Jump to", run: () => window.scrollTo({ top: 0, behavior: "smooth" }) },
      {
        id: "theme",
        label: "Toggle theme",
        group: "Actions",
        hint: "Symbiote",
        // Let the palette close first so the sweep starts from a clean page.
        run: () => setTimeout(() => document.getElementById("theme-toggle")?.click(), 120),
      },
      {
        id: "copy",
        label: "Copy email",
        group: "Actions",
        hint: email,
        run: () => {
          navigator.clipboard?.writeText(email).then(() => {
            setToast("Email copied");
            setTimeout(() => setToast(null), 1600);
          });
        },
      },
      { id: "mail", label: "Send an email", group: "Links", run: () => (window.location.href = `mailto:${email}`) },
      { id: "gh", label: "GitHub", group: "Links", hint: `@${github}`, run: ext(`https://github.com/${github}`) },
      { id: "li", label: "LinkedIn", group: "Links", run: ext(linkedin) },
      { id: "cv", label: "Résumé (PDF)", group: "Links", run: ext(resume) },
    ];
  }, [sections, email, github, linkedin, resume]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setOpen((o) => !o);
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open command palette"
        className="flex h-8 items-center gap-1 rounded-md border border-line bg-chip px-2 font-mono text-[11px] text-muted transition-colors hover:border-line-strong hover:text-fg"
      >
        <kbd className="font-sans text-[13px] leading-none">⌘</kbd>
        <kbd>K</kbd>
      </button>

      {open && <Dialog commands={commands} onClose={() => setOpen(false)} />}

      {toast && (
        <div className="fixed bottom-6 left-1/2 z-50 -translate-x-1/2 rounded-md border border-line-strong bg-bg px-3 py-2 text-xs shadow-lg">
          {toast}
        </div>
      )}
    </>
  );
}

function Dialog({ commands, onClose }: { commands: Command[]; onClose: () => void }) {
  const [query, setQuery] = useState("");
  const [index, setIndex] = useState(0);
  const list = useRef<HTMLUListElement>(null);

  const results = useMemo(() => {
    const q = query.trim().toLowerCase();
    return q ? commands.filter((c) => `${c.group} ${c.label} ${c.hint ?? ""}`.toLowerCase().includes(q)) : commands;
  }, [commands, query]);

  useEffect(() => {
    list.current?.querySelector('[aria-selected="true"]')?.scrollIntoView({ block: "nearest" });
  }, [index, results]);

  const choose = (c?: Command) => {
    if (!c) return;
    onClose();
    c.run();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-start justify-center bg-black/40 px-4 pt-[18vh] backdrop-blur-[2px]"
      onMouseDown={onClose}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        className="w-full max-w-md overflow-hidden rounded-xl border border-line-strong bg-bg shadow-2xl"
        onMouseDown={(e) => e.stopPropagation()}
      >
        <input
          autoFocus
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "Escape") onClose();
            else if (e.key === "ArrowDown") {
              e.preventDefault();
              setIndex((i) => Math.min(i + 1, results.length - 1));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setIndex((i) => Math.max(i - 1, 0));
            } else if (e.key === "Enter") choose(results[index]);
          }}
          placeholder="Search for a command to run..."
          className="w-full border-b border-line bg-transparent px-4 py-3.5 text-sm outline-none placeholder:text-subtle"
        />
        <ul ref={list} className="max-h-80 overflow-y-auto p-2" role="listbox">
          {results.length === 0 && <li className="px-3 py-6 text-center text-sm text-subtle">No results</li>}
          {results.map((c, i) => (
            <li key={c.id}>
              {(i === 0 || results[i - 1].group !== c.group) && (
                <div className="px-3 pt-2 pb-1 font-mono text-[10px] tracking-[0.2em] text-subtle uppercase">
                  {c.group}
                </div>
              )}
              <button
                type="button"
                role="option"
                aria-selected={i === index}
                onMouseEnter={() => setIndex(i)}
                onClick={() => choose(c)}
                className={`flex w-full items-center justify-between rounded-md px-3 py-2 text-left text-sm ${i === index ? "bg-chip text-fg" : "text-muted"}`}
              >
                <span>{c.label}</span>
                {c.hint && <span className="font-mono text-[11px] text-subtle">{c.hint}</span>}
              </button>
            </li>
          ))}
        </ul>
        <div className="flex gap-4 border-t border-line px-4 py-2 font-mono text-[10px] text-subtle">
          <span>↑↓ navigate</span>
          <span>↵ select</span>
          <span>esc close</span>
        </div>
      </div>
    </div>
  );
}
