import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eras, isLocale, milestoneCategories, milestones } from "@hlj/content";
import Link from "next/link";
import { HeritageExplorer, type HeritageItem } from "@/components/HeritageExplorer";
import { getEdition } from "@/lib/edition";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/lib/dictionary";
import { formatPartialDate } from "@/lib/format";
import { SITE_URL, alternates, href } from "@/lib/site";

/** Re-rendered daily so "this month in history" follows the calendar. */
export const revalidate = 86400;

/** Milestones that have a full story in the journal. */
const STORIES: Record<string, string> = {
  "tourbillon-1801": "the-tourbillon-two-centuries-on",
  "worth-1858": "what-haute-couture-really-means",
  "chambre-syndicale-1868": "what-haute-couture-really-means",
  "sothebys-1744": "provenance-the-quiet-currency-of-the-auction-room",
  "americas-cup-1851": "the-oldest-trophy-in-international-sport",
  "orient-express-1883": "the-train-that-invented-the-journey",
  "michelin-star-1926": "a-star-is-earned",
  "villa-deste-1929": "the-concours-and-the-art-of-the-original",
  "pebble-beach-1950": "the-concours-and-the-art-of-the-original",
  "henokiens-1981": "the-centuries-club",
  "boucheron-1893": "place-vendome-the-octagon-of-light",
  "ritz-1898": "place-vendome-the-octagon-of-light",
  "concorde-1969": "concorde-the-three-hour-atlantic",
  "concorde-service-1976": "concorde-the-three-hour-atlantic",
  "concorde-retire-2003": "concorde-the-three-hour-atlantic",
  "faberge-1885": "faberge-and-the-imperial-eggs",
  "quattro-libri-1570": "palladio-and-the-idea-of-the-villa",
  "vicenza-unesco-1994": "palladio-and-the-idea-of-the-villa",
  "gospel-of-wealth-1889": "carnegie-and-the-gospel-of-wealth",
  "queen-charlotte-1780": "the-season-and-the-last-presentations",
  "presentations-end-1958": "the-season-and-the-last-presentations",
};
const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII"];

export async function generateMetadata({ params }: PageProps<"/[locale]/heritage">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.heritage.title, description: t.heritage.intro, alternates: alternates(locale, href.heritage) };
}

export default async function HeritagePage({ params }: PageProps<"/[locale]/heritage">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const eraOf = (year: number) => eras.find((e) => year >= e.from && year <= e.to)!.id;
  const edition = await getEdition();
  const storyOf = (id: string) => {
    const a = STORIES[id] ? edition.bySlug.get(STORIES[id]) : undefined;
    return a && a.status === "published" ? { href: href.article(locale, a.slug), title: a.title[locale] } : null;
  };
  const items: HeritageItem[] = milestones.map((m) => ({
    id: m.id,
    year: m.year,
    dateLabel: m.date && m.date.length > 4 ? formatPartialDate(m.date, locale) : null,
    category: m.category,
    categoryLabel: milestoneCategories[m.category][locale],
    place: m.place[locale],
    title: m.title[locale],
    text: m.text[locale],
    era: eraOf(m.year),
    story: storyOf(m.id),
  }));
  // Precisely dated milestones (month known) falling in the current month.
  const month = String(new Date().getUTCMonth() + 1).padStart(2, "0");
  const thisMonth = milestones.filter((m) => m.date && m.date.length >= 7 && m.date.slice(5, 7) === month);
  const firstYearOf = (id: string) => milestones.filter((m) => eraOf(m.year) === id).map((m) => m.year);
  const usedCategories = Object.entries(milestoneCategories)
    .filter(([id]) => items.some((m) => m.category === id))
    .map(([id, label]) => ({ id, label: label[locale] }));
  const first = items[0]!.year;
  const last = items[items.length - 1]!.year;

  return (
    <div className="heritage-page">
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: t.heritage.title,
        url: `${SITE_URL}${href.heritage(locale)}`,
        numberOfItems: items.length,
        itemListElement: items.map((m, i) => ({ "@type": "ListItem", position: i + 1, name: `${m.year} — ${m.title}`, url: `${SITE_URL}${href.heritage(locale)}#${m.id}` })),
      }} />
      <header className="heritage-head">
        <p className="label label--accent">{t.heritage.kicker}</p>
        <h1 className="page-title page-title--display">{t.heritage.title}</h1>
        <p className="heritage-head__span" aria-hidden="true"><span>{first}</span><span className="heritage-head__rule" /><span>{last}</span></p>
        <p className="page-intro">{t.heritage.intro}</p>
      </header>
      <section className="this-month" aria-labelledby="this-month-title">
        <h2 id="this-month-title" className="label label--accent">{t.heritage.thisMonth}</h2>
        {thisMonth.length ? (
          <ul className="this-month__list">
            {thisMonth.map((m) => (
              <li key={m.id}>
                <Link href={`#${m.id}`} className="this-month__item">
                  <span className="this-month__date">{m.date!.length > 7 ? formatPartialDate(m.date!, locale) : m.year}</span>
                  <span className="this-month__title">{m.title[locale]}</span>
                </Link>
              </li>
            ))}
          </ul>
        ) : <p className="this-month__none">{t.heritage.thisMonthNone}</p>}
      </section>
      <HeritageExplorer
        items={items}
        categories={usedCategories}
        eras={eras.map((e, i) => {
          const years = firstYearOf(e.id);
          return { id: e.id, label: e.label[locale], essay: e.essay[locale], numeral: NUMERALS[i] ?? String(i + 1), span: years.length ? `${Math.min(...years)}–${Math.max(...years)}` : "" };
        })}
        labels={{
          chapter: t.heritage.chapter,
          chapters: t.heritage.chapters,
          readStory: t.heritage.readStory,
          filterCategory: t.heritage.filterCategory,
          filterEra: t.heritage.filterEra,
          all: t.heritage.all,
          allEras: t.heritage.allEras,
          none: t.heritage.none,
          count: Array.from({ length: items.length + 1 }, (_, n) => t.heritage.count(n)),
        }}
      />
      <p className="method-note">{t.heritage.method}</p>
    </div>
  );
}
