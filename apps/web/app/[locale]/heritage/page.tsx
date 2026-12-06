import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { eras, isLocale, milestoneCategories, milestones } from "@hlj/content";
import { HeritageExplorer, type HeritageItem } from "@/components/HeritageExplorer";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/lib/dictionary";
import { formatPartialDate } from "@/lib/format";
import { SITE_URL, alternates, href } from "@/lib/site";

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
  }));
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
      <HeritageExplorer
        items={items}
        categories={usedCategories}
        eras={eras.map((e) => ({ id: e.id, label: e.label[locale] }))}
        labels={{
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
