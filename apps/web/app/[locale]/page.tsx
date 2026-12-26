import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, milestoneCategories, milestones, sectionBySlug, societyCalendar } from "@hlj/content";
import { BandHead, Card, Meta } from "@/components/story/Card";
import { DressWatch } from "@/components/newsletter/DressWatch";
import { EditorialImage, isUpright } from "@/components/story/EditorialImage";
import { JsonLd } from "@/components/JsonLd";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { getDictionary } from "@/lib/dictionary";
import { type EditionArticle, getEdition } from "@/lib/edition";
import { newsletterEnabled } from "@/lib/newsletter";
import { GROUPS } from "@/lib/portal";
import { EDITION, SITE_URL, href } from "@/lib/site";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

/** Archive teaser: a fixed selection spanning three centuries. */
const ARCHIVE_PICKS = ["tourbillon-1801", "worth-1858", "ritz-1898", "royal-oak-1972"];

/**
 * The front page as a newspaper composes it, on a 12-column grid:
 *  I    the day's front: secondary news (type only) · the lead story · opinion and briefs
 *  II   a special report, set horizontally with an excerpt
 *  III  markets & power, type only (appears when there is coverage)
 *  IV   a mixed band: a large picture story, a column of headlines, a second picture story
 *  V    the index by section: newspaper-style columns of headlines
 *  VI   archive and season, typographic
 * Relevance decides size; not every story has a picture or a summary.
 */
export default async function FrontPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const { live, frontPage } = await getEdition();

  const used = new Set<string>();
  const claim = (a: EditionArticle | undefined) => { if (a) used.add(a.slug); return a; };
  const next = (pred: (a: EditionArticle) => boolean = () => true) => claim(live.find((a) => !used.has(a.slug) && pred(a)));
  const takeN = (n: number, pred?: (a: EditionArticle) => boolean) => Array.from({ length: n }, () => next(pred)).filter((a) => a !== undefined);

  const lead = claim(frontPage.cover)!;
  const opinion = claim(live.find((a) => a.template === "opinion" && !used.has(a.slug)));
  const special = next((a) => a.template === "longform" && Boolean(a.image));
  const secondary = [...frontPage.leads.filter((a) => !used.has(a.slug)).map(claim), ...takeN(4)].filter((a) => a !== undefined).slice(0, 4);
  const briefs = takeN(2, (a) => Boolean(a.image));
  const underLead = takeN(2, (a) => Boolean(a.image && !isUpright(a.image)));
  const power = GROUPS.find((g) => g.id === "power")!;
  const powerStories = takeN(4, (a) => power.sections.includes(a.section));
  const bandA = next((a) => Boolean(a.image && !isUpright(a.image)));
  const bandList = takeN(3);
  const bandB = takeN(2, (a) => Boolean(a.image));
  const index = GROUPS.filter((g) => g.id !== "power")
    .map((g) => ({ ...g, stories: live.filter((a) => g.sections.includes(a.section)).slice(0, 3) }))
    .filter((g) => g.stories.length > 0);

  const picks = ARCHIVE_PICKS.map((id) => milestones.find((m) => m.id === id)).filter((m) => m !== undefined);
  const month = Number(EDITION.date.slice(5, 7));
  // The season ahead: at most two events per month, so the strip spans more than the current month.
  const upcoming = [0, 1, 2, 3].map((o) => ((month - 1 + o) % 12) + 1).flatMap((m) => societyCalendar.filter((c) => c.month === m).slice(0, 2)).slice(0, 4);
  const specialLead = special?.blocks[locale].find((b) => b.type === "paragraph");

  return (
    <div className="front">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: t.brand,
        url: `${SITE_URL}${href.home(locale)}`,
        inLanguage: locale === "pt" ? "pt-BR" : "en",
        potentialAction: { "@type": "SearchAction", target: `${SITE_URL}${href.search(locale)}?q={search_term_string}`, "query-input": "required name=search_term_string" },
        publisher: { "@type": "NewsMediaOrganization", name: t.brand, url: SITE_URL, ethicsPolicy: `${SITE_URL}${href.about(locale)}`, correctionsPolicy: `${SITE_URL}${href.about(locale)}#corrections` },
      }} />
      <h1 className="visually-hidden">{t.brand} — {t.tagline}</h1>

      {/* I — The day's front */}
      <section className="container front-top" aria-label={t.cover}>
        <div className="front-top__lead">
          <Card article={lead} locale={locale} t={t} variant="lead" headingLevel={2} priority sizes="(min-width: 72rem) 50vw, (min-width: 48rem) 66vw, 100vw" />
          <div className="front-top__under">
            {underLead.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="secondary" date={false} dek={false} sizes="(min-width: 72rem) 24vw, (min-width: 48rem) 50vw, 100vw" />)}
          </div>
        </div>
        <div className="front-top__news" aria-label={t.portal.highlights}>
          {secondary.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="headline" dek date={false} image={false} />)}
        </div>
        <aside className="front-top__side" aria-label={t.portal.analysis}>
          {opinion ? <Card article={opinion} locale={locale} t={t} variant="opinion" /> : null}
          {briefs.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="secondary" dek={false} date={false} sizes="(min-width: 72rem) 22vw, 100vw" />)}
        </aside>
      </section>

      {/* II — Special report */}
      {special?.image ? (
        <section className="container band" aria-labelledby="special-title">
          <BandHead id="special-title" title={t.portal.special} />
          <article className={`special${isUpright(special.image) ? " special--upright" : ""}`}>
            <div className="special__photo">
              <EditorialImage href={href.article(locale, special.slug)} image={special.image} locale={locale} ratio={isUpright(special.image) ? "4 / 5" : "4 / 3"} sizes={isUpright(special.image) ? "(min-width: 64rem) 40vw, 100vw" : "(min-width: 64rem) 58vw, 100vw"} />
            </div>
            <div className="special__text">
              <h3 className="special__title"><Link href={href.article(locale, special.slug)}>{special.title[locale]}</Link></h3>
              <p className="special__dek">{special.dek[locale]}</p>
              {specialLead ? <p className="special__excerpt">{specialLead.text}</p> : null}
              <Meta article={special} locale={locale} t={t} date={false} section="link" />
              <Link href={href.article(locale, special.slug)} className="text-link">{t.portal.readMore}</Link>
            </div>
          </article>
        </section>
      ) : null}

      {/* III — Markets & power (type only) */}
      {powerStories.length ? (
        <section className="band band--night" data-atmosphere="obsidian" aria-labelledby="power-title">
          <div className="container">
            <BandHead id="power-title" title={power.title[locale]} more={href.section(locale, power.link)} moreLabel={t.portal.seeAll} />
            <div className="columns-ruled">
              {powerStories.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="headline" dek date={false} image={false} />)}
            </div>
          </div>
        </section>
      ) : null}

      {/* IV — Mixed band */}
      {bandA || bandList.length ? (
        <section className="container band mixed" aria-labelledby="more-title">
          <BandHead id="more-title" title={t.portal.moreNews} more={href.latest(locale)} moreLabel={t.portal.seeAll} />
          <div className="mixed__grid">
            {bandA ? <div className="mixed__a"><Card article={bandA} locale={locale} t={t} variant="secondary" date={false} sizes="(min-width: 64rem) 42vw, 100vw" /></div> : null}
            <div className="mixed__list">
              {bandList.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="headline" dek date={false} image={false} />)}
            </div>
            {bandB.length ? <div className="mixed__b">{bandB.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="secondary" dek={false} date={false} sizes="(min-width: 64rem) 25vw, 100vw" />)}</div> : null}
          </div>
        </section>
      ) : null}

      {/* V — Index by section */}
      {index.length ? (
        <section className="container band" aria-labelledby="index-title">
          <BandHead id="index-title" title={t.portal.sectionIndex} />
          <div className="section-index">
            {index.map((g) => (
              <section key={g.id} className="section-index__col" aria-labelledby={`idx-${g.id}`}>
                <h3 id={`idx-${g.id}`} className="section-index__title"><Link href={href.section(locale, g.link)}>{g.title[locale]}</Link></h3>
                <ul>
                  {g.stories.map((a) => (
                    <li key={a.slug}>
                      <Link href={href.article(locale, a.slug)} className="section-index__link">{a.title[locale]}</Link>
                      <span className="section-index__section">{sectionBySlug.get(a.section)?.name[locale]}</span>
                    </li>
                  ))}
                </ul>
              </section>
            ))}
          </div>
        </section>
      ) : null}

      {/* VI — Archive and season */}
      <section className="container band archive-season" aria-label={`${t.portal.archiveTitle}, ${t.calendarTitle}`}>
        <div className="archive-season__archive">
          <BandHead id="archive-title" title={t.portal.archiveTitle} more={href.heritage(locale)} moreLabel={t.portal.archiveCta} />
          <ol className="years">
            {picks.map((m) => (
              <li key={m.id}>
                <Link href={`${href.heritage(locale)}#${m.id}`} className="years__item">
                  <span className="years__year">{m.year}</span>
                  <span className="years__text">
                    <span className="years__title">{m.title[locale]}</span>
                    <span className="years__domain">{milestoneCategories[m.category][locale]}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ol>
        </div>
        <div className="archive-season__season">
          <BandHead id="calendar-title" title={t.calendarTitle} more={href.calendar(locale)} moreLabel={t.portal.calendarCta} />
          <ul className="season">
            {upcoming.map((c) => (
              <li key={c.id} className="season__item">
                <span className="season__month">{t.months[c.month - 1]}</span>
                <span className="season__name">{c.name[locale]}</span>
                <span className="season__city">{c.city[locale]}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="newsletter-strip" data-atmosphere="salmon" aria-labelledby="newsletter-strip-title">
        <div className="container newsletter-strip__inner">
          <DressWatch />
          <div>
            <h2 id="newsletter-strip-title" className="newsletter-strip__title">{t.portal.newsletterTitle}</h2>
            <p className="newsletter-strip__text">{t.portal.newsletterText}</p>
          </div>
          <NewsletterForm locale={locale} enabled={newsletterEnabled()} labels={{ ...t.newsletter, submit: t.portal.newsletterCta }} compact />
        </div>
      </section>
    </div>
  );
}
