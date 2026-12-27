"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@hlj/content";
import { bestVoice, readAloud } from "@/lib/speech";

type Labels = { listen: string; pause: string; resume: string };

/** "Listen": appears only when the device has a voice in the story's language. */
export function ListenButton({ locale, labels }: { locale: Locale; labels: Labels }) {
  const [voice, setVoice] = useState<SpeechSynthesisVoice>();
  const [state, setState] = useState<"idle" | "speaking" | "paused">("idle");
  const stop = useRef<(() => void) | null>(null);

  useEffect(() => {
    const synth = window.speechSynthesis;
    if (!synth) return;
    const load = () => setVoice(bestVoice(synth.getVoices(), locale));
    load();
    synth.addEventListener?.("voiceschanged", load);
    return () => {
      synth.removeEventListener?.("voiceschanged", load);
      stop.current?.();
    };
  }, [locale]);

  if (!voice) return null;

  const press = () => {
    if (state === "speaking") { window.speechSynthesis.pause(); setState("paused"); return; }
    if (state === "paused") { window.speechSynthesis.resume(); setState("speaking"); return; }
    const parts = [...document.querySelectorAll<HTMLElement>(".article-header__title, .article-header__dek, .article-body > p, .article-body > h2, .article-body blockquote")];
    stop.current = readAloud(parts, voice, () => setState("idle"));
    setState("speaking");
  };

  return (
    <button type="button" className="tool" aria-pressed={state === "speaking"} onClick={press}>
      <svg viewBox="0 0 16 16" width="14" height="14" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.2">
        {state === "speaking" ? <path d="M5 3v10M11 3v10" /> : <path d="M2 6v4h2.5L8 13V3L4.500 6ZM10.500 5.500a3.500 3.500 0 0 1 0 5M12.500 3.500a6.300 6.300 0 0 1 0 9" />}
      </svg>
      <span>{state === "speaking" ? labels.pause : state === "paused" ? labels.resume : labels.listen}</span>
    </button>
  );
}
