"use client";

import { useState } from "react";
import { clearLibrary } from "@/lib/library";

/** Erases everything the public site keeps in this browser. The list mirrors `legalUi.stored`. */
export function ClearDeviceData({ t }: { t: { title: string; text: string; action: string; done: string; failed: string } }) {
  const [state, setState] = useState<"idle" | "done" | "failed">("idle");
  function clear() {
    try {
      clearLibrary();
      localStorage.removeItem("hlj-theme");
      document.cookie = "hlj-locale=; path=/; max-age=0; samesite=lax; secure";
      setState("done");
    } catch {
      setState("failed");
    }
  }
  return (
    <section className="legal-clear" aria-labelledby="clear-h">
      <h2 id="clear-h" className="standards__title">{t.title}</h2>
      <p>{t.text}</p>
      <button type="button" className="button-outline" onClick={clear}>{t.action}</button>
      <p role="status" className="legal-clear__status">{state === "done" ? t.done : state === "failed" ? t.failed : ""}</p>
    </section>
  );
}
