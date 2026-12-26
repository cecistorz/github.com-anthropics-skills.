import { BadRequestException, ConflictException, ForbiddenException, Inject, Injectable, NotFoundException } from "@nestjs/common";
import { and, asc, count, desc, eq, ilike, or, sql } from "drizzle-orm";
import { DB, type Database } from "../database/database.module.js";
import { articleRevisions, articleVersions, articles, frontPageSlots, sections, users } from "../database/schema.js";
import { AuditService } from "./audit.service.js";
import type { StudioContext } from "./auth.service.js";
import { MFA_REQUIRED, can } from "./rbac.js";
import { RevalidationService } from "./revalidation.service.js";
import { type Action, type Status, STATUSES, allowedActions, completenessProblems, resolveTransition } from "./workflow.js";

type L10n = { pt: string; en: string };
type Plate = { motif: string; tone: string; caption: L10n };

export type ArticleDraft = {
  slug: string;
  section: string;
  template: "feature" | "longform" | "opinion";
  access: "open" | "members";
  title: L10n;
  dek: L10n;
  byline: L10n;
  body: L10n;
  plate: Plate;
  tags: string[];
};

export type ArticlePatch = Partial<ArticleDraft> & {
  expectedVersion: number;
  /** Required when editing a published story: what readers are told changed. */
  revision?: { kind: "updated" | "correction"; note: L10n };
};

type Row = typeof articles.$inferSelect;

const today = () => new Date().toISOString().slice(0, 10);

/** What readers can see now: published, or scheduled with its moment already past (no job flips the status). */
const isLive = (r: Row) => r.status === "published" || (r.status === "scheduled" && r.publishedAt !== null && r.publishedAt.getTime() <= Date.now());

const snapshotOf = (r: Row) => ({
  slug: r.slug, section: r.sectionSlug, template: r.template, access: r.access, status: r.status,
  title: r.title, dek: r.dek, byline: r.byline, body: r.body, plate: r.plate, tags: r.tags,
  publishedAt: r.publishedAt?.toISOString() ?? null,
});

const view = (r: Row) => ({
  id: r.id, ...snapshotOf(r), version: r.version,
  createdAt: r.createdAt.toISOString(), updatedAt: r.updatedAt.toISOString(),
  live: isLive(r),
  // A story already in front of readers is retracted with a notice, never quietly withdrawn.
  actions: allowedActions(r.status as Status).filter((a) => a !== "unschedule" || !isLive(r)),
});

@Injectable()
export class StudioArticlesService {
  constructor(
    @Inject(DB) private readonly db: Database,
    @Inject(AuditService) private readonly audit: AuditService,
    @Inject(RevalidationService) private readonly revalidation: RevalidationService,
  ) {}

  async list(q: { status?: Status; section?: string; q?: string; mine?: boolean; limit: number; offset: number }, ctx: StudioContext) {
    const conds = [];
    if (q.status) conds.push(eq(articles.status, q.status));
    if (q.section) conds.push(eq(articles.sectionSlug, q.section));
    if (q.mine) conds.push(eq(articles.createdBy, ctx.user.id));
    if (q.q) {
      const like = `%${q.q.replace(/[\\%_]/g, (m) => `\\${m}`)}%`;
      conds.push(or(ilike(articles.slug, like), sql`${articles.title}->>'pt' ilike ${like}`, sql`${articles.title}->>'en' ilike ${like}`)!);
    }
    const where = conds.length ? and(...conds) : undefined;
    const [rows, [total]] = await Promise.all([
      this.db
        .select({ id: articles.id, slug: articles.slug, section: articles.sectionSlug, status: articles.status, access: articles.access, title: articles.title, version: articles.version, publishedAt: articles.publishedAt, updatedAt: articles.updatedAt, updatedBy: users.displayName })
        .from(articles)
        .leftJoin(users, eq(users.id, articles.updatedBy))
        .where(where)
        .orderBy(desc(articles.updatedAt), desc(articles.id))
        .limit(q.limit)
        .offset(q.offset),
      this.db.select({ n: count() }).from(articles).where(where),
    ]);
    return {
      total: total?.n ?? 0,
      data: rows.map((r) => ({ ...r, publishedAt: r.publishedAt?.toISOString() ?? null, updatedAt: r.updatedAt.toISOString() })),
    };
  }

  async stats() {
    const rows = await this.db.select({ status: articles.status, n: count() }).from(articles).groupBy(articles.status);
    const byStatus = Object.fromEntries(STATUSES.map((s) => [s, 0])) as Record<Status, number>;
    for (const r of rows) byStatus[r.status as Status] = r.n;
    const [due] = await this.db
      .select({ n: count() })
      .from(articles)
      .where(and(eq(articles.status, "scheduled"), sql`${articles.publishedAt} > now()`));
    return { byStatus, upcoming: due?.n ?? 0 };
  }

  private async load(id: string): Promise<Row> {
    const [row] = await this.db.select().from(articles).where(eq(articles.id, id)).limit(1);
    if (!row) throw new NotFoundException({ error: "not_found" });
    return row;
  }

  async get(id: string) {
    const row = await this.load(id);
    const revisions = await this.db
      .select({ date: articleRevisions.date, kind: articleRevisions.kind, note: articleRevisions.note })
      .from(articleRevisions)
      .where(eq(articleRevisions.articleId, id))
      .orderBy(asc(articleRevisions.date), asc(articleRevisions.id));
    return { ...view(row), revisions };
  }

  async versions(id: string) {
    await this.load(id);
    const rows = await this.db
      .select({ version: articleVersions.version, note: articleVersions.note, createdAt: articleVersions.createdAt, author: users.displayName })
      .from(articleVersions)
      .leftJoin(users, eq(users.id, articleVersions.authorId))
      .where(eq(articleVersions.articleId, id))
      .orderBy(desc(articleVersions.version));
    return rows.map((r) => ({ ...r, createdAt: r.createdAt.toISOString() }));
  }

  async version(id: string, version: number) {
    const [row] = await this.db
      .select({ snapshot: articleVersions.snapshot, version: articleVersions.version, createdAt: articleVersions.createdAt })
      .from(articleVersions)
      .where(and(eq(articleVersions.articleId, id), eq(articleVersions.version, version)))
      .limit(1);
    if (!row) throw new NotFoundException({ error: "not_found" });
    return { ...row, createdAt: row.createdAt.toISOString() };
  }

  private async assertSection(slug: string) {
    const [s] = await this.db.select({ slug: sections.slug }).from(sections).where(eq(sections.slug, slug)).limit(1);
    if (!s) throw new BadRequestException({ error: "invalid_request", issues: [{ path: "section", message: "unknown section" }] });
  }

  async create(input: ArticleDraft, ctx: StudioContext) {
    await this.assertSection(input.section);
    return this.db.transaction(async (tx) => {
      const [row] = await tx
        .insert(articles)
        .values({
          slug: input.slug, sectionSlug: input.section, template: input.template, access: input.access, status: "draft",
          title: input.title, dek: input.dek, byline: input.byline, body: input.body, plate: input.plate, tags: input.tags,
          createdBy: ctx.user.id, updatedBy: ctx.user.id,
        })
        .onConflictDoNothing({ target: articles.slug })
        .returning();
      if (!row) throw new ConflictException({ error: "slug_taken" });
      await tx.insert(articleVersions).values({ articleId: row.id, version: 1, snapshot: snapshotOf(row), authorId: ctx.user.id, note: "created" });
      await this.audit.record({ actorId: ctx.user.id, action: "article.created", targetType: "article", targetId: row.id, detail: { slug: row.slug } }, tx);
      return view(row);
    });
  }

  /** Who may edit what: contributors only their own drafts; editors anything unpublished; published needs edit_published. */
  private assertCanEdit(row: Row, ctx: StudioContext) {
    const roles = ctx.user.roles;
    if (isLive(row)) {
      if (!can(roles, "article.edit_published")) throw new ForbiddenException({ error: "forbidden", permission: "article.edit_published" });
      if (MFA_REQUIRED.has("article.edit_published") && !ctx.user.mfa) throw new ForbiddenException({ error: "mfa_enrolment_required", permission: "article.edit_published" });
      return;
    }
    if (row.status === "retracted") throw new ForbiddenException({ error: "retracted_is_final" });
    if (can(roles, "article.edit_any")) return;
    if (row.status === "draft" && row.createdBy === ctx.user.id && can(roles, "article.edit_own_draft")) return;
    throw new ForbiddenException({ error: "forbidden", permission: "article.edit_any" });
  }

  async update(id: string, patch: ArticlePatch, ctx: StudioContext) {
    if (patch.section) await this.assertSection(patch.section);
    const result = await this.db.transaction(async (tx) => {
      const [row] = await tx.select().from(articles).where(eq(articles.id, id)).for("update").limit(1);
      if (!row) throw new NotFoundException({ error: "not_found" });
      if (row.version !== patch.expectedVersion) {
        throw new ConflictException({ error: "version_conflict", currentVersion: row.version });
      }
      this.assertCanEdit(row, ctx);
      const live = isLive(row);
      if (live && !patch.revision) {
        throw new BadRequestException({ error: "revision_note_required", message: "Edits to a published story must state an update or correction note in both languages." });
      }
      if (live && patch.slug && patch.slug !== row.slug) throw new BadRequestException({ error: "slug_locked", message: "A published URL cannot change." });
      const next = {
        slug: patch.slug ?? row.slug,
        sectionSlug: patch.section ?? row.sectionSlug,
        template: patch.template ?? row.template,
        access: patch.access ?? row.access,
        title: patch.title ?? row.title,
        dek: patch.dek ?? row.dek,
        byline: patch.byline ?? row.byline,
        body: patch.body ?? row.body,
        plate: patch.plate ?? row.plate,
        tags: patch.tags ?? row.tags,
      };
      if (live || row.status === "scheduled" || row.status === "approved") {
        const problems = completenessProblems(next);
        if (problems.length) throw new BadRequestException({ error: "incomplete", fields: problems });
      }
      if (next.slug !== row.slug) {
        const [taken] = await tx.select({ id: articles.id }).from(articles).where(eq(articles.slug, next.slug)).limit(1);
        if (taken) throw new ConflictException({ error: "slug_taken" });
      }
      const [updated] = await tx
        .update(articles)
        .set({ ...next, version: row.version + 1, updatedBy: ctx.user.id, updatedAt: new Date() })
        .where(and(eq(articles.id, id), eq(articles.version, row.version)))
        .returning();
      if (!updated) throw new ConflictException({ error: "version_conflict" });
      await tx.insert(articleVersions).values({ articleId: id, version: updated.version, snapshot: snapshotOf(updated), authorId: ctx.user.id, note: patch.revision?.kind ?? "edit" });
      if (live && patch.revision) {
        await tx.insert(articleRevisions).values({ articleId: id, date: today(), kind: patch.revision.kind, note: patch.revision.note });
      }
      await this.audit.record({ actorId: ctx.user.id, action: "article.updated", targetType: "article", targetId: id, detail: { version: updated.version, live, revision: patch.revision?.kind ?? null } }, tx);
      return { row: updated, live, oldSlug: row.slug };
    });
    if (result.live) this.revalidation.notify({ slugs: [result.row.slug], reason: "article.updated" });
    return view(result.row);
  }

  async transition(id: string, input: { action: Action; expectedVersion: number; note?: L10n; publishAt?: string }, ctx: StudioContext) {
    const result = await this.db.transaction(async (tx) => {
      const [row] = await tx.select().from(articles).where(eq(articles.id, id)).for("update").limit(1);
      if (!row) throw new NotFoundException({ error: "not_found" });
      if (row.version !== input.expectedVersion) throw new ConflictException({ error: "version_conflict", currentVersion: row.version });
      const rule = resolveTransition(row.status as Status, input.action);
      if (!rule) throw new ConflictException({ error: "invalid_transition", from: row.status, action: input.action });
      if (!can(ctx.user.roles, rule.permission)) throw new ForbiddenException({ error: "forbidden", permission: rule.permission });
      if (rule.permission === "article.edit_own_draft" && !can(ctx.user.roles, "article.edit_any") && row.createdBy !== ctx.user.id) {
        throw new ForbiddenException({ error: "forbidden", permission: "article.edit_any" });
      }
      if (input.action === "unschedule" && isLive(row)) throw new ConflictException({ error: "already_public", message: "This story is already public. Retract it with a notice instead." });
      if (MFA_REQUIRED.has(rule.permission) && !ctx.user.mfa) {
        throw new ForbiddenException({ error: "mfa_enrolment_required", permission: rule.permission });
      }
      if (rule.requiresNote && (!input.note?.pt.trim() || !input.note?.en.trim())) {
        throw new BadRequestException({ error: "note_required", message: "This action requires a note in both languages." });
      }
      if (rule.requiresComplete) {
        const problems = completenessProblems(row);
        if (problems.length) throw new BadRequestException({ error: "incomplete", fields: problems });
      }
      let publishedAt = row.publishedAt;
      if (input.action === "schedule") {
        const at = input.publishAt ? new Date(input.publishAt) : null;
        if (!at || Number.isNaN(at.getTime()) || at.getTime() <= Date.now()) {
          throw new BadRequestException({ error: "invalid_request", issues: [{ path: "publishAt", message: "must be a future date-time" }] });
        }
        publishedAt = at;
      } else if (input.action === "publish") {
        publishedAt = row.status === "scheduled" && row.publishedAt && row.publishedAt.getTime() <= Date.now() ? row.publishedAt : new Date();
      } else if (input.action === "unschedule") {
        publishedAt = null;
      }
      const [updated] = await tx
        .update(articles)
        .set({ status: rule.to, publishedAt, version: row.version + 1, updatedBy: ctx.user.id, updatedAt: new Date() })
        .where(eq(articles.id, id))
        .returning();
      await tx.insert(articleVersions).values({ articleId: id, version: updated!.version, snapshot: snapshotOf(updated!), authorId: ctx.user.id, note: `workflow:${input.action}` });
      const firstPublication = (input.action === "publish" || input.action === "schedule") &&
        !(await tx.select({ id: articleRevisions.id }).from(articleRevisions).where(and(eq(articleRevisions.articleId, id), eq(articleRevisions.kind, "published"))).limit(1)).length;
      if (firstPublication) {
        await tx.insert(articleRevisions).values({
          articleId: id, date: publishedAt!.toISOString().slice(0, 10), kind: "published",
          note: { pt: "Publicado.", en: "Published." },
        });
      }
      if (input.action === "retract") {
        await tx.insert(articleRevisions).values({ articleId: id, date: today(), kind: "retraction", note: input.note! });
        await tx.update(frontPageSlots).set({ articleId: null, updatedAt: new Date(), updatedBy: ctx.user.id }).where(eq(frontPageSlots.articleId, id));
      }
      await this.audit.record({
        actorId: ctx.user.id, action: `article.${input.action}`, targetType: "article", targetId: id,
        detail: { from: row.status, to: rule.to, version: updated!.version, ...(input.note ? { note: input.note } : {}) },
      }, tx);
      return { row: updated!, from: row.status };
    });
    const touchesPublic = ["published", "scheduled"].includes(result.from) || ["published", "scheduled"].includes(result.row.status);
    if (touchesPublic) this.revalidation.notify({ slugs: [result.row.slug], reason: `article.${input.action}` });
    return view(result.row);
  }
}
