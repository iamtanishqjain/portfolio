import type { ReactNode } from "react";
import { TechIcon } from "./Icons";

export function Divider() {
  const node = "absolute top-0 size-[5px] -translate-y-1/2 rounded-full bg-line-strong";
  return (
    <div aria-hidden className="relative h-px">
      <div className="dash-x absolute top-0 left-1/2 h-px w-screen -translate-x-1/2" />
      <span className={`${node} left-0 -translate-x-1/2`} />
      <span className={`${node} right-0 translate-x-1/2`} />
    </div>
  );
}

export function Section({
  id,
  title,
  meta,
  children,
}: {
  id: string;
  title: string;
  meta?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="mt-6">
      <Divider />
      <div className="flex items-baseline justify-between gap-4 px-5 py-3.5 sm:px-6">
        <h2 className="text-[22px] font-bold tracking-tight">{title}</h2>
        {meta && <div className="font-mono text-[11px] text-subtle">{meta}</div>}
      </div>
      <Divider />
      <div className="px-5 pt-6 pb-4 sm:px-6">{children}</div>
    </section>
  );
}

export function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.startsWith("**") ? (
          <strong key={i} className="font-semibold text-fg">
            {p.slice(2, -2)}
          </strong>
        ) : p.startsWith("`") ? (
          <code key={i} className="rounded bg-chip px-1 py-0.5 font-mono text-[0.85em] text-fg">
            {p.slice(1, -1)}
          </code>
        ) : (
          p
        ),
      )}
    </>
  );
}

export function Chip({ name, small }: { name: string; small?: boolean }) {
  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-md border border-line bg-chip text-muted ${small ? "px-1.5 py-0.5 text-[11px]" : "px-2.5 py-1.5 text-[13px]"}`}
    >
      <TechIcon name={name} className={small ? "size-3" : "size-3.5"} />
      {name}
    </span>
  );
}

export function Badge({ children, live }: { children: ReactNode; live?: boolean }) {
  return (
    <span className="inline-flex items-center gap-1 rounded border border-line bg-chip px-1.5 py-px text-[11px] font-medium text-muted">
      {live && <span className="size-1.5 rounded-full bg-emerald-500" />}
      {children}
    </span>
  );
}

export function Stat({ value, label }: { value: ReactNode; label: string }) {
  return (
    <div>
      <div className="text-xl font-bold tracking-tight tabular-nums">{value}</div>
      <div className="mt-0.5 font-mono text-[10px] tracking-wider text-subtle uppercase">{label}</div>
    </div>
  );
}
