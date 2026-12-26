import { BadRequestException, Inject, Injectable, Logger, ServiceUnavailableException } from "@nestjs/common";
import { and, eq, gt, lt, sql } from "drizzle-orm";
import { ENV, type Env } from "../config/env.js";
import { DB, type Database } from "../database/database.module.js";
import { newsletterSubscribers } from "../database/schema.js";
import { randomToken, sha256 } from "../studio/crypto.js";
import { MAILER, type Mailer } from "./mailer.js";
import { renderConfirmEmail } from "./templates.js";
import { verifyUnsubscribeToken } from "./tokens.js";

type Locale = "pt" | "en";

/** Version of the consent wording shown next to the form (bump when the text changes). */
export const CONSENT_VERSION = "2026-12-06";
const CONFIRM_TTL_MS = 48 * 3600_000;
/** A pending address gets at most one confirmation e-mail per this interval (anti-abuse). */
const RESEND_INTERVAL_MS = 10 * 60_000;
const PENDING_RETENTION_DAYS = 7;

/** Sign-up attempts per client per minute; set from the environment at boot. */
export const subscribeThrottle = { limit: 5, ttl: 60_000 };

/**
 * Double opt-in newsletter. Responses never reveal whether an address is subscribed
 * (anti-enumeration): subscribe always answers "check your inbox".
 */
@Injectable()
export class NewsletterService {
  private readonly logger = new Logger("Newsletter");
  constructor(
    @Inject(DB) private readonly db: Database,
    @Inject(ENV) private readonly env: Env,
    @Inject(MAILER) private readonly mailer: Mailer,
  ) {
    subscribeThrottle.limit = env.NEWSLETTER_SUBSCRIBE_RATE_PER_MINUTE;
  }

  get available() {
    return this.mailer.configured && Boolean(this.env.NEWSLETTER_SECRET);
  }

  private assertAvailable() {
    if (!this.available) throw new ServiceUnavailableException({ error: "newsletter_unavailable" });
  }

  async subscribe(input: { email: string; locale: Locale }): Promise<{ status: "check_inbox" }> {
    this.assertAvailable();
    const email = input.email.trim().toLowerCase();
    const token = randomToken();
    const now = Date.now();
    const expires = new Date(now + CONFIRM_TTL_MS);
    // Insert, or refresh the token of a still-pending address — but never more than once per interval,
    // and never touch a confirmed subscription.
    const [row] = await this.db
      .insert(newsletterSubscribers)
      .values({ email, locale: input.locale, status: "pending", confirmTokenHash: sha256(token), confirmExpiresAt: expires, consentVersion: CONSENT_VERSION })
      .onConflictDoUpdate({
        target: newsletterSubscribers.email,
        set: { locale: input.locale, confirmTokenHash: sha256(token), confirmExpiresAt: expires, consentVersion: CONSENT_VERSION, consentedAt: new Date(now) },
        setWhere: and(
          eq(newsletterSubscribers.status, "pending"),
          lt(newsletterSubscribers.confirmExpiresAt, new Date(now + CONFIRM_TTL_MS - RESEND_INTERVAL_MS)),
        ),
      })
      .returning({ id: newsletterSubscribers.id, hash: newsletterSubscribers.confirmTokenHash });
    if (row && row.hash === sha256(token)) {
      const url = `${this.env.PUBLIC_SITE_URL.replace(/\/$/, "")}/${input.locale}/newsletter/confirm?token=${encodeURIComponent(token)}`;
      const mail = renderConfirmEmail(input.locale, url);
      try {
        await this.mailer.send({ to: email, ...mail });
      } catch (err) {
        // Do not reveal delivery problems to the requester; log without the address.
        this.logger.warn({ msg: "confirmation_send_failed", error: err instanceof Error ? err.message : String(err) });
      }
    }
    return { status: "check_inbox" };
  }

  async confirm(token: string): Promise<{ status: "confirmed" }> {
    this.assertAvailable();
    const [row] = await this.db
      .update(newsletterSubscribers)
      .set({ status: "confirmed", confirmedAt: new Date(), confirmTokenHash: null, confirmExpiresAt: null })
      .where(and(eq(newsletterSubscribers.confirmTokenHash, sha256(token)), gt(newsletterSubscribers.confirmExpiresAt, new Date())))
      .returning({ id: newsletterSubscribers.id });
    if (!row) throw new BadRequestException({ error: "invalid_or_expired_token" });
    return { status: "confirmed" };
  }

  /** Unsubscribing erases the subscriber outright. Idempotent; a valid token always succeeds. */
  async unsubscribe(token: string): Promise<{ status: "unsubscribed" }> {
    this.assertAvailable();
    const id = verifyUnsubscribeToken(token, this.env.NEWSLETTER_SECRET!);
    if (!id) throw new BadRequestException({ error: "invalid_token" });
    await this.db.delete(newsletterSubscribers).where(eq(newsletterSubscribers.id, id));
    return { status: "unsubscribed" };
  }

  /** Data minimisation: unconfirmed addresses are deleted after a few days. */
  async purgeStalePending(): Promise<number> {
    const rows = await this.db
      .delete(newsletterSubscribers)
      .where(and(eq(newsletterSubscribers.status, "pending"), lt(newsletterSubscribers.consentedAt, sql`now() - make_interval(days => ${PENDING_RETENTION_DAYS})`)))
      .returning({ id: newsletterSubscribers.id });
    return rows.length;
  }
}
