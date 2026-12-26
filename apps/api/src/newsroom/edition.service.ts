import { frontPage as launchFrontPage } from "@hlj/content";
import { and, desc, eq, inArray, isNull, lt, lte, or, sql } from "drizzle-orm";
import type { Env } from "../config/env.js";
import type { Database } from "../database/database.module.js";
import { articleRevisions, articleVersions, articles, frontPageSlots, newsroomEditions, type StoryImage, type StorySource } from "../database/schema.js";
import type { AuditService } from "../studio/audit.service.js";
import type { RevalidationService } from "../studio/revalidation.service.js";
import { zonedInstant } from "./clock.js";
import { dossierProblems, draftProblems, groundDossier, hostOf, storySlug } from "./checks.js";
import type { Dossier, Draft, Usage } from "./contracts.js";
import { domainById, domainFor } from "./domains.js";
import type { NewsroomModel } from "./model.js";
import type { PictureDesk } from "./pictures.js";

export const MAX_GENERATION_ATTEMPTS = 3;
/** A failed attempt is retried after this pause (sources may update; transient API errors pass). */
export const RETRY_AFTER_MS = 20 * 60_000;
const LEASE_MS = 45 * 60_000;
/** Drafts per attempt: the first plus up to two revisions requested by the checks. */
const MAX_DRAFTS = 3;

export const AUTOMATED_BYLINE = {
  pt: "Redação automatizada do High Luxury Journal",
  en: "High Luxury Journal automated newsroom",
};

type Edition = typeof newsroomEditions.$inferSelect;

export class NewsroomFailure extends Error {
  constructor(message: string, readonly report: Record<string, unknown> = {}) { super(message); }
}

export type Logger = { log: (o: object) => void; warn: (o: object) => void; error: (o: object) => void };

/**
 * The daily automated story: research → fact sheet → original bilingual draft → deterministic
 * checks → independent fact check → (revise) → publication scheduled for the edition time.
 * Nothing is published unless every check passes; a failed day publishes nothing.
 */
export class EditionService {
  constructor(
    private readonly db: Database,
    private readonly env: Env,
    private readonly model: NewsroomModel,
    private readonly audit: AuditService,
    private readonly revalidation: RevalidationService,
    private readonly logger: Logger,
    /** Optional picture desk; without it (or when it finds nothing) the story is typographic. */
    private readonly pictures?: PictureDesk,
  ) {}

  /** Find a licensed picture for an approved story. Never throws; never blocks publication. */
  async illustrate(dossier: Dossier, draft: Draft, usage: Usage[]) {
    if (!this.pictures) return { image: null, report: { skipped: "picture desk disabled" } };
    return this.pictures.find({ title: draft.title.en, dek: draft.dek.en, facts: dossier.facts.map((f) => f.claim).slice(0, 12) }, usage);
  }

  publishAtFor(editionDate: string): Date {
    return zonedInstant(editionDate, this.env.NEWSROOM_PUBLISH_TIME, this.env.NEWSROOM_TIMEZONE);
  }

  /** Create the day's edition row if missing (idempotent across workers). */
  async ensureEdition(editionDate: string): Promise<Edition> {
    await this.db
      .insert(newsroomEditions)
      .values({ editionDate, domain: domainFor(editionDate).id, publishAt: this.publishAtFor(editionDate) })
      .onConflictDoNothing({ target: newsroomEditions.editionDate });
    const [row] = await this.db.select().from(newsroomEditions).where(eq(newsroomEditions.editionDate, editionDate)).limit(1);
    return row!;
  }

  /** Take the generation lease, or return null when another worker holds it / nothing is due. */
  private async lease(id: string, now: Date): Promise<Edition | null> {
    const [row] = await this.db
      .update(newsroomEditions)
      .set({ status: "generating", attempts: sql`${newsroomEditions.attempts} + 1`, lockedUntil: new Date(now.getTime() + LEASE_MS), updatedAt: now })
      .where(and(
        eq(newsroomEditions.id, id),
        lt(newsroomEditions.attempts, MAX_GENERATION_ATTEMPTS),
        or(
          eq(newsroomEditions.status, "pending"),
          and(eq(newsroomEditions.status, "failed"), isNull(newsroomEditions.articleId), lte(newsroomEditions.updatedAt, new Date(now.getTime() - RETRY_AFTER_MS))),
          // A worker that crashed mid-generation leaves an expired lease behind.
          and(eq(newsroomEditions.status, "generating"), lt(newsroomEditions.lockedUntil, now)),
        ),
      ))
      .returning();
    return row ?? null;
  }

  /** Run generation for `editionDate` if it is due and not already done. Returns the final edition state. */
  async generate(editionDate: string, now = new Date()): Promise<Edition | null> {
    const existing = await this.ensureEdition(editionDate);
    const edition = await this.lease(existing.id, now);
    if (!edition) return null;
    const usage: Usage[] = [];
    try {
      const { dossier, draft, report } = await this.produce(edition, usage);
      const picture = await this.illustrate(dossier, draft, usage);
      return await this.persist(edition, dossier, draft, picture.image, { ...report, picture: picture.report, usage }, now);
    } catch (err) {
      const message = (err instanceof Error ? err.message : String(err)).slice(0, 2000);
      const report = { ...(err instanceof NewsroomFailure ? err.report : {}), usage };
      const [failed] = await this.db
        .update(newsroomEditions)
        // The retry pause counts from the start of this attempt (the scheduler clock).
        .set({ status: "failed", lastError: message, report, lockedUntil: null, updatedAt: now })
        .where(eq(newsroomEditions.id, edition.id))
        .returning();
      await this.audit.record({ actorId: null, action: "newsroom.attempt_failed", targetType: "newsroom_edition", targetId: edition.id, detail: { editionDate, attempt: edition.attempts, error: message.slice(0, 300) } });
      this.logger.warn({ msg: "newsroom_attempt_failed", editionDate, attempt: edition.attempts, error: message });
      return failed ?? null;
    }
  }

  private async recentHeadlines(): Promise<string[]> {
    const rows = await this.db
      .select({ title: articles.title })
      .from(articles)
      .where(eq(articles.origin, "automated"))
      .orderBy(desc(articles.createdAt))
      .limit(40);
    return rows.map((r) => r.title.en);
  }

  /** The editorial pipeline, without side effects on the database. Also used by the dry run. */
  async produce(edition: { editionDate: string; domain: string }, usage: Usage[]) {
    const domain = domainById(edition.domain) ?? domainFor(edition.editionDate);
    const recentHeadlines = await this.recentHeadlines();
    const reported = await this.model.report({ editionDate: edition.editionDate, domain, recentHeadlines, maxAgeDays: this.env.NEWSROOM_MAX_AGE_DAYS });
    usage.push(...reported.usage);
    const { dossier, dropped } = groundDossier(reported.dossier, reported.evidence);
    const report: Record<string, unknown> = {
      domain: dossier.domain, topic: dossier.topic, eventDate: dossier.eventDate,
      facts: dossier.facts.length, droppedUngroundedFacts: dropped,
      sources: dossier.sources.map((s) => hostOf(s.url)),
    };
    const problems = dossierProblems(dossier, edition.editionDate, this.env.NEWSROOM_MAX_AGE_DAYS);
    if (problems.length) throw new NewsroomFailure(`reporting: ${problems.join(", ")}`, report);

    let previous: { draft: Draft; problems: string[] } | undefined;
    const attempts: { problems: string[] }[] = [];
    for (let i = 0; i < MAX_DRAFTS; i++) {
      const written = await this.model.write({ editionDate: edition.editionDate, dossier, recentHeadlines, revise: previous });
      usage.push(...written.usage);
      const draft = written.draft;
      // Deterministic checks first (cheap); the model fact check only for drafts that pass them.
      let found = draftProblems(draft, reported.evidence);
      if (!found.length) {
        const checked = await this.model.verify({ dossier, evidence: reported.evidence, draft });
        usage.push(...checked.usage);
        if (checked.verdict.verdict === "approve" && checked.verdict.problems.length === 0) {
          return { dossier, draft, report: { ...report, drafts: i + 1, rejectedDrafts: attempts } };
        }
        found = checked.verdict.problems.map((p) => `${p.language}: “${p.excerpt}” — ${p.reason}`);
        if (!found.length) found = ["fact-checker rejected the draft without listing problems"];
      }
      attempts.push({ problems: found.slice(0, 10) });
      previous = { draft, problems: found };
    }
    throw new NewsroomFailure("fact check: no draft passed after revisions", { ...report, rejectedDrafts: attempts });
  }

  private async persist(edition: Edition, dossier: Dossier, draft: Draft, image: StoryImage | null, report: Record<string, unknown>, now: Date): Promise<Edition> {
    // Publication at the edition time; if research ran late, publish now.
    const publishedAt = edition.publishAt.getTime() > now.getTime() ? edition.publishAt : now;
    const sources: StorySource[] = dossier.sources.map((s) => ({
      url: s.url, title: s.title, publisher: s.publisher, publishedDate: /^\d{4}-\d{2}-\d{2}$/.test(s.publishedDate) ? s.publishedDate : null,
    }));
    const tags = [...new Set(draft.tags.map((t) => t.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "")).filter((t) => t.length > 0 && t.length <= 40))].slice(0, 6);
    const result = await this.db.transaction(async (tx) => {
      let slug = storySlug(draft.title.en, edition.editionDate);
      for (let n = 2; (await tx.select({ id: articles.id }).from(articles).where(eq(articles.slug, slug)).limit(1)).length; n++) {
        slug = `${storySlug(draft.title.en, edition.editionDate)}-${n}`;
      }
      const [article] = await tx.insert(articles).values({
        slug, sectionSlug: draft.section, template: "feature", access: "open",
        status: publishedAt === now ? "published" : "scheduled",
        title: draft.title, dek: draft.dek, byline: AUTOMATED_BYLINE, body: draft.body, plate: draft.plate, tags,
        origin: "automated", sources, image, publishedAt, createdBy: null, updatedBy: null,
      }).returning();
      await tx.insert(articleVersions).values({ articleId: article!.id, version: 1, snapshot: { ...draft, slug, sources, image, origin: "automated" }, authorId: null, note: "newsroom:generated" });
      await tx.insert(articleRevisions).values({
        articleId: article!.id, date: edition.editionDate, kind: "published",
        note: { pt: "Publicado pela redação automatizada, após checagem automática de fatos.", en: "Published by the automated newsroom after an automated fact check." },
      });
      const [ready] = await tx.update(newsroomEditions)
        .set({ status: "ready", articleId: article!.id, domain: dossier.domain, report, lastError: null, lockedUntil: null, generatedAt: new Date(), updatedAt: new Date() })
        .where(eq(newsroomEditions.id, edition.id))
        .returning();
      await this.audit.record({ actorId: null, action: "newsroom.story_scheduled", targetType: "article", targetId: article!.id, detail: { slug, editionDate: edition.editionDate, publishedAt: publishedAt.toISOString(), sources: sources.length } }, tx);
      return { ready: ready!, slug };
    });
    this.logger.log({ msg: "newsroom_story_ready", editionDate: edition.editionDate, slug: result.slug, publishAt: publishedAt.toISOString() });
    return result.ready;
  }

  /**
   * The daily story takes the cover; the previous cover and leads move down one place.
   * With nobody curating by hand, the front page follows the daily news.
   */
  private async rotateFrontPage(tx: Pick<Database, "select" | "insert">, articleId: string) {
    const order = ["cover", "lead-1", "lead-2", "lead-3"] as const;
    const defaults: Record<(typeof order)[number], string> = {
      cover: launchFrontPage.cover, "lead-1": launchFrontPage.leads[0], "lead-2": launchFrontPage.leads[1], "lead-3": launchFrontPage.leads[2],
    };
    const rows = await tx.select({ slot: frontPageSlots.slot, articleId: frontPageSlots.articleId }).from(frontPageSlots).where(inArray(frontPageSlots.slot, [...order]));
    const current = new Map(rows.map((r) => [r.slot, r.articleId]));
    const defaultIds = new Map(
      (await tx.select({ id: articles.id, slug: articles.slug }).from(articles).where(inArray(articles.slug, Object.values(defaults)))).map((r) => [r.slug, r.id]),
    );
    const effective = order.map((s) => current.get(s) ?? defaultIds.get(defaults[s]) ?? null);
    const next = [articleId, ...effective.slice(0, order.length - 1)];
    for (let i = 0; i < order.length; i++) {
      await tx.insert(frontPageSlots).values({ slot: order[i]!, articleId: next[i] ?? null, updatedAt: new Date(), updatedBy: null })
        .onConflictDoUpdate({ target: frontPageSlots.slot, set: { articleId: next[i] ?? null, updatedAt: new Date(), updatedBy: null } });
    }
  }

  /**
   * At publication time: the daily story takes the front page. Idempotent (a retry after a
   * crash does not rotate twice), and refused if the story was withdrawn in the meantime.
   */
  async goLive(editionId: string): Promise<{ slug: string } | null> {
    return this.db.transaction(async (tx) => {
      const [row] = await tx
        .select({ articleId: articles.id, slug: articles.slug, status: articles.status })
        .from(newsroomEditions)
        .innerJoin(articles, eq(articles.id, newsroomEditions.articleId))
        .where(eq(newsroomEditions.id, editionId))
        .for("update", { of: newsroomEditions })
        .limit(1);
      if (!row || !["scheduled", "published"].includes(row.status)) return null;
      const [cover] = await tx.select({ articleId: frontPageSlots.articleId }).from(frontPageSlots).where(eq(frontPageSlots.slot, "cover")).limit(1);
      if (cover?.articleId !== row.articleId) {
        await this.rotateFrontPage(tx, row.articleId);
        await this.audit.record({ actorId: null, action: "newsroom.front_page_rotated", targetType: "article", targetId: row.articleId, detail: { slug: row.slug } }, tx);
      }
      return { slug: row.slug };
    });
  }

  /** Editions whose story is ready and whose time has come, for the dispatcher. */
  async due(now: Date): Promise<Edition[]> {
    return this.db.select().from(newsroomEditions).where(and(
      inArray(newsroomEditions.status, ["ready", "dispatching"]),
      lte(newsroomEditions.publishAt, now),
      or(isNull(newsroomEditions.lockedUntil), lt(newsroomEditions.lockedUntil, now)),
    ));
  }

  notifySite(slug?: string) {
    this.revalidation.notify({ slugs: slug ? [slug] : [], frontPage: true, reason: "newsroom.daily_story" });
  }
}
