"use client";

import { useServerInsertedHTML } from "next/navigation";
import { useRef } from "react";

// Same storage key Symbiote uses, so a saved choice wins and otherwise the OS setting applies.
const script = `(function(){try{var k='symbiote-theme',s=localStorage.getItem(k),m=matchMedia('(prefers-color-scheme: dark)');var set=function(d){document.documentElement.dataset.theme=d?'dark':'light'};set(s?s==='dark':m.matches);m.addEventListener('change',function(e){if(!localStorage.getItem(k))set(e.matches)})}catch(e){}})()`;

export function ThemeScript() {
  const inserted = useRef(false);
  useServerInsertedHTML(() => {
    if (inserted.current) return null;
    inserted.current = true;
    return <script dangerouslySetInnerHTML={{ __html: script }} />;
  });
  return null;
}
