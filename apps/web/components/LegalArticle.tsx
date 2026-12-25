import type { ReactNode } from "react";
import type { Locale } from "@hlj/content";
import { formatDate, roman } from "@/lib/format";
import { CONTROLLER, LEGAL_UPDATED, controllerReady, legalUi, type privacy } from "@/lib/legal";

/** Shared frame of the privacy and terms pages. `after` adds content to the end of one item, by id. */
export function LegalArticle({ locale, page, after = {}, children }: { locale: Locale; page: (typeof privacy)[Locale]; after?: Record<string, ReactNode>; children?: ReactNode }) {
  const ui = legalUi[locale];
  return (
    <div className="page-shell standards-page">
      <header className="page-head">
        <p className="label label--accent">{page.kicker}</p>
        <h1 className="page-title page-title--display">{page.title}</h1>
        <p className="page-intro">{page.intro}</p>
        <p className="legal-updated">{ui.updated} <time dateTime={LEGAL_UPDATED}>{formatDate(LEGAL_UPDATED, locale)}</time></p>
      </header>
      <ol className="standards">
        {page.items.map((item, i) => (
          <li key={item.id} id={item.id}>
            <span className="standards__num" aria-hidden="true">{roman(i + 1)}</span>
            <h2 className="standards__title">{item.title}</h2>
            <div className="legal-text">
              {item.paragraphs.map((p) => <p key={p}>{p}</p>)}
              {after[item.id]}
            </div>
          </li>
        ))}
      </ol>
      {children}
      <section className="legal-controller" aria-label={ui.responsible}>
        {!controllerReady ? <p className="status-note" role="note">{ui.pending}</p> : null}
        <dl>
          <div><dt>{ui.responsible}</dt><dd>{CONTROLLER.name ?? ui.missing}</dd></div>
          <div><dt>{ui.registration}</dt><dd>{CONTROLLER.registration ?? ui.missing}</dd></div>
          <div><dt>{ui.contact}</dt><dd>{CONTROLLER.email ? <a href={`mailto:${CONTROLLER.email}`}>{CONTROLLER.email}</a> : ui.missing}</dd></div>
        </dl>
      </section>
    </div>
  );
}
