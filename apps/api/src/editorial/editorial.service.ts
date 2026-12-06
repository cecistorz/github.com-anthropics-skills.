import { Inject, Injectable, NotFoundException } from "@nestjs/common";
import { parseBody, readingMinutes } from "@hlj/content";
import { and, asc, desc, eq, lt, lte, or, sql } from "drizzle-orm";
import type { Cursor } from "../common/validation.js";
import { encodeCursor } from "../common/validation.js";
import { DB, type Database } from "../database/database.module.js";
import { articleRevisions, articles, sections } from "../database/schema.js";

type Locale = "pt" | "en";

/** Only published articles whose publication time has passed are ever visible publicly. */
const isPublic = () => and(eq(articles.status, "published"), lte(articles.publishedAt, sql`now()`));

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
      publishedAt: row.publishedAt!.toISOString(), updatedAt: row.updatedAt.toISOString(),
      readingMinutes: readingMinutes(body),
      gated,
      blocks: gated ? null : parseBody(body),
      revisions: revisions.map((r) => ({ date: r.date, kind: r.kind, note: r.note[locale] })),
    };
  }
}
