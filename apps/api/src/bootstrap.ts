import "reflect-metadata";
import { ConsoleLogger, type INestApplication, RequestMethod } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import express from "express";
import helmet from "helmet";
import { AppModule } from "./app.module.js";
import type { Env } from "./config/env.js";
import type { Mailer } from "./newsletter/mailer.js";

/** Builds a fully configured application (shared by main.ts and integration tests). */
export async function createApp(env: Env, opts: { logger?: boolean; mailer?: Mailer } = {}): Promise<INestApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule.forRoot(env, { mailer: opts.mailer }), {
    logger: opts.logger === false ? false : new ConsoleLogger({ json: env.NODE_ENV === "production", prefix: "hlj-api" }),
    bodyParser: false, // the public API is read-only; only the Studio accepts (small, JSON) bodies
  });
  app.set("trust proxy", env.TRUST_PROXY_HOPS);
  app.disable("x-powered-by");
  app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } }, crossOriginResourcePolicy: { policy: "same-site" } }));
  // Studio responses are private and per-user: never cached by browsers or intermediaries.
  app.use("/v1/studio", (_req: express.Request, res: express.Response, next: express.NextFunction) => { res.setHeader("Cache-Control", "no-store"); next(); });
  app.use("/v1/studio", express.json({ limit: "512kb", strict: true, type: "application/json" }));
  app.use("/v1/newsletter", (_req: express.Request, res: express.Response, next: express.NextFunction) => { res.setHeader("Cache-Control", "no-store"); next(); });
  app.use("/v1/newsletter", express.json({ limit: "4kb", strict: true, type: "application/json" }));
  // RFC 8058 one-click unsubscribe arrives as a tiny form body from mail providers.
  app.use("/v1/newsletter/one-click", express.urlencoded({ limit: "1kb", extended: false }));
  app.enableCors({ origin: env.CORS_ORIGINS.length ? env.CORS_ORIGINS : false, methods: ["GET", "HEAD", "OPTIONS"], maxAge: 600 });
  app.setGlobalPrefix("v1", { exclude: [{ path: "health/{*path}", method: RequestMethod.GET }] });
  app.enableShutdownHooks();
  return app;
}
