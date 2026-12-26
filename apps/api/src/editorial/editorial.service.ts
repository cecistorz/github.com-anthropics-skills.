import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { frontPage as defaultFrontPage, parseBody, readingMinutes } from "@hlj/content";
import { and, asc, desc, eq, inArray, isNotNull, lt, lte, or, sql } from "drizzle-orm";
import type { Cursor } from "../common/validation.js";
import { encodeCursor } from "../common/validation.js";
import { DB, type Database } from "../database/database.module.js";
import { articleRevisions, articles, frontPageSlots, sections } from "../database/schema.js";

type Locale = "pt" | "en";

/**
 * Only published articles — or scheduled ones whose time has come — are ever visible publicly.
 * A scheduled story therefore goes live at its exact time without a background job.
 */
const isPublic = () => and(inArray(articles.status, ["published", "scheduled"]), lte(articles.publishedAt, sql`now()`));
/** Retracted stories that had been public keep their URL, with a retraction notice and no body. */
const isRetractedPublic = () => and(eq(articles.status, "retracted"), isNotNull(articles.publishedAt), lte(articles.publishedAt, sql`now()`));

const SLOT_ORDER = ["cover", "lead-1", "lead-2", "lead-3", "opinion", "obsidian-1", "obsidian-2", "longread", "quiet-1", "quiet-2"] as const;
const DEFAULT_SLOTS: Record<(typeof SLOT_ORDER)[number], string> = {
  cover: defaultFrontPage.cover,
  "lead-1": defaultFrontPage.leads[0], "lead-2": defaultFrontPage.leads[1], "lead-3": defaultFrontPage.leads[2],
  opinion: defaultFrontPage.opinion,
  "obsidian-1": defaultFrontPage.obsidian[0], "obsidian-2": defaultFrontPage.obsidian[1],
  longread: defaultFrontPage.longread,
  "quiet-1": defaultFrontPage.quiet[0], "quiet-2": defaultFrontPage.quiet[1],
};

@Injectable()
export class EditorialService {
  constructor(@Inject(DB) private readonly db: Database) {}

  async listSections(locale: Locale) {
    const rows = await this.db.select().from(sections).orderBy(asc(sections.number));
    return rows.map((s) => ({ slug: s.slug, number: s.number, atmosphere: s.atmosphere, name: s.name[locale], kicker: s.kicker[locale], description: s.description[locale], inNavigation: s.inNavigation }));
  }

  async listArticles(q: { locale: Locale; section?: string; limit: number; cursor?: Cursor }) {
    const conditions = [isPublic()];
    if (q.section) conditions.push(eq(articles.sectionSlug, q.section));
    if (q.cursor) {
      const p = new Date(q.cursor.p);
      conditions.push(or(lt(articles.publishedAt, p), and(eq(articles.publishedAt, p), lt(articles.id, q.cursor.i)))!);
    }
    const rows = await this.db
      .select({ id: articles.id, slug: articles.slug, section: articles.sectionSlug, template: articles.template, access: articles.access, title: articles.title, dek: articles.dek, byline: articles.byline, plate: articles.plate, publishedAt: articles.publishedAt, updatedAt: articles.updatedAt })
      .from(articles)
      .where(and(...conditions))
      .orderBy(desc(articles.publishedAt), desc(articles.id))
      .limit(q.limit + 1);
    const page = rows.slice(0, q.limit);
    const last = page[page.length - 1];
    return {
      data: page.map((r) => ({
        slug: r.slug, section: r.section, template: r.template, access: r.access,
        title: r.title[q.locale], dek: r.dek[q.locale], byline: r.byline[q.locale],
        plate: { motif: r.plate.motif, tone: r.plate.tone, caption: r.plate.caption[q.locale] },
        publishedAt: r.publishedAt!.toISOString(), updatedAt: r.updatedAt.toISOString(),
      })),
      nextCursor: rows.length > q.limit && last ? encodeCursor({ p: last.publishedAt!.toISOString(), i: last.id }) : null,
    };
  }

  /**
   * Members-only bodies are withheld on the server. Until authenticated entitlements exist
   * (Level II), no request is entitled, so gated articles return metadata only.
   */
  async getArticle(slug: string, locale: Locale, entitled = false) {
    const [row] = await this.db.select().from(articles).where(and(eq(articles.slug, slug), isPublic())).limit(1);
    if (!row) throw new NotFoundException({ error: "not_found" });
    const revisions = await this.db
      .select({ date: articleRevisions.date, kind: articleRevisions.kind, note: articleRevisions.note })
      .from(articleRevisions)
      .where(eq(articleRevisions.articleId, row.id))
      .orderBy(asc(articleRevisions.date), asc(articleRevisions.id));
    const gated = row.access === "members" && !entitled;
    const body = row.body[locale];
    return {
      slug: row.slug, section: row.sectionSlug, template: row.template, access: row.access,
      title: row.title[locale], dek: row.dek[locale], byline: row.byline[locale],
      plate: { motif: row.plate.motif, tone: row.plate.tone, caption: row.plate.caption[locale] },
      tags: row.tags,
      origin: row.origin, sources: row.sources,
      image: row.image ? { ...row.image, alt: row.image.alt[locale], caption: row.image.caption[locale], license: row.image.license[locale] } : null,
      publishedAt: row.publishedAt!.toISOString(), updatedAt: row.updatedAt.toISOString(),
      readingMinutes: readingMinutes(body),
      gated,
      blocks: gated ? null : parseBody(body),
      revisions: revisions.map((r) => ({ date: r.date, kind: r.kind, note: r.note[locale] })),
    };
  }

  /**
   * The whole public edition in one bilingual document, consumed by the website's
   * statically generated pages (revalidated on publication). Members-only bodies are withheld.
   */
  async feed() {
    const rows = await this.db.select().from(articles).where(or(isPublic(), isRetractedPublic())).orderBy(desc(articles.publishedAt), desc(articles.id));
    const ids = rows.map((r) => r.id);
    const revisions = ids.length
      ? await this.db.select().from(articleRevisions).where(inArray(articleRevisions.articleId, ids)).orderBy(asc(articleRevisions.date), asc(articleRevisions.id))
      : [];
    const byArticle = new Map<string, { date: string; kind: string; note: { pt: string; en: string } }[]>();
    for (const r of revisions) {
      const list = byArticle.get(r.articleId) ?? [];
      list.push({ date: r.date, kind: r.kind, note: r.note });
      byArticle.set(r.articleId, list);
    }
    const live = rows.filter((r) => r.status !== "retracted");
    const liveSlugs = new Set(live.map((r) => r.slug));
    const slotRows = await this.db.select({ slot: frontPageSlots.slot, slug: articles.slug }).from(frontPageSlots).leftJoin(articles, eq(articles.id, frontPageSlots.articleId));
    const curated = new Map(slotRows.filter((r) => r.slug && liveSlugs.has(r.slug)).map((r) => [r.slot, r.slug!]));
    // Resolve every slot: curated choice, else the launch layout, else the most recent unused story.
    const used = new Set<string>(curated.values());
    const resolved: Record<string, string | null> = {};
    for (const slot of SLOT_ORDER) {
      let slug = curated.get(slot) ?? null;
      if (!slug && liveSlugs.has(DEFAULT_SLOTS[slot]) && !used.has(DEFAULT_SLOTS[slot])) slug = DEFAULT_SLOTS[slot];
      if (!slug) slug = live.find((r) => !used.has(r.slug))?.slug ?? null;
      if (slug) used.add(slug);
      resolved[slot] = slug;
    }
    return {
      generatedAt: new Date().toISOString(),
      frontPage: {
        cover: resolved.cover,
        leads: [resolved["lead-1"], resolved["lead-2"], resolved["lead-3"]],
        opinion: resolved.opinion,
        obsidian: [resolved["obsidian-1"], resolved["obsidian-2"]],
        longread: resolved.longread,
        quiet: [resolved["quiet-1"], resolved["quiet-2"]],
      },
      articles: rows.map((r) => {
        const retracted = r.status === "retracted";
        const withheld = retracted || r.access === "members";
        return {
          slug: r.slug, section: r.sectionSlug, template: r.template, access: r.access,
          status: retracted ? "retracted" : "published",
          title: r.title, dek: r.dek, byline: r.byline, plate: r.plate, tags: r.tags,
          origin: r.origin, sources: r.sources, image: r.image ?? null,
          publishedAt: r.publishedAt!.toISOString().slice(0, 10),
          updatedAt: r.updatedAt.toISOString().slice(0, 10),
          readingMinutes: { pt: readingMinutes(r.body.pt), en: readingMinutes(r.body.en) },
          body: withheld ? null : r.body,
          revisions: byArticle.get(r.id) ?? [],
        };
      }),
    };
  }
}
