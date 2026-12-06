import { BadRequestException, Inject, Injectable } from "@nestjs/common";
import { and, eq, inArray, lte, or, sql } from "drizzle-orm";
import { DB, type Database } from "../database/database.module.js";
import { articles, frontPageSlots } from "../database/schema.js";
import { AuditService } from "./audit.service.js";
import type { StudioContext } from "./auth.service.js";
import { RevalidationService } from "./revalidation.service.js";

/** The editorial grid of the front page. Order matters: it is the layout's reading order. */
export const SLOTS = ["cover", "lead-1", "lead-2", "lead-3", "opinion", "obsidian-1", "obsidian-2", "longread", "quiet-1", "quiet-2"] as const;
export type Slot = (typeof SLOTS)[number];

export const isPublicNow = () =>
  and(or(eq(articles.status, "published"), eq(articles.status, "scheduled")), lte(articles.publishedAt, sql`now()`));

@Injectable()
export class FrontPageService {
  constructor(
    @Inject(DB) private readonly db: Database,
    @Inject(AuditService) private readonly audit: AuditService,
    @Inject(RevalidationService) private readonly revalidation: RevalidationService,
  ) {}

  /** Current assignments as slot → slug (null when the slot falls back to the latest stories). */
  async get(): Promise<Record<Slot, string | null>> {
    const rows = await this.db
      .select({ slot: frontPageSlots.slot, slug: articles.slug })
      .from(frontPageSlots)
      .leftJoin(articles, and(eq(articles.id, frontPageSlots.articleId), isPublicNow()));
    const out = Object.fromEntries(SLOTS.map((s) => [s, null])) as Record<Slot, string | null>;
    for (const r of rows) if ((SLOTS as readonly string[]).includes(r.slot)) out[r.slot as Slot] = r.slug ?? null;
    return out;
  }

  async set(assignments: Partial<Record<Slot, string | null>>, ctx: StudioContext) {
    const slugs = Object.values(assignments).filter((s): s is string => Boolean(s));
    if (new Set(slugs).size !== slugs.length) throw new BadRequestException({ error: "duplicate_story", message: "A story can occupy only one slot." });
    const found = slugs.length
      ? await this.db.select({ id: articles.id, slug: articles.slug }).from(articles).where(and(inArray(articles.slug, slugs), isPublicNow()))
      : [];
    const bySlug = new Map(found.map((f) => [f.slug, f.id]));
    const missing = slugs.filter((s) => !bySlug.has(s));
    if (missing.length) throw new BadRequestException({ error: "not_public", slugs: missing, message: "Only published stories can be placed on the front page." });
    await this.db.transaction(async (tx) => {
      for (const [slot, slug] of Object.entries(assignments) as [Slot, string | null][]) {
        const articleId = slug ? bySlug.get(slug)! : null;
        await tx.insert(frontPageSlots).values({ slot, articleId, updatedBy: ctx.user.id })
          .onConflictDoUpdate({ target: frontPageSlots.slot, set: { articleId, updatedBy: ctx.user.id, updatedAt: new Date() } });
      }
      await this.audit.record({ actorId: ctx.user.id, action: "frontpage.updated", targetType: "frontpage", detail: { assignments } }, tx);
    });
    this.revalidation.notify({ frontPage: true, reason: "frontpage.updated" });
    return this.get();
  }
}
