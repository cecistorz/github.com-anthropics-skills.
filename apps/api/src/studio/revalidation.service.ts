import { Inject, Injectable, Logger, type OnApplicationShutdown } from "@nestjs/common";
import { ENV, type Env } from "../config/env.js";
import { signPayload } from "./crypto.js";

export type RevalidationEvent = { slugs?: string[]; frontPage?: boolean; reason: string };

/**
 * Tells the public site to refresh cached pages after an editorial change.
 * Fire-and-forget with bounded retries: the site also revalidates on a timer, so a missed
 * signal delays freshness but never loses data. Disabled when not configured.
 */
@Injectable()
export class RevalidationService implements OnApplicationShutdown {
  private readonly logger = new Logger("Revalidation");
  private readonly pending = new Set<Promise<void>>();
  constructor(@Inject(ENV) private readonly env: Env) {}

  get enabled() {
    return Boolean(this.env.WEB_REVALIDATE_URL && this.env.REVALIDATE_SECRET);
  }

  notify(event: RevalidationEvent) {
    if (!this.enabled) return;
    const p = this.send(event).finally(() => this.pending.delete(p));
    this.pending.add(p);
  }

  private async send(event: RevalidationEvent, attempts = 3) {
    const body = JSON.stringify({ ...event, at: new Date().toISOString() });
    for (let i = 0; i < attempts; i++) {
      try {
        const res = await fetch(this.env.WEB_REVALIDATE_URL!, {
          method: "POST",
          headers: { "content-type": "application/json", "x-hlj-signature": signPayload(body, this.env.REVALIDATE_SECRET!) },
          body,
          signal: AbortSignal.timeout(5_000),
        });
        if (res.ok) return;
        if (res.status >= 400 && res.status < 500) {
          this.logger.warn({ msg: "revalidation_rejected", status: res.status, reason: event.reason });
          return;
        }
      } catch (err) {
        if (i === attempts - 1) this.logger.warn({ msg: "revalidation_failed", reason: event.reason, error: err instanceof Error ? err.message : String(err) });
      }
      await new Promise((r) => setTimeout(r, 250 * 4 ** i));
    }
  }

  async onApplicationShutdown() {
    await Promise.allSettled([...this.pending]);
  }
}
