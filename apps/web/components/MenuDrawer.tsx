"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, type ReactNode } from "react";

/**
 * The section menu: a native <details> disclosure (works without JavaScript), closed on
 * navigation and with Escape when scripts are available.
 */
export function MenuDrawer({ label, closeLabel, children }: { label: string; closeLabel: string; children: ReactNode }) {
  const ref = useRef<HTMLDetailsElement>(null);
  const pathname = usePathname();
  useEffect(() => { ref.current?.removeAttribute("open"); }, [pathname]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && ref.current?.open) {
        ref.current.removeAttribute("open");
        ref.current.querySelector("summary")?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <details ref={ref} className="menu">
      <summary className="menu__toggle">
        <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
          <path d="M4 7h16M4 12h16M4 17h16" />
        </svg>
        <span>{label}</span>
      </summary>
      <div className="menu__backdrop" aria-hidden="true" onClick={() => ref.current?.removeAttribute("open")} />
      <div className="menu__panel">
        <button type="button" className="menu__close" onClick={() => ref.current?.removeAttribute("open")}>
          {closeLabel} <span aria-hidden="true">×</span>
        </button>
        {children}
      </div>
    </details>
  );
}
