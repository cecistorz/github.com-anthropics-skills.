"use client";

import { useCallback, useEffect, useState } from "react";
import { api } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";
import { formatWhen } from "./ui";

type Entry = { id: number; at: string; action: string; targetType: string | null; targetId: string | null; detail: Record<string, unknown>; actor: string | null };

export function AuditLog() {
  const { t, lang, explain } = useStudio();
  const [entries, setEntries] = useState<Entry[]>([]);
  const [next, setNext] = useState<number | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const load = useCallback(async (before?: number) => {
    setLoading(true);
    try {
      const page = await api<{ data: Entry[]; nextBefore: number | null }>(`/audit?limit=50${before ? `&before=${before}` : ""}`);
      setEntries((prev) => (before ? [...prev, ...page.data] : page.data));
      setNext(page.nextBefore);
    } catch (e) {
      setError(explain(e));
    } finally {
      setLoading(false);
    }
  }, [explain]);
  useEffect(() => { void load(); }, [load]);

  return (
    <div className="studio-page studio-page--wide">
      <header className="studio-head">
        <h1 className="studio-h1">{t.audit.heading}</h1>
        <p className="studio-muted">{t.audit.intro}</p>
      </header>
      {error ? <p className="studio-alert" role="alert">{error}</p> : null}
      <table className="studio-table studio-table--dense">
        <caption className="visually-hidden">{t.audit.heading}</caption>
        <thead><tr><th scope="col">{t.audit.when}</th><th scope="col">{t.audit.who}</th><th scope="col">{t.audit.what}</th><th scope="col">{t.audit.target}</th></tr></thead>
        <tbody>
          {entries.map((e) => (
            <tr key={e.id}>
              <td className="studio-nowrap">{formatWhen(e.at, lang)}</td>
              <td>{e.actor ?? t.audit.system}</td>
              <td><code>{e.action}</code></td>
              <td className="studio-mono">{e.targetType ? `${e.targetType}${e.targetId ? `:${e.targetId.slice(0, 8)}` : ""}` : t.common.none}</td>
            </tr>
          ))}
        </tbody>
      </table>
      {loading ? <p className="studio-muted">{t.common.loading}</p> : null}
      {next && !loading ? <button type="button" className="studio-btn" onClick={() => void load(next)}>{t.audit.more}</button> : null}
    </div>
  );
}
