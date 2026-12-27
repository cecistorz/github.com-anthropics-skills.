import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, sectionBySlug, sections } from "@hlj/content";
import { Meta, SectionTag } from "@/components/story/Card";
import { EditorialImage } from "@/components/story/EditorialImage";
import { getDictionary } from "@/lib/dictionary";
import { type EditionArticle, getEdition } from "@/lib/edition";
import { formatDate } from "@/lib/format";
import { alternates, href } from "@/lib/site";

/** Filters come from the query string, so the page renders per request. */
export const dynamic = "force-dynamic";

const KINDS = ["all", "news", "analysis", "long"] as const;
type Kind = (typeof KINDS)[number];
const PERIODS = ["all", "7", "30"] as const;

/** News: automated daily stories. Analysis: opinion. Long reads: longform and reference features. */
function kindOf(a: EditionArticle): Exclude<Kind, "all"> {
  if (a.template === "opinion") return "analysis";
  if (a.origin === "automated") return "news";
  return "long";
}

export async function generateMetadata({ params }: PageProps<"/[locale]/latest">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.portal.latest, description: t.portal.latestIntro, alternates: alternates(locale, href.latest) };
}

export default async function LatestPage({ params, searchParams }: PageProps<"/[locale]/latest">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const q = await searchParams;
  const one = (v: string | string[] | undefined) => (typeof v === "string" ? v : undefined);
  const section = sectionBySlug.has(one(q.editoria) ?? "") ? one(q.editoria)! : "";
  const period = (PERIODS as readonly string[]).includes(one(q.periodo) ?? "") ? one(q.periodo)! : "all";
  const kind = ((KINDS as readonly string[]).includes(one(q.formato) ?? "") ? one(q.formato)! : "all") as Kind;

  const { live } = await getEdition();
  const newest = live[0]?.publishedAt;
  const cutoff = period !== "all" && newest ? new Date(Date.parse(`${newest}T00:00:00Z`) - (Number(period) - 1) * 86_400_000).toISOString().slice(0, 10) : null;
  const list = live.filter((a) => (!section || a.section === section) && (!cutoff || a.publishedAt >= cutoff) && (kind === "all" || kindOf(a) === kind));

  // Group by publication date, newest first.
  const days = new Map<string, EditionArticle[]>();
  for (const a of list) days.set(a.publishedAt, [...(days.get(a.publishedAt) ?? []), a]);
  const kindLabel = { news: t.portal.kindNews, analysis: t.portal.kindAnalysis, long: t.portal.kindLong };
  const filtered = Boolean(section || period !== "all" || kind !== "all");

  return (
    <div className="container page-portal">
      <header className="portal-head">
        <h1 className="portal-head__title">{t.portal.latest}</h1>
        <p className="portal-head__dek">{t.portal.latestIntro}</p>
      </header>

      <form className="filters" method="get" action={href.latest(locale)} aria-label={t.portal.filters}>
        <label className="filters__field">
          <span className="filters__label">{t.portal.filterSection}</span>
          <select name="editoria" defaultValue={section}>
            <option value="">{t.portal.kindAll}</option>
            {sections.map((s) => <option key={s.slug} value={s.slug}>{s.name[locale]}</option>)}
          </select>
        </label>
        <label className="filters__field">
          <span className="filters__label">{t.portal.filterPeriod}</span>
          <select name="periodo" defaultValue={period}>
            <option value="all">{t.portal.periodAll}</option>
            <option value="7">{t.portal.period7}</option>
            <option value="30">{t.portal.period30}</option>
          </select>
        </label>
        <label className="filters__field">
          <span className="filters__label">{t.portal.filterKind}</span>
          <select name="formato" defaultValue={kind}>
            <option value="all">{t.portal.kindAll}</option>
            <option value="news">{t.portal.kindNews}</option>
            <option value="analysis">{t.portal.kindAnalysis}</option>
            <option value="long">{t.portal.kindLong}</option>
          </select>
        </label>
        <button type="submit" className="button-outline filters__apply">{t.portal.apply}</button>
        {filtered ? <Link href={href.latest(locale)} className="filters__clear">{t.portal.clear}</Link> : null}
      </form>

      <p className="meta filters__count" role="status">{t.stories(list.length)}</p>

      {list.length === 0 ? <p className="empty-note">{t.portal.noResults}</p> : null}

      {[...days.entries()].map(([day, stories]) => (
        <section key={day} className="day" aria-labelledby={`day-${day}`}>
          <h2 id={`day-${day}`} className="day__date"><time dateTime={day}>{formatDate(day, locale, "full")}</time></h2>
          <ol className="day__list">
            {stories.map((a) => (
              <li key={a.slug} className={`entry${a.image ? " entry--photo" : ""}`}>
                <div className="entry__text">
                  <p className="entry__labels">
                    <SectionTag article={a} locale={locale} />
                    <span className="entry__kind">{kindLabel[kindOf(a)]}</span>
                  </p>
                  <h3 className="entry__title"><Link href={href.article(locale, a.slug)}>{a.title[locale]}</Link></h3>
                  <p className="entry__dek">{a.dek[locale]}</p>
                  <Meta article={a} locale={locale} t={t} date={false} />
                </div>
                {a.image ? (
                  <EditorialImage className="entry__photo" href={href.article(locale, a.slug)} image={a.image} locale={locale} ratio="4 / 3" sizes="(min-width: 48rem) 220px, 30vw" caption="none" />
                ) : null}
              </li>
            ))}
          </ol>
        </section>
      ))}
    </div>
  );
}
