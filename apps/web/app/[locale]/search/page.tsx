import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, milestoneCategories, milestones, sectionBySlug } from "@hlj/content";
import { fold } from "@/lib/fold";
import { SearchIndex, type SearchMilestone, type SearchStory } from "@/components/SearchIndex";
import { getEdition } from "@/lib/edition";
import { getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { alternates, href } from "@/lib/site";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

export async function generateMetadata({ params }: PageProps<"/[locale]/search">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  // A utility page: reachable and followable, but not a search-engine landing page.
  return { title: t.search.title, description: t.search.intro, alternates: alternates(locale, href.search), robots: { index: false, follow: true } };
}

export default async function SearchPage({ params }: PageProps<"/[locale]/search">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const { live } = await getEdition();
  const categoryLabel = new Map(Object.entries(milestoneCategories).map(([id, label]) => [id, label[locale]]));

  const stories: SearchStory[] = live.map((a) => {
    const kicker = sectionBySlug.get(a.section)?.kicker[locale] ?? "";
    return {
      kind: "story",
      href: href.article(locale, a.slug),
      kicker,
      title: a.title[locale],
      dek: a.dek[locale],
      date: formatDate(a.publishedAt, locale),
      haystack: fold([a.title[locale], a.dek[locale], kicker, a.tags.join(" ")].join(" ")),
    };
  });
  const items: SearchMilestone[] = [...milestones]
    .sort((a, b) => a.year - b.year)
    .map((m) => {
      const category = categoryLabel.get(m.category) ?? m.category;
      return {
        kind: "milestone",
        href: `${href.heritage(locale)}#${m.id}`,
        year: m.year,
        category,
        title: m.title[locale],
        text: m.text[locale],
        haystack: fold([String(m.year), m.title[locale], m.text[locale], m.place[locale], category].join(" ")),
      };
    });

  return (
    <div className="page-shell search-page">
      <header className="page-head">
        <p className="label label--accent">{t.search.kicker}</p>
        <h1 className="page-title page-title--display">{t.search.title}</h1>
        <p className="page-intro">{t.search.intro}</p>
      </header>
      <SearchIndex
        stories={stories}
        milestones={items}
        labels={{
          label: t.search.label,
          placeholder: t.search.placeholder,
          stories: t.search.stories,
          milestones: t.search.milestones,
          allStories: t.search.allStories,
          none: t.search.none,
          results: Array.from({ length: stories.length + items.length + 1 }, (_, n) => t.search.results(n)),
        }}
      />
    </div>
  );
}
