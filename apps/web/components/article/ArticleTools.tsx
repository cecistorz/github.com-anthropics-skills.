"use client";

import { useEffect, useState } from "react";
import type { Locale } from "@hlj/content";
import { ListenButton } from "./ListenButton";
import { readLibrary, subscribeLibrary, writeLibrary } from "@/lib/library";

type Labels = { save: string; saved: string; share: string; linkCopied: string; readingMode: string; exitReadingMode: string; listen: string; pause: string; resume: string };

export function ArticleTools({ locale, slug, title, labels }: { locale: Locale; slug: string; title: string; labels: Labels }) {
  const [saved, setSaved] = useState(false);
  const [reading, setReading] = useState(false);
  const [status, setStatus] = useState("");

  useEffect(() => {
    const sync = () => setSaved(readLibrary().includes(slug));
    sync();
    return subscribeLibrary(sync);
  }, [slug]);

  useEffect(() => {
    document.documentElement.toggleAttribute("data-reading-mode", reading);
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setReading(false); };
    if (reading) window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      document.documentElement.removeAttribute("data-reading-mode");
    };
  }, [reading]);

  const toggleSave = () => {
    const list = readLibrary();
    writeLibrary(saved ? list.filter((s) => s !== slug) : [slug, ...list]);
  };

  const share = async () => {
    const url = window.location.href.split("#")[0]!;
    if (navigator.share) {
      try { await navigator.share({ title, url }); } catch { /* user dismissed the share sheet */ }
      return;
    }
    try {
      await navigator.clipboard.writeText(url);
      setStatus(labels.linkCopied);
      setTimeout(() => setStatus(""), 2400);
    } catch { /* clipboard denied: nothing to do */ }
  };

  return (
    <div className="article-tools">
      <button type="button" className="tool" aria-pressed={saved} onClick={toggleSave}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill={saved ? "currentColor" : "none"} stroke="currentColor" strokeWidth="1.2"><path d="M3.5 1.5h9v13L8 11l-4.5 3.5Z" /></svg>
        <span>{saved ? labels.saved : labels.save}</span>
      </button>
      <button type="button" className="tool" onClick={share}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M8 10V1.5M4.5 5 8 1.5 11.5 5M2.5 8.5v6h11v-6" /></svg>
        <span>{labels.share}</span>
      </button>
      <button type="button" className="tool" aria-pressed={reading} onClick={() => setReading((r) => !r)}>
        <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2"><path d="M1.5 3h5a1.5 1.5 0 0 1 1.5 1.5V14a1.5 1.5 0 0 0-1.5-1.5h-5ZM14.5 3h-5A1.5 1.5 0 0 0 8 4.5V14a1.5 1.5 0 0 1 1.5-1.5h5Z" /></svg>
        <span>{reading ? labels.exitReadingMode : labels.readingMode}</span>
      </button>
      <ListenButton locale={locale} labels={labels} />
      <span className="tool-status" role="status" aria-live="polite">{status}</span>
    </div>
  );
}
