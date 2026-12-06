"use client";

import Link from "next/link";
import { fold } from "@/lib/fold";
import { useDeferredValue, useEffect, useId, useMemo, useState } from "react";

export type SearchStory = { kind: "story"; href: string; kicker: string; title: string; dek: string; date: string; haystack: string };
export type SearchMilestone = { kind: "milestone"; href: string; year: number; category: string; title: string; text: string; haystack: string };
type Labels = { label: string; placeholder: string; stories: string; milestones: string; allStories: string; none: string; results: string[] };


/**
 * Client-side index over the edition. Server-rendered with every story listed (usable without
 * JavaScript); typing narrows stories and milestones. The query stays in the address bar (?q=)
 * so a search can be shared, but it is never sent to a server.
 */
export function SearchIndex({ stories, milestones, labels }: { stories: SearchStory[]; milestones: SearchMilestone[]; labels: Labels }) {
  const id = useId();
  const [query, setQuery] = useState("");
  const deferred = useDeferredValue(query);

  useEffect(() => {
    const q = new URLSearchParams(window.location.search).get("q");
    if (q) setQuery(q.slice(0, 120));
  }, []);
  useEffect(() => {
    const url = new URL(window.location.href);
    if (deferred.trim()) url.searchParams.set("q", deferred.trim());
    else url.searchParams.delete("q");
    window.history.replaceState(null, "", url);
  }, [deferred]);

  const terms = useMemo(() => fold(deferred).split(/\s+/).filter((t) => t.length > 0), [deferred]);
  const active = terms.length > 0;
  const match = (h: string) => terms.every((t) => h.includes(t));
  const foundStories = active ? stories.filter((s) => match(s.haystack)) : stories;
  const foundMilestones = active ? milestones.filter((m) => match(m.haystack)) : [];
  const total = foundStories.length + foundMilestones.length;

  return (
    <div className="search">
      <form className="search__form" role="search" onSubmit={(e) => e.preventDefault()} action="">
        <label htmlFor={`${id}-q`} className="label">{labels.label}</label>
        <input
          id={`${id}-q`} name="q" type="search" className="search__input" autoComplete="off" spellCheck={false}
          maxLength={120} placeholder={labels.placeholder} value={query} onChange={(e) => setQuery(e.target.value)}
          aria-describedby={`${id}-count`}
        />
        <p id={`${id}-count`} className="search__count" role="status" aria-live="polite">
          {active ? (labels.results[total] ?? String(total)) : ""}
        </p>
      </form>

      {active && total === 0 ? <p className="search__none">{labels.none}</p> : null}

      {foundStories.length > 0 ? (
        <section className="search__group" aria-labelledby={`${id}-stories`}>
          <h2 id={`${id}-stories`} className="search__group-title">{active ? labels.stories : labels.allStories}</h2>
          <ol className="search__list">
            {foundStories.map((s) => (
              <li key={s.href} className="search__item">
                <p className="search__meta"><span className="label label--accent">{s.kicker}</span><span className="search__date">{s.date}</span></p>
                <h3 className="search__title"><Link href={s.href}>{s.title}</Link></h3>
                <p className="search__dek">{s.dek}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {foundMilestones.length > 0 ? (
        <section className="search__group" aria-labelledby={`${id}-milestones`}>
          <h2 id={`${id}-milestones`} className="search__group-title">{labels.milestones}</h2>
          <ol className="search__list search__list--milestones">
            {foundMilestones.slice(0, 40).map((m) => (
              <li key={m.href} className="search__item search__item--milestone">
                <p className="search__year">{m.year}</p>
                <div>
                  <p className="search__meta"><span className="label">{m.category}</span></p>
                  <h3 className="search__title search__title--small"><Link href={m.href}>{m.title}</Link></h3>
                  <p className="search__dek">{m.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}
    </div>
  );
}
