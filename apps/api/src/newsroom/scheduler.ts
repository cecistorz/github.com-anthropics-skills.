import { and, eq, gte, sql } from "drizzle-orm";
import type { Env } from "../config/env.js";
import type { Database } from "../database/database.module.js";
import { newsroomEditions } from "../database/schema.js";
import type { Mailer } from "../newsletter/mailer.js";
import { newsletterCopy } from "../newsletter/templates.js";
import type { NewsletterService } from "../newsletter/newsletter.service.js";
import { localDate } from "./clock.js";
import type { DispatchService } from "./dispatch.service.js";
import { type EditionService, type Logger, MAX_GENERATION_ATTEMPTS } from "./edition.service.js";

/** After this long past the publication time, a missing story is no longer produced for that day. */
const LATEST_AFTER_PUBLISH_MS = 6 * 3600_000;

/**
 * One tick of the newsroom clock (run every minute by the worker, or once by a cron job):
 *  - from (publish time − lead) until (publish time + 6 h): produce today's story if not done;
 *  - once the publication time has passed: publish it and send the newsletter;
 *  - housekeeping: delete unconfirmed newsletter sign-ups after a few days.
 * Every step is idempotent and lease-protected, so ticks may overlap or repeat safely.
 */
export class NewsroomScheduler {
  constructor(
    private readonly db: Database,
    private readonly env: Env,
    private readonly editions: EditionService,
    private readonly dispatcher: DispatchService,
    private readonly newsletter: NewsletterService,
    private readonly mailer: Mailer,
    private readonly logger: Logger,
  ) {}

  async tick(now = new Date()) {
    const today = localDate(now, this.env.NEWSROOM_TIMEZONE);
    const publishAt = this.editions.publishAtFor(today);
    const prepareFrom = publishAt.getTime() - this.env.NEWSROOM_LEAD_MINUTES * 60_000;
    if (now.getTime() >= prepareFrom && now.getTime() <= publishAt.getTime() + LATEST_AFTER_PUBLISH_MS) {
      const result = await this.editions.generate(today, now);
      if (result?.status === "failed" && result.attempts >= MAX_GENERATION_ATTEMPTS) await this.alert(today, result.lastError ?? "unknown error");
    }
    for (const edition of await this.editions.due(now)) {
      await this.dispatcher.dispatch(edition.id, now);
    }
    const purged = await this.newsletter.purgeStalePending();
    if (purged) this.logger.log({ msg: "newsletter_pending_purged", count: purged });
  }

  /** Tell the editor in charge that today has no story (once per day). */
  private async alert(editionDate: string, error: string) {
    if (!this.env.NEWSROOM_ALERT_EMAIL || !this.mailer.configured) return;
    const [row] = await this.db
      .update(newsroomEditions)
      .set({ report: sql`${newsroomEditions.report} || '{"alerted":true}'::jsonb` })
      .where(and(
        eq(newsroomEditions.editionDate, editionDate),
        gte(newsroomEditions.attempts, MAX_GENERATION_ATTEMPTS),
        eq(newsroomEditions.status, "failed"),
        sql`not (${newsroomEditions.report} ? 'alerted')`,
      ))
      .returning({ report: newsroomEditions.report });
    if (!row) return;
    const t = newsletterCopy.pt;
    try {
      await this.mailer.send({
        to: this.env.NEWSROOM_ALERT_EMAIL,
        subject: `${t.alertSubject} (${editionDate})`,
        text: `A redação automatizada não publicou a matéria de ${editionDate} depois de ${MAX_GENERATION_ATTEMPTS} tentativas.\n\nMotivo da última tentativa:\n${error}\n\nNenhum e-mail foi enviado aos assinantes hoje. Isso é intencional: sem uma matéria verificada, o jornal não publica.`,
        html: `<p>A redação automatizada não publicou a matéria de ${editionDate} depois de ${MAX_GENERATION_ATTEMPTS} tentativas.</p><p>Nenhum e-mail foi enviado aos assinantes hoje. Isso é intencional: sem uma matéria verificada, o jornal não publica.</p>`,
      });
    } catch (err) {
      this.logger.warn({ msg: "alert_send_failed", error: err instanceof Error ? err.message : String(err) });
    }
  }
}
