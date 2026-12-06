"use client";

import { useMemo, useState } from "react";

export type HeritageItem = {
  id: string; year: number; dateLabel: string | null; category: string; categoryLabel: string;
  place: string; title: string; text: string; era: string;
};
type Option = { id: string; label: string };
type Labels = { filterCategory: string; filterEra: string; all: string; allEras: string; none: string; count: string[] };

/**
 * Server-rendered in full (works without JavaScript); filters progressively enhance it.
 * Count labels arrive pre-rendered for every possible count to keep functions out of client props.
 */
export function HeritageExplorer({ items, categories, eras, labels }: { items: HeritageItem[]; categories: Option[]; eras: Option[]; labels: Labels }) {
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
          <h2 id={`era-${g.era.id}`} className="heritage__era-title">{g.era.label}</h2>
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
                </div>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
