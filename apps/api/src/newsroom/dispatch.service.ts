import { sectionBySlug } from "@hlj/content";
import { upcomingSeason } from "../newsletter/season.js";
import { and, asc, eq, lt, sql } from "drizzle-orm";
import type { Env } from "../config/env.js";
import type { Database } from "../database/database.module.js";
import { articles, newsletterDeliveries, newsletterSubscribers, newsroomEditions } from "../database/schema.js";
import type { AuditService } from "../studio/audit.service.js";
import type { Mailer } from "../newsletter/mailer.js";
import { renderEditionEmail } from "../newsletter/templates.js";
import { unsubscribeToken } from "../newsletter/tokens.js";
import type { EditionService, Logger } from "./edition.service.js";

const MAX_SEND_ATTEMPTS = 3;

/** An e-mail-sized rendition: Commons serves standard widths; local files go through the site's optimiser. */
export function emailImageUrl(src: string, site: string): string {
  if (/^https:\/\/(upload|thumb)\.wikimedia\.org\//.test(src)) return src.replace(/\/\d+px-/, "/1280px-");
  return `${site}/_next/image?url=${encodeURIComponent(src)}&w=1200&q=75`;
}
const BATCH = 200;
const LEASE_MS = 15 * 60_000;

type Locale = "pt" | "en";

/**
 * Sends the day's story to every confirmed subscriber, once. Each (edition, subscriber) pair is a
 * row: a crash or retry resumes where it stopped and never sends the same edition twice.
 */
export class DispatchService {
  constructor(
    private readonly db: Database,
    private readonly env: Env,
    private readonly mailer: Mailer,
    private readonly editions: EditionService,
    private readonly audit: AuditService,
    private readonly logger: Logger,
  ) {}

  async dispatch(editionId: string, now = new Date()): Promise<{ sent: number; failed: number } | null> {
    const [edition] = await this.db
      .update(newsroomEditions)
      .set({ status: "dispatching", lockedUntil: new Date(now.getTime() + LEASE_MS), updatedAt: now })
      .where(and(
        eq(newsroomEditions.id, editionId),
        sql`${newsroomEditions.status} in ('ready','dispatching')`,
        sql`${newsroomEditions.publishAt} <= ${now}`,
        sql`(${newsroomEditions.lockedUntil} is null or ${newsroomEditions.lockedUntil} < ${now})`,
      ))
      .returning();
    if (!edition) return null;

    const live = await this.editions.goLive(edition.id);
    if (!live) {
      await this.finish(edition.id, "failed", "story withdrawn or missing before publication");
      return { sent: 0, failed: 0 };
    }
    this.editions.notifySite(live.slug);

    if (!this.mailer.configured || !this.env.NEWSLETTER_SECRET) {
      this.logger.warn({ msg: "newsletter_not_configured", editionDate: edition.editionDate });
      await this.finish(edition.id, "dispatched", null, { recipients: 0, note: "mail not configured" });
      return { sent: 0, failed: 0 };
    }

    // Snapshot of the audience at dispatch time.
    await this.db.execute(sql`
      insert into ${newsletterDeliveries} (edition_id, subscriber_id)
      select ${edition.id}, id from ${newsletterSubscribers} where status = 'confirmed'
      on conflict (edition_id, subscriber_id) do nothing`);

    const [story] = await this.db.select().from(articles).where(eq(articles.id, edition.articleId!)).limit(1);
    const site = this.env.PUBLIC_SITE_URL.replace(/\/$/, "");
    const dateLabel = (l: Locale) =>
      new Intl.DateTimeFormat(l === "pt" ? "pt-BR" : "en-GB", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(`${edition.editionDate}T12:00:00Z`));

    let sent = 0;
    let failed = 0;
    const interval = 1000 / this.env.MAIL_RATE_PER_SECOND;
    for (;;) {
      const batch = await this.db
        .select({ id: newsletterDeliveries.id, attempts: newsletterDeliveries.attempts, subscriberId: newsletterSubscribers.id, email: newsletterSubscribers.email, locale: newsletterSubscribers.locale })
        .from(newsletterDeliveries)
        .innerJoin(newsletterSubscribers, eq(newsletterSubscribers.id, newsletterDeliveries.subscriberId))
        .where(and(eq(newsletterDeliveries.editionId, edition.id), eq(newsletterDeliveries.status, "pending"), lt(newsletterDeliveries.attempts, MAX_SEND_ATTEMPTS)))
        .orderBy(asc(newsletterDeliveries.id))
        .limit(BATCH);
      if (!batch.length) break;
      // Long sends keep the lease alive so another worker does not start a parallel dispatch.
      await this.db.update(newsroomEditions).set({ lockedUntil: new Date(Date.now() + LEASE_MS) }).where(eq(newsroomEditions.id, edition.id));
      for (const d of batch) {
        const locale = (d.locale === "en" ? "en" : "pt") as Locale;
        const token = unsubscribeToken(d.subscriberId, this.env.NEWSLETTER_SECRET);
        const unsubscribeUrl = `${site}/${locale}/newsletter/unsubscribe?token=${encodeURIComponent(token)}`;
        const oneClickUrl = `${site}/api/newsletter/one-click?token=${encodeURIComponent(token)}`;
        const mail = renderEditionEmail({
          locale,
          sectionLabel: sectionBySlug.get(story!.sectionSlug)?.kicker[locale] ?? "",
          editionDateLabel: dateLabel(locale),
          title: story!.title[locale], dek: story!.dek[locale], body: story!.body[locale],
          url: `${site}/${locale}/article/${story!.slug}`,
          sources: story!.sources,
          unsubscribeUrl,
          season: { url: `${site}/${locale}/calendar`, items: upcomingSeason(edition.editionDate, locale) },
          ...(story!.image ? { image: {
            url: emailImageUrl(story!.image.src, site),
            alt: story!.image.alt[locale],
            credit: `${locale === "pt" ? "Imagem" : "Image"}: ${story!.image.credit} · ${story!.image.license[locale]}`,
          } } : {}),
        });
        const started = Date.now();
        try {
          await this.mailer.send({
            to: d.email, ...mail,
            headers: { "List-Unsubscribe": `<${oneClickUrl}>`, "List-Unsubscribe-Post": "List-Unsubscribe=One-Click" },
          });
          await this.db.update(newsletterDeliveries).set({ status: "sent", sentAt: new Date(), attempts: d.attempts + 1, lastError: null }).where(eq(newsletterDeliveries.id, d.id));
          sent++;
        } catch (err) {
          const attempts = d.attempts + 1;
          const exhausted = attempts >= MAX_SEND_ATTEMPTS;
          await this.db.update(newsletterDeliveries)
            .set({ attempts, status: exhausted ? "failed" : "pending", lastError: (err instanceof Error ? err.message : String(err)).slice(0, 500) })
            .where(eq(newsletterDeliveries.id, d.id));
          if (exhausted) failed++;
        }
        const wait = interval - (Date.now() - started);
        if (wait > 0) await new Promise((r) => setTimeout(r, wait));
      }
    }
    const [{ total } = { total: 0 }] = await this.db
      .select({ total: sql<number>`count(*)::int` })
      .from(newsletterDeliveries)
      .where(eq(newsletterDeliveries.editionId, edition.id));
    await this.finish(edition.id, "dispatched", null, { recipients: total, sent, failed });
    await this.audit.record({ actorId: null, action: "newsroom.newsletter_dispatched", targetType: "newsroom_edition", targetId: edition.id, detail: { editionDate: edition.editionDate, recipients: total, sent, failed } });
    this.logger.log({ msg: "newsletter_dispatched", editionDate: edition.editionDate, recipients: total, sent, failed });
    return { sent, failed };
  }

  private async finish(id: string, status: "dispatched" | "failed", error: string | null, delivery: Record<string, unknown> = {}) {
    await this.db.update(newsroomEditions)
      .set({
        status, lastError: error, lockedUntil: null, updatedAt: new Date(),
        dispatchedAt: status === "dispatched" ? new Date() : null,
        report: sql`${newsroomEditions.report} || ${JSON.stringify({ delivery })}::jsonb`,
      })
      .where(eq(newsroomEditions.id, id));
  }
}
