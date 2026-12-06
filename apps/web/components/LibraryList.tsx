"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { readLibrary, subscribeLibrary, writeLibrary } from "@/lib/library";

type Entry = { slug: string; title: string; dek: string; kicker: string; href: string };

export function LibraryList({ entries, empty, remove }: { entries: Entry[]; empty: string; remove: string }) {
  const [slugs, setSlugs] = useState<string[] | null>(null);
  useEffect(() => {
    const sync = () => setSlugs(readLibrary());
    sync();
    return subscribeLibrary(sync);
  }, []);
  if (slugs === null) return <p className="library__loading" aria-busy="true" />;
  const bySlug = new Map(entries.map((e) => [e.slug, e]));
  const saved = slugs.map((s) => bySlug.get(s)).filter((e): e is Entry => Boolean(e));
  if (saved.length === 0) return <p className="empty-state">{empty}</p>;
  return (
    <ol className="library">
      {saved.map((e) => (
        <li key={e.slug} className="library__item">
          <p className="kicker"><span className="kicker__name">{e.kicker}</span></p>
          <h2 className="library__title"><Link href={e.href}>{e.title}</Link></h2>
          <p className="library__dek">{e.dek}</p>
          <button type="button" className="tool" onClick={() => writeLibrary(readLibrary().filter((s) => s !== e.slug))}>{remove}</button>
        </li>
      ))}
    </ol>
  );
}
