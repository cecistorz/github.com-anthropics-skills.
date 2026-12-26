"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { createLeafTurn, type LeafTurn } from "@/lib/leaf-turn";

type Labels = { previous: string; next: string; print: string; page: string; pages: string; of: string; hint: string };

const SWIPE_PX = 48;

/** The paper edition: the server renders every page; this adds turning by button, arrow key, swipe and printing. */
export function EditionBook({ total, labels, children }: { total: number; labels: Labels; children: ReactNode }) {
  const book = useRef<HTMLDivElement>(null);
  const turner = useRef<LeafTurn | null>(null);
  const [position, setPosition] = useState<{ first: number; visible: number } | null>(null);

  useEffect(() => {
    const el = book.current;
    if (!el) return;
    turner.current = createLeafTurn(el, (first, visible) => setPosition({ first, visible }));
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey || (e.target as HTMLElement).closest("input, textarea, select")) return;
      if (e.key === "ArrowRight") turner.current?.next();
      if (e.key === "ArrowLeft") turner.current?.previous();
    };
    let startX: number | null = null;
    const onDown = (e: PointerEvent) => { startX = e.pointerType === "mouse" ? null : e.clientX; };
    const onUp = (e: PointerEvent) => {
      if (startX === null) return;
      const moved = e.clientX - startX;
      startX = null;
      if (moved < -SWIPE_PX) turner.current?.next();
      if (moved > SWIPE_PX) turner.current?.previous();
    };
    // The index on page two points at pages, not at addresses.
    const onClick = (e: MouseEvent) => {
      const target = (e.target as HTMLElement).closest<HTMLElement>("[data-goto]");
      if (!target) return;
      e.preventDefault();
      turner.current?.goTo(Number(target.dataset.goto));
    };
    window.addEventListener("keydown", onKey);
    el.addEventListener("pointerdown", onDown);
    el.addEventListener("pointerup", onUp);
    el.addEventListener("click", onClick);
    return () => {
      window.removeEventListener("keydown", onKey);
      el.removeEventListener("pointerdown", onDown);
      el.removeEventListener("pointerup", onUp);
      el.removeEventListener("click", onClick);
      turner.current?.destroy();
      turner.current = null;
    };
  }, []);

  const first = position?.first ?? 0;
  const last = Math.min(total, first + (position?.visible ?? 1));
  return (
    <div className="paper" data-ready={position ? "" : undefined}>
      <div className="paper__book" ref={book}>{children}</div>
      <div className="paper__bar" data-chrome hidden={!position}>
        <button type="button" className="tool" onClick={() => turner.current?.previous()} disabled={first === 0}>{labels.previous}</button>
        <p className="paper__where" role="status">
          {last - first > 1 ? `${labels.pages} ${first + 1}–${last}` : `${labels.page} ${first + 1}`} {labels.of} {total}
        </p>
        <button type="button" className="tool" onClick={() => turner.current?.next()} disabled={last >= total}>{labels.next}</button>
        <button type="button" className="tool" onClick={() => window.print()}>{labels.print}</button>
      </div>
      <p className="paper__hint" data-chrome hidden={!position}>{labels.hint}</p>
    </div>
  );
}
