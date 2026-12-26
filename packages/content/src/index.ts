import { z } from "zod";
import { articles as launchArticles, frontPage } from "./articles.js";
import { deskArticles } from "./articles-desk.js";
import { evergreenArticles } from "./articles-evergreen.js";
import { sportArticles } from "./articles-sport.js";
import { worldArticles } from "./articles-world.js";
import { calendarKinds, societyCalendar, programmes } from "./calendar.js";
import { parseBody, readingMinutes, type Block } from "./markup.js";
import { eras, milestoneCategories, milestones as milestoneSources } from "./milestones.js";
import { storyImages } from "./images.js";
import { sectionBySlug, sections } from "./sections.js";
import { ArticleSource, CalendarEntry, LOCALES, Milestone, Section, type Locale } from "./types.js";

export * from "./types.js";
export { parseBody, readingMinutes, slugify, type Block } from "./markup.js";
export { sections, sectionBySlug, frontPage, societyCalendar, calendarKinds, programmes, milestoneCategories, eras, storyImages };

export type Article = z.output<typeof ArticleSource> & {
  readingMinutes: Record<Locale, number>;
  blocks: Record<Locale, Block[]>;
};

/** Validate every record at load time: a malformed entry fails the build, never the reader. */
/** Launch stories, each with its licensed lead image when one is pertinent (see images.ts). */
const articleSources = [...launchArticles, ...evergreenArticles, ...worldArticles, ...sportArticles, ...deskArticles].map((a) => (storyImages[a.slug] ? { ...a, image: storyImages[a.slug] } : a));

function load(): { articles: Article[]; milestones: Milestone[] } {
  z.array(Section).parse(sections);
  z.array(CalendarEntry).parse(societyCalendar);
  const parsed = z.array(ArticleSource).parse(articleSources);
  const slugs = new Set<string>();
  for (const a of parsed) {
    if (slugs.has(a.slug)) throw new Error(`Duplicate article slug: ${a.slug}`);
    slugs.add(a.slug);
    if (!sectionBySlug.has(a.section)) throw new Error(`Unknown section "${a.section}" in ${a.slug}`);
  }
  for (const c of societyCalendar) {
    if (c.story && !slugs.has(c.story)) throw new Error(`Calendar entry ${c.id} links to unknown story ${c.story}`);
  }
  const articles: Article[] = parsed.map((a) => ({
    ...a,
    readingMinutes: Object.fromEntries(LOCALES.map((l) => [l, readingMinutes(a.body[l])])) as Record<Locale, number>,
    blocks: Object.fromEntries(LOCALES.map((l) => [l, parseBody(a.body[l])])) as Record<Locale, Block[]>,
  }));
  const ms = z
    .array(Milestone)
    .parse(milestoneSources)
    .sort((a, b) => (a.date ?? String(a.year)).localeCompare(b.date ?? String(b.year)) || a.year - b.year);
  return { articles, milestones: ms };
}

const data = load();
export const articles = data.articles;
export const milestones = data.milestones;
export const articleBySlug = new Map(articles.map((a) => [a.slug, a]));

export function articlesInSection(slug: string): Article[] {
  return articles.filter((a) => a.section === slug);
}

export function relatedArticles(article: Article, limit = 3): Article[] {
  const score = (b: Article) =>
    (b.section === article.section ? 3 : 0) +
    b.tags.filter((t) => article.tags.includes(t)).length +
    (sectionBySlug.get(b.section)?.atmosphere === sectionBySlug.get(article.section)?.atmosphere ? 1 : 0);
  return articles
    .filter((b) => b.slug !== article.slug)
    .map((b) => ({ b, s: score(b) }))
    .sort((x, y) => y.s - x.s || x.b.slug.localeCompare(y.b.slug))
    .slice(0, limit)
    .map((x) => x.b);
}

export function isLocale(value: string | undefined): value is Locale {
  return value === "pt" || value === "en";
}
