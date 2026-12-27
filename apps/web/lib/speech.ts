import type { Locale } from "@hlj/content";

/**
 * Reads a story aloud with the voices installed on the reader's device. Preference goes to a calm male voice,
 * then to any natural-sounding one in the right language. Long paragraphs go sentence by sentence because some
 * browsers fall silent after about fifteen seconds of a single utterance.
 */
const PREFERRED: Record<Locale, readonly string[]> = {
  pt: ["antonio", "antônio", "donato", "fabio", "fábio", "humberto", "julio", "júlio", "nicolau", "valerio", "valério", "felipe", "daniel", "ricardo", "reed"],
  en: ["ryan", "daniel", "arthur", "thomas", "george", "oliver", "alfie", "elliot", "ethan", "noah", "uk english male", "guy", "brian", "christopher"],
};
const REGION: Record<Locale, string> = { pt: "pt-br", en: "en-gb" };
const RATE = 0.95;
const PITCH = 0.9;

export function bestVoice(voices: readonly SpeechSynthesisVoice[], locale: Locale): SpeechSynthesisVoice | undefined {
  const score = (v: SpeechSynthesisVoice) => {
    const name = v.name.toLowerCase();
    const rank = PREFERRED[locale].findIndex((n) => name.includes(n));
    return (v.lang.toLowerCase().replace("_", "-") === REGION[locale] ? 40 : 0)
      + (rank >= 0 ? 60 - rank : 0)
      + (/natural|neural|enhanced|premium|aprimorad/.test(name) ? 15 : 0);
  };
  return voices.filter((v) => v.lang.toLowerCase().startsWith(locale)).sort((a, b) => score(b) - score(a))[0];
}

export function sentences(text: string): string[] {
  return text.match(/[^.!?…]+(?:[.!?…]+["”’)]*|$)/g)?.map((s) => s.trim()).filter(Boolean) ?? [];
}

/** Speaks the elements in order, marking the one being read. Returns a function that stops for good. */
export function readAloud(elements: readonly HTMLElement[], voice: SpeechSynthesisVoice, onEnd: () => void): () => void {
  const synth = window.speechSynthesis;
  const queue = elements.flatMap((el) => sentences(el.textContent ?? "").map((text) => ({ el, text })));
  let stopped = false;
  let marked: HTMLElement | null = null;
  const mark = (el: HTMLElement | null) => {
    if (el === marked) return;
    marked?.removeAttribute("data-speaking");
    el?.setAttribute("data-speaking", "");
    marked = el;
  };
  const finish = () => { mark(null); if (!stopped) { stopped = true; onEnd(); } };
  const speak = (i: number) => {
    const item = queue[i];
    if (stopped || !item) return finish();
    const u = new SpeechSynthesisUtterance(item.text);
    u.voice = voice;
    u.lang = voice.lang;
    u.rate = RATE;
    u.pitch = PITCH;
    u.onstart = () => mark(item.el);
    u.onend = () => speak(i + 1);
    u.onerror = () => finish();
    synth.speak(u);
  };
  synth.cancel();
  speak(0);
  return () => { stopped = true; mark(null); synth.cancel(); };
}
