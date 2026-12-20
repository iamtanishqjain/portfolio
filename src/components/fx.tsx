// Radial Glow Button, adapted from Vengeance UI (MIT). Styles live in globals.css (.rg-button).
import type { ReactNode } from "react";

type LinkProps = { href: string; children: ReactNode; external?: boolean };

export function RadialGlowLink({ href, children, external }: LinkProps) {
  return (
    <a href={href} {...(external ? { target: "_blank", rel: "noopener" } : {})} className="rg-button">
      <span className="rg-shine">
        <span />
      </span>
      <span className="rg-bg" />
      <span className="rg-label">{children}</span>
    </a>
  );
}
