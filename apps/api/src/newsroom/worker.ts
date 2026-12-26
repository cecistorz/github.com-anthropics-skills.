import Anthropic from "@anthropic-ai/sdk";
import { drizzle } from "drizzle-orm/node-postgres";
import { loadEnv, type Env } from "../config/env.js";
import { createPool } from "../database/database.module.js";
import * as schema from "../database/schema.js";
import { createMailer, type Mailer } from "../newsletter/mailer.js";
import { NewsletterService } from "../newsletter/newsletter.service.js";
import { AuditService } from "../studio/audit.service.js";
import { RevalidationService } from "../studio/revalidation.service.js";
import { localDate } from "./clock.js";
import { ClaudeNewsroomModel } from "./claude.js";
import type { Usage } from "./contracts.js";
import { DispatchService } from "./dispatch.service.js";
import { domainFor } from "./domains.js";
import { EditionService, type Logger } from "./edition.service.js";
import type { NewsroomModel } from "./model.js";
import { NewsroomScheduler } from "./scheduler.js";
import { type PictureLibrary, WikimediaCommons } from "./commons.js";
import { PictureDesk } from "./pictures.js";

/** Structured JSON log lines (no personal data: never e-mail addresses or tokens). */
export const jsonLogger: Logger = {
  log: (o) => void process.stdout.write(`${JSON.stringify({ level: "info", at: new Date().toISOString(), ...o })}
`),
  warn: (o) => console.warn(JSON.stringify({ level: "warn", at: new Date().toISOString(), ...o })),
  error: (o) => console.error(JSON.stringify({ level: "error", at: new Date().toISOString(), ...o })),
};

export function buildNewsroom(env: Env, deps: { model: NewsroomModel; mailer: Mailer; logger?: Logger; pool?: ReturnType<typeof createPool>; library?: PictureLibrary; picturePauseMs?: number }) {
  const logger = deps.logger ?? jsonLogger;
  const pool = deps.pool ?? createPool(env);
  const db = drizzle(pool, { schema });
  const audit = new AuditService(db);
  const revalidation = new RevalidationService(env);
  const newsletter = new NewsletterService(db, env, deps.mailer);
  const library = deps.library ?? new WikimediaCommons(env.COMMONS_USER_AGENT ?? `HighLuxuryJournal-Newsroom/1.0 (${env.PUBLIC_SITE_URL})`);
  const pictures = env.NEWSROOM_IMAGES ? new PictureDesk(library, deps.model, logger, deps.picturePauseMs) : undefined;
  const editions = new EditionService(db, env, deps.model, audit, revalidation, logger, pictures);
  const dispatcher = new DispatchService(db, env, deps.mailer, editions, audit, logger);
  const scheduler = new NewsroomScheduler(db, env, editions, dispatcher, newsletter, deps.mailer, logger);
  return { pool, db, editions, dispatcher, scheduler, newsletter, revalidation };
}

const TICK_MS = 60_000;

async function main() {
  const env = loadEnv();
  const args = new Set(process.argv.slice(2));
  if (!env.ANTHROPIC_API_KEY) throw new Error("ANTHROPIC_API_KEY is required for the newsroom worker");
  const model = new ClaudeNewsroomModel(new Anthropic({ apiKey: env.ANTHROPIC_API_KEY, timeout: 15 * 60_000, maxRetries: 3 }), env.NEWSROOM_MODEL);
  const mailer = createMailer(env);
  const newsroom = buildNewsroom(env, { model, mailer });

  if (args.has("--dry-run")) {
    // Research and write today's story without saving or sending anything. For checking the setup.
    const editionDate = localDate(new Date(), env.NEWSROOM_TIMEZONE);
    const usage: Usage[] = [];
    try {
      const out = await newsroom.editions.produce({ editionDate, domain: domainFor(editionDate).id }, usage);
      const picture = await newsroom.editions.illustrate(out.dossier, out.draft, usage);
      process.stdout.write(`${JSON.stringify({ editionDate, report: out.report, sources: out.dossier.sources, draft: out.draft, picture, usage }, null, 2)}
`);
    } finally {
      jsonLogger.log({ msg: "dry_run_usage", usage });
      await newsroom.pool.end();
    }
    return;
  }

  if (!env.NEWSROOM_ENABLED) throw new Error("NEWSROOM_ENABLED=true is required to run the newsroom worker");
  if (!mailer.configured) jsonLogger.warn({ msg: "mail_not_configured", note: "stories will be published, but no newsletter will be sent until SMTP_URL and MAIL_FROM are set" });

  let running: Promise<void> | null = null;
  const tick = () => {
    if (running) return;
    running = newsroom.scheduler.tick()
      .catch((err: unknown) => jsonLogger.error({ msg: "tick_failed", error: err instanceof Error ? err.message : String(err) }))
      .finally(() => { running = null; });
  };

  if (args.has("--once")) {
    tick();
    await running;
    await newsroom.pool.end();
    return;
  }

  jsonLogger.log({ msg: "newsroom_worker_started", timezone: env.NEWSROOM_TIMEZONE, publishTime: env.NEWSROOM_PUBLISH_TIME, model: env.NEWSROOM_MODEL });
  tick();
  const timer = setInterval(tick, TICK_MS);
  const shutdown = async (signal: string) => {
    clearInterval(timer);
    jsonLogger.log({ msg: "newsroom_worker_stopping", signal });
    await running; // leases make an interrupted tick safe, but finish the current one if possible
    await newsroom.revalidation.onApplicationShutdown();
    await newsroom.pool.end();
    process.exit(0);
  };
  process.on("SIGTERM", () => void shutdown("SIGTERM"));
  process.on("SIGINT", () => void shutdown("SIGINT"));
}

const invoked = process.argv[1]?.split("\\").join("/").endsWith("newsroom/worker.js");
if (invoked) {
  main().catch((err: unknown) => {
    jsonLogger.error({ msg: "newsroom_worker_failed", error: err instanceof Error ? err.message : String(err) });
    process.exit(1);
  });
}
