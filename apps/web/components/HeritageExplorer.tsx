"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type HeritageItem = {
  id: string; year: number; dateLabel: string | null; category: string; categoryLabel: string;
  place: string; title: string; text: string; era: string;
  /** Link to a full story in the journal, when one exists. */
  story: { href: string; title: string } | null;
};
type Option = { id: string; label: string };
export type HeritageEra = Option & { numeral: string; span: string; essay: string };
type Labels = { filterCategory: string; filterEra: string; all: string; allEras: string; none: string; count: string[]; chapter: string; chapters: string; readStory: string };

/**
 * The archive as narrated chapters. Server-rendered in full (works without JavaScript);
 * filters progressively enhance it. Count labels arrive pre-rendered for every possible count
 * to keep functions out of client props.
 */
export function HeritageExplorer({ items, categories, eras, labels }: { items: HeritageItem[]; categories: Option[]; eras: HeritageEra[]; labels: Labels }) {
  const [category, setCategory] = useState<string>("all");
  const [era, setEra] = useState<string>("all");
  const visible = useMemo(
    () => items.filter((m) => (category === "all" || m.category === category) && (era === "all" || m.era === era)),
    [items, category, era],
  );
  const grouped = eras
    .map((e) => ({ era: e, items: visible.filter((m) => m.era === e.id) }))
    .filter((g) => g.items.length > 0);

  return (
    <div className="heritage">
      <nav className="chapters" aria-label={labels.chapters}>
        <ol className="chapters__list">
          {eras.map((e) => (
            <li key={e.id}>
              <a href={`#era-${e.id}`} className="chapters__link" onClick={() => { setEra("all"); setCategory("all"); }}>
                <span className="chapters__num" aria-hidden="true">{e.numeral}</span>
                <span className="chapters__name">{e.label}</span>
                <span className="chapters__span">{e.span}</span>
              </a>
            </li>
          ))}
        </ol>
      </nav>

      <div className="heritage__filters">
        <fieldset className="filter">
          <legend className="label">{labels.filterEra}</legend>
          <div className="filter__options">
            {[{ id: "all", label: labels.allEras }, ...eras].map((o) => (
              <button key={o.id} type="button" className="chip" aria-pressed={era === o.id} onClick={() => setEra(o.id)}>{o.label}</button>
            ))}
          </div>
        </fieldset>
        <fieldset className="filter">
          <legend className="label">{labels.filterCategory}</legend>
          <div className="filter__options">
            {[{ id: "all", label: labels.all }, ...categories].map((o) => (
              <button key={o.id} type="button" className="chip" aria-pressed={category === o.id} onClick={() => setCategory(o.id)}>{o.label}</button>
            ))}
          </div>
        </fieldset>
        <p className="heritage__count" role="status" aria-live="polite">{labels.count[visible.length] ?? String(visible.length)}</p>
      </div>

      {grouped.length === 0 ? <p className="heritage__none">{labels.none}</p> : null}

      {grouped.map((g) => (
        <section key={g.era.id} className="heritage__era" aria-labelledby={`era-${g.era.id}`}>
          <header className="chapter-head">
            <p className="chapter-head__num" aria-hidden="true">{g.era.numeral}</p>
            <div className="chapter-head__text">
              <p className="label label--accent">{labels.chapter} {g.era.numeral} · {g.era.span}</p>
              <h2 id={`era-${g.era.id}`} className="heritage__era-title">{g.era.label}</h2>
              <p className="chapter-head__essay">{g.era.essay}</p>
            </div>
          </header>
          <ol className="timeline">
            {g.items.map((m) => (
              <li key={m.id} className="timeline__item" id={m.id}>
                <p className="timeline__year">{m.year}</p>
                <div className="timeline__body">
                  <p className="timeline__meta">
                    <span className="timeline__cat">{m.categoryLabel}</span>
                    <span aria-hidden="true" className="sep">·</span>
                    <span>{m.place}</span>
                    {m.dateLabel ? (<><span aria-hidden="true" className="sep">·</span><span>{m.dateLabel}</span></>) : null}
                  </p>
                  <h3 className="timeline__title">{m.title}</h3>
                  <p className="timeline__text">{m.text}</p>
                  {m.story ? (
                    <p className="timeline__story">
                      <Link href={m.story.href} className="text-link">{labels.readStory}: <em>{m.story.title}</em></Link>
                    </p>
                  ) : null}
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
