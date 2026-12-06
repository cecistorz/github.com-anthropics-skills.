import Link from "next/link";
import { notFound } from "next/navigation";
import { isLocale, milestoneCategories, milestones, programmes, societyCalendar } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { JsonLd } from "@/components/JsonLd";
import { Plate } from "@/components/Plate";
import { Kicker, Story, StoryMeta } from "@/components/Story";
import { getDictionary } from "@/lib/dictionary";
import { pad2 } from "@/lib/format";
import { EDITION, SITE_URL, href } from "@/lib/site";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

/** Archive teaser: a fixed editorial selection spanning three centuries. */
const ARCHIVE_PICKS = ["tourbillon-1801", "worth-1858", "ritz-1898", "new-look-1947", "royal-oak-1972"];

export default async function FrontPage({ params }: PageProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);

  const edition = await getEdition();
  const { cover, leads, opinion, obsidian, longread, quiet } = edition.frontPage;
  // The Legacy Series: the most recent live stories not already placed on the front page.
  const placed = new Set([cover, ...leads, opinion, ...obsidian, longread, ...quiet].map((a) => a.slug));
  const legacy = edition.live.filter((a) => !placed.has(a.slug)).slice(0, 5);
  const picks = ARCHIVE_PICKS.map((id) => milestones.find((m) => m.id === id)).filter((m) => m !== undefined);

  const editionMonth = Number(EDITION.date.slice(5, 7));
  const upcoming = [0, 1, 2, 3]
    .map((offset) => ((editionMonth - 1 + offset) % 12) + 1)
    .flatMap((month) => societyCalendar.filter((c) => c.month === month))
    .slice(0, 4);

  const opinionQuote = opinion.blocks[locale].find((b) => b.type === "quote");
  const longreadLead = longread.blocks[locale].find((b) => b.type === "paragraph");

  return (
    <>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "WebSite",
        name: t.brand,
        url: `${SITE_URL}${href.home(locale)}`,
        inLanguage: locale === "pt" ? "pt-BR" : "en",
        publisher: { "@type": "NewsMediaOrganization", name: t.brand, url: SITE_URL, ethicsPolicy: `${SITE_URL}${href.about(locale)}`, correctionsPolicy: `${SITE_URL}${href.about(locale)}#corrections` },
      }} />
      <h1 className="visually-hidden">{t.brand} — {t.launchEdition}</h1>

      {/* I — Cover */}
      <section className="front-cover page-grid" aria-label={t.cover}>
        <Story article={cover} locale={locale} t={t} variant="cover" headingLevel={2} />
      </section>

      {/* II — Editor's selection: newspaper columns separated by hairlines */}
      <section className="band band--leads" aria-labelledby="leads-title">
        <header className="band-head">
          <h2 id="leads-title" className="band-head__title">{t.leads}</h2>
        </header>
        <div className="columns-3">
          {leads.map((a, i) => <Story key={a.slug} article={a} locale={locale} t={t} variant="column" index={i} />)}
        </div>
      </section>

      {/* III — Opinion: typographic band, no picture */}
      <section className="band band--opinion" aria-labelledby="opinion-title">
        <div className="opinion-band">
          <p className="label label--accent" id="opinion-title">{t.opinion}</p>
          {opinionQuote ? <blockquote className="opinion-band__quote"><p>{opinionQuote.text}</p></blockquote> : null}
          <h3 className="opinion-band__title"><Link href={href.article(locale, opinion.slug)}>{opinion.title[locale]}</Link></h3>
          <p className="opinion-band__dek">{opinion.dek[locale]}</p>
          <Link href={href.article(locale, opinion.slug)} className="text-link">{t.readOpinion}</Link>
        </div>
      </section>

      {/* IV — Obsidian: Sea & Machine */}
      <section className="band band--obsidian" data-atmosphere="obsidian" aria-labelledby="obsidian-title">
        <div className="band__inner">
          <header className="band-head band-head--split">
            <h2 id="obsidian-title" className="band-head__title">{t.seaMachine}</h2>
            <p className="band-head__dek">{t.seaMachineDek}</p>
          </header>
          <div className="obsidian-pair">
            {obsidian.map((a, i) => <Story key={a.slug} article={a} locale={locale} t={t} variant="band" index={i} />)}
          </div>
        </div>
      </section>

      {/* V — From the archive */}
      <section className="band band--archive" aria-labelledby="archive-title">
        <header className="band-head band-head--split">
          <h2 id="archive-title" className="band-head__title">{t.fromArchive}</h2>
          <p className="band-head__dek">{t.fromArchiveDek}</p>
        </header>
        <ol className="archive-strip">
          {picks.map((m) => (
            <li key={m.id}>
              <Link href={`${href.heritage(locale)}#${m.id}`} className="archive-strip__link">
                <span className="archive-strip__year">{m.year}</span>
                <span className="archive-strip__cat">{milestoneCategories[m.category][locale]}</span>
                <span className="archive-strip__title">{m.title[locale]}</span>
              </Link>
            </li>
          ))}
        </ol>
        <p className="band__cta"><Link href={href.heritage(locale)} className="text-link">{t.openArchive}</Link></p>
      </section>

      {/* VI — The long read: a typographic spread */}
      <section className="band band--longread" aria-labelledby="longread-title">
        <div className="longread">
          <div className="longread__plate">
            <Plate motif={longread.plate.motif} tone={longread.plate.tone} label={longread.plate.caption[locale]} />
          </div>
          <div className="longread__text">
            <p className="label label--accent">{t.longread}</p>
            <Kicker article={longread} locale={locale} />
            <h2 id="longread-title" className="longread__title"><Link href={href.article(locale, longread.slug)}>{longread.title[locale]}</Link></h2>
            <p className="longread__dek">{longread.dek[locale]}</p>
            {longreadLead ? <p className="longread__excerpt dropcap">{longreadLead.text}</p> : null}
            <StoryMeta article={longread} locale={locale} t={t} />
          </div>
        </div>
      </section>

      {/* VII — Quiet: places & tables */}
      <section className="band band--quiet" data-atmosphere="quiet" aria-labelledby="quiet-title">
        <div className="band__inner">
          <header className="band-head">
            <h2 id="quiet-title" className="band-head__title">{t.quiet}</h2>
          </header>
          <div className="quiet-pair">
            {quiet.map((a) => <Story key={a.slug} article={a} locale={locale} t={t} variant="quiet" />)}
          </div>
        </div>
      </section>

      {/* VIII — The Legacy Series: reference reporting beyond today's front page */}
      {legacy.length ? (
        <section className="band band--legacy" aria-labelledby="legacy-title">
          <header className="band-head band-head--split">
            <h2 id="legacy-title" className="band-head__title">{t.legacy}</h2>
            <p className="band-head__dek">{t.legacyDek}</p>
          </header>
          <ol className="legacy-list">
            {legacy.map((a, i) => (
              <li key={a.slug} className="legacy-list__item">
                <span className="legacy-list__num" aria-hidden="true">{pad2(i + 1)}</span>
                <div className="legacy-list__text">
                  <Kicker article={a} locale={locale} />
                  <h3 className="legacy-list__title"><Link href={href.article(locale, a.slug)}>{a.title[locale]}</Link></h3>
                  <p className="legacy-list__dek">{a.dek[locale]}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {/* IX — Calendar + programmes */}
      <section className="band band--twin" aria-label={`${t.calendarTitle} · ${t.programmes}`}>
        <div className="twin">
          <div className="twin__calendar">
            <header className="band-head">
              <h2 className="band-head__title">{t.calendarTitle}</h2>
              <p className="band-head__dek">{t.calendarDek}</p>
            </header>
            <ul className="mini-calendar">
              {upcoming.map((c) => (
                <li key={c.id}>
                  <span className="mini-calendar__month">{t.months[c.month - 1]}</span>
                  <span className="mini-calendar__name">{c.name[locale]}</span>
                  <span className="mini-calendar__city">{c.city[locale]} · {c.domain[locale]}</span>
                </li>
              ))}
            </ul>
            <p className="band__cta"><Link href={href.calendar(locale)} className="text-link">{t.fullCalendar}</Link></p>
          </div>
          <div className="twin__programmes">
            <header className="band-head">
              <h2 className="band-head__title">{t.programmes}</h2>
              <p className="band-head__dek">{t.programmesDek}</p>
            </header>
            <ol className="programmes">
              {programmes.map((p, i) => (
                <li key={p.id}>
                  <span className="programmes__num">{pad2(i + 1)}</span>
                  <div>
                    <h3 className="programmes__name">{p.name}</h3>
                    <p className="programmes__desc">{p.description[locale]}</p>
                    <p className="programmes__cadence">{p.cadence[locale]}</p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </div>
      </section>

      {/* X — Inner Circle */}
      <section className="band band--inner-circle" data-atmosphere="obsidian" aria-labelledby="ic-title">
        <div className="inner-circle-band">
          <p className="label label--accent">The Private Edition</p>
          <h2 id="ic-title" className="inner-circle-band__title">{t.innerCircleTitle}</h2>
          <p className="inner-circle-band__dek">{t.innerCircleDek}</p>
          <Link href={href.innerCircle(locale)} className="button-outline">{t.innerCircleCta}</Link>
        </div>
      </section>
    </>
  );
}
