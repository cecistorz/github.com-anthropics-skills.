"use client";

import { PlateMotif, PlateTone, parseBody, sections } from "@hlj/content/core";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useCallback, useEffect, useId, useMemo, useState, type FormEvent } from "react";
import { ArticleBody } from "@/components/article/ArticleBody";
import { Plate } from "@/components/story/Plate";
import { api, can, type Action, type L10n, type StudioArticle } from "@/lib/studio/api";
import type { StudioLang } from "@/lib/studio/i18n";
import { useStudio } from "./StudioShell";
import { StatusBadge, formatWhen, wordCount } from "./ui";

type Draft = Pick<StudioArticle, "slug" | "section" | "template" | "access" | "title" | "dek" | "byline" | "body" | "plate"> & { tags: string };
type Version = { version: number; note: string | null; createdAt: string; author: string | null };

const empty = (): L10n => ({ pt: "", en: "" });
const blank = (): Draft => ({
  slug: "", section: sections[0]!.slug, template: "feature", access: "open",
  title: empty(), dek: empty(), byline: { pt: "Redação", en: "The Editors" }, body: empty(),
  plate: { motif: "arches", tone: "ivory", caption: empty() }, tags: "",
});
const toDraft = (a: StudioArticle): Draft => ({
  slug: a.slug, section: a.section, template: a.template, access: a.access, title: a.title, dek: a.dek, byline: a.byline, body: a.body,
  plate: { motif: a.plate.motif, tone: a.plate.tone, caption: a.plate.caption }, tags: a.tags.join(", "),
});
const toPayload = (d: Draft) => ({ ...d, tags: d.tags.split(",").map((s) => s.trim().toLowerCase()).filter(Boolean) });

const ACTION_PERMISSION: Record<Action, string> = {
  submit: "article.edit_own_draft", request_changes: "article.review", approve: "article.review",
  schedule: "article.publish", publish: "article.publish", unschedule: "article.publish", retract: "article.publish",
};
const NEEDS_NOTE: Action[] = ["request_changes", "retract"];

export function ArticleEditor({ id }: { id?: string }) {
  const { me, t, lang, explain } = useStudio();
  const uid = useId();
  const router = useRouter();
  const [article, setArticle] = useState<StudioArticle | null>(null);
  const [draft, setDraft] = useState<Draft>(blank);
  const [dirty, setDirty] = useState(false);
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [previewLang, setPreviewLang] = useState<StudioLang>(lang);
  const [versions, setVersions] = useState<Version[]>([]);
  const [revision, setRevision] = useState<{ kind: "updated" | "correction"; note: L10n }>({ kind: "updated", note: empty() });
  const [note, setNote] = useState<L10n>(empty());
  const [publishAt, setPublishAt] = useState("");

  const load = useCallback(async () => {
    if (!id) return;
    try {
      const [a, v] = await Promise.all([api<StudioArticle>(`/articles/${id}`), api<Version[]>(`/articles/${id}/versions`)]);
      setArticle(a);
      setDraft(toDraft(a));
      setVersions(v);
      setDirty(false);
    } catch (e) {
      setMessage({ kind: "error", text: explain(e) });
    }
  }, [id, explain]);
  useEffect(() => { void load(); }, [load]);

  useEffect(() => {
    if (!dirty) return;
    const warn = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", warn);
    return () => window.removeEventListener("beforeunload", warn);
  }, [dirty]);

  const update = <K extends keyof Draft>(key: K, value: Draft[K]) => { setDraft((d) => ({ ...d, [key]: value })); setDirty(true); };
  const updateL10n = (key: "title" | "dek" | "byline" | "body", l: StudioLang, value: string) => update(key, { ...draft[key], [l]: value });

  const live = article?.live ?? false;
  const locked = article?.status === "retracted";
  const blocks = useMemo(() => parseBody(draft.body[previewLang]), [draft.body, previewLang]);

  async function save(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setMessage(null);
    try {
      if (!article) {
        const created = await api<StudioArticle>("/articles", { method: "POST", body: toPayload(draft) });
        setDirty(false);
        router.replace(`/studio/articles/${created.id}`);
        return;
      }
      const payload = { ...toPayload(draft), expectedVersion: article.version, ...(live ? { revision } : {}) };
      if (live) delete (payload as Partial<typeof payload>).slug;
      const saved = await api<StudioArticle>(`/articles/${article.id}`, { method: "PATCH", body: payload });
      setMessage({ kind: "ok", text: t.common.saved });
      if (live) setRevision({ kind: "updated", note: empty() });
      await load();
      void saved;
    } catch (err) {
      setMessage({ kind: "error", text: explain(err) });
    } finally {
      setBusy(false);
    }
  }

  async function transition(action: Action) {
    if (!article) return;
    if (action === "retract" && !window.confirm(t.editor.confirmRetract)) return;
    setBusy(true);
    setMessage(null);
    try {
      await api(`/articles/${article.id}/transitions`, {
        method: "POST",
        body: {
          action, expectedVersion: article.version,
          ...(NEEDS_NOTE.includes(action) ? { note } : {}),
          ...(action === "schedule" && publishAt ? { publishAt: new Date(publishAt).toISOString() } : {}),
        },
      });
      setNote(empty());
      setMessage({ kind: "ok", text: t.status[(await api<StudioArticle>(`/articles/${article.id}`)).status] });
      await load();
    } catch (err) {
      setMessage({ kind: "error", text: explain(err) });
    } finally {
      setBusy(false);
    }
  }

  if (id && !article && !message) return <div className="studio-page"><p className="studio-muted">{t.common.loading}</p></div>;

  const availableActions = (article?.actions ?? []).filter((a) => can(me, ACTION_PERMISSION[a]));

  return (
    <div className="studio-page studio-page--wide">
      <header className="studio-head studio-head--row">
        <div>
          <p className="studio-kicker"><Link href="/studio/articles" className="studio-link">{t.list.heading}</Link></p>
          <h1 className="studio-h1">{article ? t.editor.editHeading : t.editor.newHeading}</h1>
        </div>
        {article ? (
          <p className="studio-head__meta">
            <StatusBadge status={article.status} t={t} />
            <span>{t.editor.version(article.version)}</span>
            {dirty ? <span className="studio-dirty">{t.editor.unsaved}</span> : null}
          </p>
        ) : null}
      </header>
      {message ? <p className={message.kind === "ok" ? "studio-alert studio-alert--ok" : "studio-alert"} role={message.kind === "ok" ? "status" : "alert"}>{message.text}</p> : null}
      {locked ? <p className="studio-alert studio-alert--soft">{t.editor.retractedFinal}</p> : null}

      <div className="studio-editor">
        <form className="studio-editor__form" onSubmit={save} aria-label={article ? t.editor.editHeading : t.editor.newHeading}>
          <fieldset className="studio-fieldset" disabled={locked || busy}>
            <legend>{t.editor.meta}</legend>
            <div className="studio-grid-2">
              <label className="studio-field">
                <span>{t.editor.slug}</span>
                <input required pattern="[a-z0-9\-]{1,120}" value={draft.slug} disabled={live} onChange={(e) => update("slug", e.target.value.toLowerCase())} aria-describedby="slug-hint" />
                <small id="slug-hint">{t.editor.slugHint}</small>
              </label>
              <label className="studio-field">
                <span>{t.editor.section}</span>
                <select value={draft.section} onChange={(e) => update("section", e.target.value)}>
                  {sections.map((s) => <option key={s.slug} value={s.slug}>{s.name[lang]}</option>)}
                </select>
              </label>
              <label className="studio-field">
                <span>{t.editor.template}</span>
                <select value={draft.template} onChange={(e) => update("template", e.target.value as Draft["template"])}>
                  {(["feature", "longform", "opinion"] as const).map((v) => <option key={v} value={v}>{t.editor.templates[v]}</option>)}
                </select>
              </label>
              <label className="studio-field">
                <span>{t.editor.access}</span>
                <select value={draft.access} onChange={(e) => update("access", e.target.value as Draft["access"])}>
                  <option value="open">{t.editor.accessOpen}</option>
                  <option value="members">{t.editor.accessMembers}</option>
                </select>
              </label>
            </div>
          </fieldset>

          {(["title", "dek", "byline"] as const).map((key) => (
            <fieldset key={key} className="studio-fieldset" disabled={locked || busy}>
              <legend>{t.editor[key]}</legend>
              <div className="studio-grid-2">
                {(["pt", "en"] as const).map((l) => (
                  // Explicit label/control association: a textarea nested in its label would leak its text into the accessible name.
                  <div key={l} className="studio-field">
                    <label htmlFor={`${uid}-${key}-${l}`}>{t.common[l]}</label>
                    {key === "dek" ? (
                      <textarea id={`${uid}-${key}-${l}`} rows={3} maxLength={600} value={draft[key][l]} onChange={(e) => updateL10n(key, l, e.target.value)} lang={l === "pt" ? "pt-BR" : "en"} />
                    ) : (
                      <input id={`${uid}-${key}-${l}`} maxLength={key === "title" ? 240 : 160} value={draft[key][l]} onChange={(e) => updateL10n(key, l, e.target.value)} lang={l === "pt" ? "pt-BR" : "en"} />
                    )}
                  </div>
                ))}
              </div>
            </fieldset>
          ))}

          <fieldset className="studio-fieldset" disabled={locked || busy}>
            <legend>{t.editor.body}</legend>
            <p className="studio-hint">{t.editor.bodyHint}</p>
            <div className="studio-grid-2">
              {(["pt", "en"] as const).map((l) => (
                <div key={l} className="studio-field">
                  <label htmlFor={`${uid}-body-${l}`}>{t.common[l]}</label>
                  <textarea id={`${uid}-body-${l}`} className="studio-body" rows={18} maxLength={120_000} value={draft.body[l]} onChange={(e) => updateL10n("body", l, e.target.value)} lang={l === "pt" ? "pt-BR" : "en"} aria-describedby={`${uid}-wc-${l}`} />
                  <small id={`${uid}-wc-${l}`} aria-live="polite">{t.editor.words(wordCount(draft.body[l]))}</small>
                </div>
              ))}
            </div>
          </fieldset>

          <fieldset className="studio-fieldset" disabled={locked || busy}>
            <legend>{t.editor.plate}</legend>
            <div className="studio-grid-2">
              <label className="studio-field">
                <span>{t.editor.motif}</span>
                <select value={draft.plate.motif} onChange={(e) => update("plate", { ...draft.plate, motif: e.target.value })}>
                  {PlateMotif.options.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              <label className="studio-field">
                <span>{t.editor.tone}</span>
                <select value={draft.plate.tone} onChange={(e) => update("plate", { ...draft.plate, tone: e.target.value })}>
                  {PlateTone.options.map((m) => <option key={m} value={m}>{m}</option>)}
                </select>
              </label>
              {(["pt", "en"] as const).map((l) => (
                <label key={l} className="studio-field">
                  <span>{t.editor.caption} · {t.common[l]}</span>
                  <input maxLength={240} value={draft.plate.caption[l]} onChange={(e) => update("plate", { ...draft.plate, caption: { ...draft.plate.caption, [l]: e.target.value } })} />
                </label>
              ))}
            </div>
            <label className="studio-field">
              <span>{t.editor.tags}</span>
              <input value={draft.tags} onChange={(e) => update("tags", e.target.value)} aria-describedby="tags-hint" />
              <small id="tags-hint">{t.editor.tagsHint}</small>
            </label>
          </fieldset>

          {live ? (
            <fieldset className="studio-fieldset studio-fieldset--warn" disabled={busy}>
              <legend>{t.editor.revisionKind}</legend>
              <p className="studio-hint">{t.editor.liveWarning}</p>
              <div className="studio-row">
                {(["updated", "correction"] as const).map((k) => (
                  <label key={k} className="studio-check">
                    <input type="radio" name="revision-kind" checked={revision.kind === k} onChange={() => setRevision((r) => ({ ...r, kind: k }))} />
                    {k === "updated" ? t.editor.revisionUpdated : t.editor.revisionCorrection}
                  </label>
                ))}
              </div>
              <div className="studio-grid-2">
                <label className="studio-field"><span>{t.editor.notePt}</span><input required maxLength={600} value={revision.note.pt} onChange={(e) => setRevision((r) => ({ ...r, note: { ...r.note, pt: e.target.value } }))} /></label>
                <label className="studio-field"><span>{t.editor.noteEn}</span><input required maxLength={600} value={revision.note.en} onChange={(e) => setRevision((r) => ({ ...r, note: { ...r.note, en: e.target.value } }))} /></label>
              </div>
            </fieldset>
          ) : null}

          {!locked ? (
            <div className="studio-row studio-sticky">
              <button type="submit" className="studio-btn studio-btn--primary" disabled={busy || (!dirty && Boolean(article))}>{busy ? t.common.saving : t.common.save}</button>
              {dirty ? <span className="studio-dirty">{t.editor.unsaved}</span> : null}
            </div>
          ) : null}
        </form>

        <aside className="studio-editor__side">
          {article && availableActions.length ? (
            <section className="studio-card" aria-labelledby="wf-h">
              <h2 id="wf-h" className="studio-h2">{t.editor.workflow}</h2>
              {availableActions.some((a) => NEEDS_NOTE.includes(a)) ? (
                <div className="studio-stack">
                  <p className="studio-hint">{t.editor.note}</p>
                  <label className="studio-field"><span>{t.editor.reasonPt}</span><input maxLength={600} value={note.pt} onChange={(e) => setNote((n) => ({ ...n, pt: e.target.value }))} /></label>
                  <label className="studio-field"><span>{t.editor.reasonEn}</span><input maxLength={600} value={note.en} onChange={(e) => setNote((n) => ({ ...n, en: e.target.value }))} /></label>
                </div>
              ) : null}
              {availableActions.includes("schedule") ? (
                <label className="studio-field"><span>{t.editor.publishAt}</span><input type="datetime-local" value={publishAt} onChange={(e) => setPublishAt(e.target.value)} /></label>
              ) : null}
              <div className="studio-stack">
                {availableActions.map((a) => (
                  <button key={a} type="button" className={`studio-btn ${a === "publish" || a === "approve" ? "studio-btn--primary" : ""} ${a === "retract" ? "studio-btn--danger" : ""}`} disabled={busy || dirty || (a === "schedule" && !publishAt)} onClick={() => transition(a)}>
                    {t.actions[a]}
                  </button>
                ))}
              </div>
              {dirty ? <p className="studio-hint">{t.editor.unsaved}</p> : null}
            </section>
          ) : null}

          <section className="studio-card studio-preview" aria-labelledby="pv-h">
            <div className="studio-row studio-row--between">
              <h2 id="pv-h" className="studio-h2">{t.editor.preview}</h2>
              <div className="studio-lang" role="group" aria-label={t.editor.previewLang}>
                {(["pt", "en"] as const).map((l) => <button key={l} type="button" aria-pressed={previewLang === l} onClick={() => setPreviewLang(l)}>{l.toUpperCase()}</button>)}
              </div>
            </div>
            <div className="studio-preview__paper" data-theme="light" lang={previewLang === "pt" ? "pt-BR" : "en"}>
              <Plate motif={draft.plate.motif as PlateMotif} tone={draft.plate.tone as PlateTone} label={draft.plate.caption[previewLang]} />
              <h3 className="article-header__title studio-preview__title">{draft.title[previewLang] || "—"}</h3>
              <p className="article-header__dek">{draft.dek[previewLang]}</p>
              <ArticleBody blocks={blocks} dropcap={draft.template !== "opinion"} />
            </div>
          </section>

          {versions.length ? (
            <section className="studio-card" aria-labelledby="vh-h">
              <h2 id="vh-h" className="studio-h2">{t.editor.history}</h2>
              <ol className="studio-versions">
                {versions.map((v) => (
                  <li key={v.version}><strong>v{v.version}</strong> <span>{v.note ?? ""}</span> <span className="studio-muted">{formatWhen(v.createdAt, lang)}{v.author ? `, ${v.author}` : ""}</span></li>
                ))}
              </ol>
            </section>
          ) : null}
        </aside>
      </div>
    </div>
  );
}
