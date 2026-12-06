"use client";

import { useEffect, useState, type FormEvent } from "react";
import { api, can, type L10n } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";

const SLOTS = ["cover", "lead-1", "lead-2", "lead-3", "opinion", "obsidian-1", "obsidian-2", "longread", "quiet-1", "quiet-2"] as const;
type Slot = (typeof SLOTS)[number];
type Assignments = Record<Slot, string | null>;
type Row = { slug: string; title: L10n };

export function FrontPageEditor() {
  const { me, t, lang, explain } = useStudio();
  const [slots, setSlots] = useState<Assignments | null>(null);
  const [stories, setStories] = useState<Row[]>([]);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const editable = can(me, "frontpage.curate");

  useEffect(() => {
    const ctl = new AbortController();
    Promise.all([api<Assignments>("/front-page", { signal: ctl.signal }), api<{ data: Row[] }>("/articles?status=published&limit=100", { signal: ctl.signal })])
      .then(([s, list]) => { setSlots(s); setStories(list.data); })
      .catch((e: unknown) => { if (!ctl.signal.aborted) setMessage({ kind: "error", text: explain(e) }); });
    return () => ctl.abort();
  }, [explain]);

  async function save(e: FormEvent) {
    e.preventDefault();
    if (!slots) return;
    setBusy(true);
    setMessage(null);
    try {
      setSlots(await api<Assignments>("/front-page", { method: "PUT", body: slots }));
      setMessage({ kind: "ok", text: t.common.saved });
    } catch (err) {
      setMessage({ kind: "error", text: explain(err) });
    } finally {
      setBusy(false);
    }
  }

  const taken = new Set(Object.values(slots ?? {}).filter(Boolean));

  return (
    <div className="studio-page">
      <header className="studio-head">
        <h1 className="studio-h1">{t.front.heading}</h1>
        <p className="studio-muted">{t.front.intro}</p>
      </header>
      {message ? <p className={message.kind === "ok" ? "studio-alert studio-alert--ok" : "studio-alert"} role={message.kind === "ok" ? "status" : "alert"}>{message.text}</p> : null}
      {!editable ? <p className="studio-alert studio-alert--soft">{t.common.forbidden}</p> : null}
      {slots === null ? <p className="studio-muted">{t.common.loading}</p> : (
        <form onSubmit={save}>
          <fieldset className="studio-front" disabled={!editable || busy}>
            <legend className="visually-hidden">{t.front.heading}</legend>
            {SLOTS.map((slot) => (
              <label key={slot} className={`studio-front__slot studio-front__slot--${slot.replace(/-\d$/, "")}`}>
                <span className="studio-front__name">{t.front.slots[slot]}</span>
                <select value={slots[slot] ?? ""} onChange={(e) => setSlots({ ...slots, [slot]: e.target.value || null })}>
                  <option value="">{t.front.auto}</option>
                  {stories.map((s) => (
                    <option key={s.slug} value={s.slug} disabled={taken.has(s.slug) && slots[slot] !== s.slug}>{s.title[lang] || s.slug}</option>
                  ))}
                </select>
              </label>
            ))}
          </fieldset>
          {editable ? <button type="submit" className="studio-btn studio-btn--primary" disabled={busy}>{busy ? t.common.saving : t.common.save}</button> : null}
        </form>
      )}
    </div>
  );
}
