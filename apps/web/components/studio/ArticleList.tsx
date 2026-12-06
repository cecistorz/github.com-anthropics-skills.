"use client";

import { sectionBySlug } from "@hlj/content/core";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState, type FormEvent } from "react";
import { api, type L10n, type Status } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";
import { StatusBadge, formatWhen } from "./ui";

type Row = { id: string; slug: string; section: string; status: Status; title: L10n; version: number; updatedAt: string; updatedBy: string | null };
const STATUSES: Status[] = ["draft", "in_review", "approved", "scheduled", "published", "retracted"];
const PAGE = 25;

export function ArticleList() {
  const { t, lang, explain } = useStudio();
  const router = useRouter();
  const params = useSearchParams();
  const status = params.get("status") ?? "";
  const q = params.get("q") ?? "";
  const mine = params.get("mine") === "1";
  const offset = Math.max(0, Number(params.get("offset") ?? 0) || 0);
  const [data, setData] = useState<{ total: number; data: Row[] } | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [query, setQuery] = useState(q);

  useEffect(() => {
    const ctl = new AbortController();
    const qs = new URLSearchParams({ limit: String(PAGE), offset: String(offset) });
    if (STATUSES.includes(status as Status)) qs.set("status", status);
    if (q) qs.set("q", q);
    if (mine) qs.set("mine", "1");
    setData(null);
    api<{ total: number; data: Row[] }>(`/articles?${qs}`, { signal: ctl.signal })
      .then(setData)
      .catch((e: unknown) => { if (!ctl.signal.aborted) setError(explain(e)); });
    return () => ctl.abort();
  }, [status, q, mine, offset, explain]);

  const go = (next: Record<string, string | null>) => {
    const qs = new URLSearchParams(params.toString());
    for (const [k, v] of Object.entries(next)) {
      if (v) qs.set(k, v);
      else qs.delete(k);
    }
    if (!("offset" in next)) qs.delete("offset");
    router.push(`/studio/articles${qs.size ? `?${qs}` : ""}`);
  };
  const search = (e: FormEvent) => { e.preventDefault(); go({ q: query.trim() || null }); };

  return (
    <div className="studio-page">
      <header className="studio-head studio-head--row">
        <h1 className="studio-h1">{t.list.heading}</h1>
        <Link href="/studio/articles/new" className="studio-btn studio-btn--primary">{t.nav.newArticle}</Link>
      </header>
      <div className="studio-toolbar">
        <div className="studio-tabs" role="group" aria-label={t.list.col.status}>
          <button type="button" aria-pressed={!status} onClick={() => go({ status: null })}>{t.list.all}</button>
          {STATUSES.map((s) => <button key={s} type="button" aria-pressed={status === s} onClick={() => go({ status: s })}>{t.status[s]}</button>)}
        </div>
        <form role="search" onSubmit={search} className="studio-search">
          <label className="visually-hidden" htmlFor="studio-q">{t.common.search}</label>
          <input id="studio-q" type="search" value={query} maxLength={120} placeholder={t.common.search} onChange={(e) => setQuery(e.target.value)} />
        </form>
        <label className="studio-check">
          <input type="checkbox" checked={mine} onChange={(e) => go({ mine: e.target.checked ? "1" : null })} /> {t.list.mine}
        </label>
      </div>
      {error ? <p className="studio-alert" role="alert">{error}</p> : null}
      {data === null ? <p className="studio-muted">{t.common.loading}</p> : data.data.length === 0 ? <p className="studio-muted">{t.list.empty}</p> : (
        <>
          <table className="studio-table">
            <caption className="visually-hidden">{t.list.heading}</caption>
            <thead>
              <tr><th scope="col">{t.list.col.title}</th><th scope="col">{t.list.col.section}</th><th scope="col">{t.list.col.status}</th><th scope="col">{t.list.col.updated}</th></tr>
            </thead>
            <tbody>
              {data.data.map((r) => (
                <tr key={r.id}>
                  <td><Link href={`/studio/articles/${r.id}`} className="studio-table__title">{r.title[lang] || r.title.pt || r.slug}</Link><span className="studio-table__slug">/{r.slug}</span></td>
                  <td>{sectionBySlug.get(r.section)?.name[lang] ?? r.section}</td>
                  <td><StatusBadge status={r.status} t={t} /></td>
                  <td className="studio-nowrap">{formatWhen(r.updatedAt, lang)}{r.updatedBy ? <span className="studio-table__by">{r.updatedBy}</span> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
          <div className="studio-row studio-row--between">
            <p className="studio-muted">{t.list.total(data.total)}</p>
            <div className="studio-row">
              <button type="button" className="studio-btn" disabled={offset === 0} onClick={() => go({ offset: String(Math.max(0, offset - PAGE)) })}>{t.common.previous}</button>
              <button type="button" className="studio-btn" disabled={offset + PAGE >= data.total} onClick={() => go({ offset: String(offset + PAGE) })}>{t.common.next}</button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
