import type { INestApplication } from "@nestjs/common";
import { articles as contentArticles, milestones as contentMilestones } from "@hlj/content";
import pg from "pg";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/bootstrap.js";
import { loadEnv } from "../src/config/env.js";
import { runMigrations } from "../src/database/migrate.js";
import { seed } from "../src/database/seed.js";

/**
 * Integration tests against a real PostgreSQL. Set TEST_DATABASE_URL to a disposable database:
 * the schema is dropped and recreated on every run.
 */
const url = process.env.TEST_DATABASE_URL;
const suite = url ? describe : describe.skip;

suite("public API (integration)", () => {
  let app: INestApplication;
  let pool: pg.Pool;

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url });
    await pool.query("drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;");
    await runMigrations(url!);
    await seed(url!);
    await seed(url!); // idempotent
    app = await createApp(loadEnv({ NODE_ENV: "test", DATABASE_URL: url, CORS_ORIGINS: "https://www.example.org", RATE_LIMIT_PER_MINUTE: "1000" }), { logger: false });
    await app.init();
  });
  afterAll(async () => {
    await app?.close();
    await pool?.end();
  });

  it("reports liveness and readiness", async () => {
    await request(app.getHttpServer()).get("/health/live").expect(200, { status: "ok" });
    const ready = await request(app.getHttpServer()).get("/health/ready").expect(200);
    expect(ready.body.checks.database).toBe("ok");
  });

  it("sets security headers and a request id", async () => {
    const res = await request(app.getHttpServer()).get("/v1/sections");
    expect(res.headers["x-content-type-options"]).toBe("nosniff");
    expect(res.headers["content-security-policy"]).toContain("default-src 'none'");
    expect(res.headers["x-powered-by"]).toBeUndefined();
    expect(res.headers["x-request-id"]).toMatch(/[0-9a-f-]{36}/);
  });

  it("allows only configured CORS origins", async () => {
    const ok = await request(app.getHttpServer()).get("/v1/sections").set("Origin", "https://www.example.org");
    expect(ok.headers["access-control-allow-origin"]).toBe("https://www.example.org");
    const bad = await request(app.getHttpServer()).get("/v1/sections").set("Origin", "https://evil.example");
    expect(bad.headers["access-control-allow-origin"]).toBeUndefined();
  });

  it("lists sections in the requested locale", async () => {
    const res = await request(app.getHttpServer()).get("/v1/sections?locale=en").expect(200);
    expect(res.body).toHaveLength(24);
    expect(res.body[0]).toMatchObject({ slug: "society", name: "Society" });
  });

  it("paginates the article feed with keyset cursors and no duplicates", async () => {
    const seen = new Set<string>();
    let cursor: string | null = null;
    do {
      const res: request.Response = await request(app.getHttpServer()).get(`/v1/articles?limit=3${cursor ? `&cursor=${cursor}` : ""}`).expect(200);
      for (const a of res.body.data) { expect(seen.has(a.slug)).toBe(false); seen.add(a.slug); }
      cursor = res.body.nextCursor;
    } while (cursor);
    expect(seen.size).toBe(contentArticles.length);
  });

  it("returns a full article with blocks and editorial history", async () => {
    const res = await request(app.getHttpServer()).get("/v1/articles/the-tourbillon-two-centuries-on?locale=pt").expect(200);
    expect(res.body.title).toBe("O turbilhão, dois séculos depois");
    expect(res.body.gated).toBe(false);
    expect(res.body.blocks.length).toBeGreaterThan(3);
    expect(res.body.revisions[0].kind).toBe("published");
  });

  it("serves the licensed lead image with credit, licence and source, localised", async () => {
    const one = await request(app.getHttpServer()).get("/v1/articles/the-tourbillon-two-centuries-on?locale=en").expect(200);
    expect(one.body.image).toMatchObject({
      src: "/images/stories/the-tourbillon-two-centuries-on.jpg",
      credit: "Abraham-Louis Breguet",
      license: "Public domain",
      caption: "Original drawing of the tourbillon by Abraham-Louis Breguet.",
    });
    expect(one.body.image.sourceUrl).toMatch(/^https:\/\/commons\.wikimedia\.org\/wiki\/File:/);
    const feed = await request(app.getHttpServer()).get("/v1/feed").expect(200);
    const withImage = feed.body.articles.filter((a: { image: unknown }) => a.image);
    expect(withImage).toHaveLength(46);
    expect(feed.body.articles.find((a: { slug: string }) => a.slug === "the-case-for-quiet").image).toBeNull();
  });

  it("never exposes drafts or future-dated articles", async () => {
    await pool.query("update articles set status='draft' where slug='a-star-is-earned'");
    await pool.query("update articles set published_at = now() + interval '1 day' where slug='the-case-for-quiet'");
    await request(app.getHttpServer()).get("/v1/articles/a-star-is-earned").expect(404);
    await request(app.getHttpServer()).get("/v1/articles/the-case-for-quiet").expect(404);
    const list = await request(app.getHttpServer()).get("/v1/articles?limit=50").expect(200);
    const slugs = list.body.data.map((a: { slug: string }) => a.slug);
    expect(slugs).not.toContain("a-star-is-earned");
    expect(slugs).not.toContain("the-case-for-quiet");
  });

  it("withholds members-only bodies on the server", async () => {
    await pool.query("update articles set access='members' where slug='the-centuries-club'");
    const res = await request(app.getHttpServer()).get("/v1/articles/the-centuries-club?locale=en").expect(200);
    expect(res.body.gated).toBe(true);
    expect(res.body.blocks).toBeNull();
    // No part of the body may leak (the public photo caption may name the place; the text may not).
    expect(JSON.stringify({ ...res.body, image: null })).not.toContain("Hōshi");
    expect(JSON.stringify(res.body)).not.toContain("thirteen centuries");
  });

  it("rejects malformed input with 400 and no internals", async () => {
    const r1 = await request(app.getHttpServer()).get("/v1/articles?limit=1000").expect(400);
    expect(r1.body.error).toBe("invalid_request");
    await request(app.getHttpServer()).get("/v1/articles?cursor=not-a-cursor").expect(400);
    await request(app.getHttpServer()).get("/v1/articles?locale=fr").expect(400);
    await request(app.getHttpServer()).get("/v1/articles?unknown=1").expect(400);
    const r2 = await request(app.getHttpServer()).get("/v1/articles/..%2F..%2Fetc").expect(400);
    expect(JSON.stringify(r2.body)).not.toMatch(/select|postgres|stack/i);
    // SQL metacharacters are inert: parameterised queries + strict slug validation
    await request(app.getHttpServer()).get("/v1/articles?section=society'%20or%201=1--").expect(400);
  });

  it("filters heritage milestones by category and year range", async () => {
    const all = await request(app.getHttpServer()).get("/v1/milestones?locale=en").expect(200);
    expect(all.body).toHaveLength(contentMilestones.length);
    const watches = await request(app.getHttpServer()).get("/v1/milestones?category=horlogerie&from=1900&to=1999").expect(200);
    expect(watches.body.length).toBeGreaterThan(3);
    for (const m of watches.body) { expect(m.category).toBe("horlogerie"); expect(m.year).toBeGreaterThanOrEqual(1900); }
    await request(app.getHttpServer()).get("/v1/milestones?from=2000&to=1900").expect(400);
  });

  it("refuses write methods", async () => {
    await request(app.getHttpServer()).post("/v1/articles").send({ slug: "x" }).expect(404);
    await request(app.getHttpServer()).delete("/v1/articles/a-star-is-earned").expect(404);
  });
});
