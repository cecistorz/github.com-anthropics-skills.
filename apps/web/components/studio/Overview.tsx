"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { api, can, type L10n, type Status } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";
import { StatusBadge, formatWhen } from "./ui";

type Stats = { byStatus: Record<Status, number>; upcoming: number };
type Row = { id: string; slug: string; status: Status; title: L10n; updatedAt: string; updatedBy: string | null };

const PIPELINE: Status[] = ["draft", "in_review", "approved", "scheduled", "published", "retracted"];

export function Overview() {
  const { me, t, lang, explain } = useStudio();
  const [stats, setStats] = useState<Stats | null>(null);
  const [recent, setRecent] = useState<Row[] | null>(null);
  const [error, setError] = useState<string | null>(null);
  const allowed = can(me, "article.create");

  useEffect(() => {
    if (!allowed) return;
    const ctl = new AbortController();
    Promise.all([api<Stats>("/overview", { signal: ctl.signal }), api<{ data: Row[] }>("/articles?limit=8", { signal: ctl.signal })])
      .then(([s, r]) => { setStats(s); setRecent(r.data); })
      .catch((e: unknown) => { if (!ctl.signal.aborted) setError(explain(e)); });
    return () => ctl.abort();
  }, [allowed, explain]);

  return (
    <div className="studio-page">
      <header className="studio-head">
        <p className="studio-kicker">{t.subtitle}</p>
        <h1 className="studio-h1">{t.overview.heading}</h1>
      </header>
      {!me.mfa ? (
        <p className="studio-alert studio-alert--soft" role="status">
          {t.overview.mfaWarn} <Link href="/studio/account" className="studio-link">{t.nav.account}</Link>
        </p>
      ) : null}
      {error ? <p className="studio-alert" role="alert">{error}</p> : null}
      {allowed ? (
        <>
          <section aria-labelledby="pipeline-h" className="studio-section">
            <h2 id="pipeline-h" className="studio-h2">{t.overview.pipeline}</h2>
            <ol className="studio-pipeline">
              {PIPELINE.map((s) => (
                <li key={s}>
                  <Link href={`/studio/articles?status=${s}`} className="studio-pipeline__item">
                    <span className="studio-pipeline__n">{stats ? stats.byStatus[s] : "·"}</span>
                    <span className="studio-pipeline__label">{t.status[s]}</span>
                  </Link>
                </li>
              ))}
            </ol>
            {stats && stats.upcoming > 0 ? <p className="studio-muted">{t.overview.upcoming(stats.upcoming)}</p> : null}
          </section>
          <section aria-labelledby="recent-h" className="studio-section">
            <h2 id="recent-h" className="studio-h2">{t.overview.recent}</h2>
            {recent === null ? <p className="studio-muted">{t.common.loading}</p> : (
              <ul className="studio-list">
                {recent.map((r) => (
                  <li key={r.id} className="studio-list__item">
                    <Link href={`/studio/articles/${r.id}`} className="studio-list__title">{r.title[lang] || r.title.pt || r.slug}</Link>
                    <span className="studio-list__meta"><StatusBadge status={r.status} t={t} /> {formatWhen(r.updatedAt, lang)}{r.updatedBy ? ` · ${t.list.updatedBy} ${r.updatedBy}` : ""}</span>
                  </li>
                ))}
              </ul>
            )}
          </section>
        </>
      ) : null}
    </div>
  );
}
