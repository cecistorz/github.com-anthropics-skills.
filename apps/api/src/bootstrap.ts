import "reflect-metadata";
import { ConsoleLogger, type INestApplication, RequestMethod } from "@nestjs/common";
import { NestFactory } from "@nestjs/core";
import type { NestExpressApplication } from "@nestjs/platform-express";
import helmet from "helmet";
import { AppModule } from "./app.module.js";
import type { Env } from "./config/env.js";

/** Builds a fully configured application (shared by main.ts and integration tests). */
export async function createApp(env: Env, opts: { logger?: boolean } = {}): Promise<INestApplication> {
  const app = await NestFactory.create<NestExpressApplication>(AppModule.forRoot(env), {
    logger: opts.logger === false ? false : new ConsoleLogger({ json: env.NODE_ENV === "production", prefix: "hlj-api" }),
    bodyParser: false, // the public API is read-only; no request bodies are accepted
  });
  app.set("trust proxy", env.TRUST_PROXY_HOPS);
  app.disable("x-powered-by");
  app.use(helmet({ contentSecurityPolicy: { directives: { defaultSrc: ["'none'"], frameAncestors: ["'none'"] } }, crossOriginResourcePolicy: { policy: "same-site" } }));
  app.enableCors({ origin: env.CORS_ORIGINS.length ? env.CORS_ORIGINS : false, methods: ["GET", "HEAD", "OPTIONS"], maxAge: 600 });
  app.setGlobalPrefix("v1", { exclude: [{ path: "health/{*path}", method: RequestMethod.GET }] });
  app.enableShutdownHooks();
  return app;
}
