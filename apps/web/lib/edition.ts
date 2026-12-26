import { cache } from "react";
import {
  ArticleImage, ArticleSource, LOCALES, articles as bundledArticles, frontPage as bundledFrontPage, parseBody, sectionBySlug,
  type Article, type Block, type Locale,
} from "@hlj/content";
import { z } from "zod";

/**
 * The edition: every public story and the front-page layout.
 *
 * With HLJ_API_ORIGIN set, it comes from the newsroom API (`/v1/feed`), cached and revalidated
 * every 5 minutes or immediately on a signed publication signal (see app/api/revalidate).
 * If the API is configured but unreachable, the error propagates: at build time the build fails
 * loudly; during revalidation Next keeps serving the last good pages. It never silently falls
 * back to stale bundled copy, which could resurrect a retracted story.
 * Without HLJ_API_ORIGIN, the launch edition bundled in @hlj/content is used (static mode).
 */

export type StorySource = { url: string; title: string; publisher: string; publishedDate: string | null };

export type EditionArticle = Article & {
  status: "published" | "retracted";
  /** "automated": written by the automated newsroom — disclosed to readers with its sources. */
  origin: "newsroom" | "automated";
  sources: StorySource[];
  /** Body withheld by the server (retracted, or members-only without entitlement). */
  withheld: boolean;
};

export type FrontPageLayout = {
  cover: EditionArticle;
  leads: EditionArticle[];
  opinion: EditionArticle;
  obsidian: EditionArticle[];
  longread: EditionArticle;
  quiet: EditionArticle[];
};

export type Edition = {
  source: "api" | "bundled";
  /** Every story with a public URL, retracted ones included, newest first. */
  all: EditionArticle[];
  /** Live stories only (not retracted), newest first. */
  live: EditionArticle[];
  bySlug: Map<string, EditionArticle>;
  frontPage: FrontPageLayout;
};

export const EDITION_TAG = "edition";
export const REVALIDATE_SECONDS = 300;

const Slug = z.string().regex(/^[a-z0-9-]+$/);
const FeedArticle = ArticleSource.omit({ body: true, revisions: true }).extend({
  status: z.enum(["published", "retracted"]),
  body: z.object({ pt: z.string(), en: z.string() }).nullable(),
  readingMinutes: z.object({ pt: z.number(), en: z.number() }),
  revisions: ArticleSource.shape.revisions.element.array(),
  // The API sends null for stories presented typographically.
  image: ArticleImage.nullish().transform((v) => v ?? undefined),
  origin: z.enum(["newsroom", "automated"]).default("newsroom"),
  sources: z.array(z.object({
    // Only http(s) links are ever rendered as hrefs.
    url: z.string().url().refine((u) => u.startsWith("https://") || u.startsWith("http://")),
    title: z.string(),
    publisher: z.string(),
    publishedDate: z.string().nullable(),
  })).default([]),
});
const Feed = z.object({
  generatedAt: z.string(),
  frontPage: z.object({
    cover: Slug.nullable(),
    leads: z.array(Slug.nullable()),
    opinion: Slug.nullable(),
    obsidian: z.array(Slug.nullable()),
    longread: Slug.nullable(),
    quiet: z.array(Slug.nullable()),
  }),
  articles: z.array(FeedArticle),
});
const FeedEnvelope = Feed.extend({ articles: z.array(z.unknown()) });

const emptyBlocks = (): Record<Locale, Block[]> => ({ pt: [], en: [] });

function fromFeed(a: z.infer<typeof FeedArticle>): EditionArticle {
  const withheld = a.body === null;
  const body = a.body ?? { pt: "", en: "" };
  return {
    ...a,
    body,
    withheld,
    blocks: withheld ? emptyBlocks() : (Object.fromEntries(LOCALES.map((l) => [l, parseBody(body[l])])) as Record<Locale, Block[]>),
  };
}

async function fromApi(origin: string): Promise<Edition> {
  const res = await fetch(`${origin.replace(/\/$/, "")}/v1/feed`, {
    next: { revalidate: REVALIDATE_SECONDS, tags: [EDITION_TAG] },
    headers: { accept: "application/json" },
    signal: AbortSignal.timeout(8_000),
  });
  if (!res.ok) throw new Error(`Edition feed unavailable (HTTP ${res.status})`);
  const raw = FeedEnvelope.parse(await res.json());
  // Validate story by story: one malformed record is skipped and reported, never the whole edition.
  const all: EditionArticle[] = [];
  for (const item of raw.articles) {
    const parsed = FeedArticle.safeParse(item);
    if (parsed.success && sectionBySlug.has(parsed.data.section)) all.push(fromFeed(parsed.data));
    else console.error("edition: skipped invalid story", { slug: (item as { slug?: unknown })?.slug, issues: parsed.success ? ["unknown section"] : parsed.error.issues.map((i) => i.path.join(".")) });
  }
  const feed = raw;
  return assemble("api", all, feed.frontPage);
}

function fromBundle(): Edition {
  const all = [...bundledArticles]
    .sort((a, b) => b.publishedAt.localeCompare(a.publishedAt) || a.slug.localeCompare(b.slug))
    .map((a) => ({ ...a, status: "published" as const, withheld: false, origin: "newsroom" as const, sources: [] }));
  return assemble("bundled", all, bundledFrontPage);
}

type Layout = { cover: string | null; leads: readonly (string | null)[]; opinion: string | null; obsidian: readonly (string | null)[]; longread: string | null; quiet: readonly (string | null)[] };

function assemble(source: Edition["source"], all: EditionArticle[], layout: Layout): Edition {
  const live = all.filter((a) => a.status === "published");
  const bySlug = new Map(all.map((a) => [a.slug, a]));
  // Resolve slots defensively: a missing or retracted slot falls back to the latest unused story.
  const used = new Set<string>();
  const pick = (slug: string | null): EditionArticle => {
    let a = slug ? bySlug.get(slug) : undefined;
    if (!a || a.status !== "published" || used.has(a.slug)) a = live.find((x) => !used.has(x.slug));
    if (!a) throw new Error("The edition has too few published stories to fill the front page");
    used.add(a.slug);
    return a;
  };
  const frontPage: FrontPageLayout = {
    cover: pick(layout.cover),
    leads: [0, 1, 2].map((i) => pick(layout.leads[i] ?? null)),
    opinion: pick(layout.opinion),
    obsidian: [0, 1].map((i) => pick(layout.obsidian[i] ?? null)),
    longread: pick(layout.longread),
    quiet: [0, 1].map((i) => pick(layout.quiet[i] ?? null)),
  };
  return { source, all, live, bySlug, frontPage };
}

/** Memoised per request; the underlying fetch is cached across requests by Next. */
export const getEdition = cache(async (): Promise<Edition> => {
  const origin = process.env.HLJ_API_ORIGIN;
  return origin ? fromApi(origin) : fromBundle();
});

export function inSection(edition: Edition, section: string): EditionArticle[] {
  return edition.live.filter((a) => a.section === section);
}

export function related(edition: Edition, article: EditionArticle, limit = 3): EditionArticle[] {
  const atmosphere = sectionBySlug.get(article.section)?.atmosphere;
  const score = (b: EditionArticle) =>
    (b.section === article.section ? 3 : 0) +
    b.tags.filter((t) => article.tags.includes(t)).length +
    (sectionBySlug.get(b.section)?.atmosphere === atmosphere ? 1 : 0);
  return edition.live
    .filter((b) => b.slug !== article.slug)
    .map((b) => ({ b, s: score(b) }))
    .sort((x, y) => y.s - x.s || x.b.slug.localeCompare(y.b.slug))
    .slice(0, limit)
    .map((x) => x.b);
}
