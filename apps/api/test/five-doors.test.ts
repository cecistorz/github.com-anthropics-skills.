import type { INestApplication } from "@nestjs/common";
import { randomBytes } from "node:crypto";
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/bootstrap.js";
import { loadEnv } from "../src/config/env.js";
import { runMigrations } from "../src/database/migrate.js";
import * as schema from "../src/database/schema.js";
import { seed } from "../src/database/seed.js";
import { createUser } from "../src/studio/users.service.js";

/**
 * The five doors an intruder tries first: a key in the browser, trusting what the browser sends,
 * someone else's id in the URL, an unlimited form, and an admin area without a password.
 * The route list comes from the running app, so a new route is covered the day it is written.
 */
const url = process.env.TEST_DATABASE_URL;
const suite = url ? describe : describe.skip;
const PASSWORD = "a long and unusual phrase";
const KEY = /sk-ant-|\bsk_(live|test)_|\bsk-[A-Za-z0-9]{20,}|AIza[0-9A-Za-z_-]{30,}|-----BEGIN [A-Z ]*PRIVATE KEY/;
type Method = "get" | "post" | "put" | "patch" | "delete";

/** Every address that may answer without signing in. */
const OPEN = new Set([
  "get /v1/sections", "get /v1/feed", "get /v1/articles", "get /v1/articles/:slug", "get /v1/milestones", "get /health/live", "get /health/ready",
  "get /v1/newsletter/status", "post /v1/newsletter/subscribe", "post /v1/newsletter/confirm", "post /v1/newsletter/unsubscribe", "post /v1/newsletter/one-click",
  "post /v1/studio/auth/login", "post /v1/studio/auth/logout", "get /v1/studio/auth/session",
]);

function routes(app: INestApplication): { method: Method; path: string }[] {
  const stack = (app.getHttpAdapter().getInstance() as { router: { stack: { route?: { path: string; methods: Record<string, boolean> } }[] } }).router.stack;
  return stack.flatMap(({ route }) => (route && route.path !== "/v1" ? /* Nest's own "not found" for the prefix */ Object.keys(route.methods).map((m) => ({ method: m as Method, path: route.path })) : []));
}

function* files(dir: string): Generator<string> {
  for (const name of readdirSync(dir)) {
    if (name === "node_modules" || name === ".next" || name === "dist") continue;
    const p = join(dir, name);
    if (statSync(p).isDirectory()) yield* files(p);
    else if (/\.(tsx?|jsx?|json|css|html|svg|txt)$/.test(name)) yield p;
  }
}

suite("the five doors", () => {
  let app: INestApplication;
  let pool: pg.Pool;
  const make = async (rate: string) => {
    const a = await createApp(
      loadEnv({ NODE_ENV: "test", DATABASE_URL: url, STUDIO_SECRET_KEY: randomBytes(32).toString("base64"), RATE_LIMIT_PER_MINUTE: rate, STUDIO_LOGIN_RATE_PER_MINUTE: "10" }),
      { logger: false },
    );
    await a.init();
    return a;
  };
  const send = (a: INestApplication, method: Method, path: string, cookie = "") =>
    request(a.getHttpServer())[method](path.replace(/:\w+/g, "00000000-0000-4000-8000-000000000001")).set("x-hlj-studio", "1").set("Cookie", cookie).send(method === "get" ? undefined : {});

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url });
    await pool.query("drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;");
    await runMigrations(url!);
    await seed(url!);
    const db = drizzle(pool, { schema });
    for (const name of ["ana", "bia"]) await createUser(db, { email: `${name}@example.org`, displayName: name, roles: ["contributor"], password: PASSWORD });
    app = await make("10000");
  });
  afterAll(async () => {
    await app?.close();
    await pool?.end();
  });
  const signIn = async (name: string) => {
    const res = await request(app.getHttpServer()).post("/v1/studio/auth/login").set("x-hlj-studio", "1").send({ email: `${name}@example.org`, password: PASSWORD }).expect(200);
    return String(res.headers["set-cookie"]).split(";")[0]!;
  };

  it("1: no key ships in the web app", () => {
    const hits = [...files(join(import.meta.dirname, "../../web"))].filter((f) => KEY.test(readFileSync(f, "utf8")));
    expect(hits).toEqual([]);
  });

  it("5: signed out, only the public addresses answer", async () => {
    const all = routes(app);
    expect(all.length).toBeGreaterThan(30);
    const opened: string[] = [];
    for (const { method, path } of all) {
      if (OPEN.has(`${method} ${path}`)) continue;
      const res = await send(app, method, path);
      if (res.status !== 401 && res.status !== 403) opened.push(`${method} ${path} ${res.status}`);
    }
    expect(opened).toEqual([]);
    const known = new Set(all.map((r) => `${r.method} ${r.path}`));
    expect([...OPEN].filter((r) => !known.has(r))).toEqual([]);
  });

  it("5: a contributor does not reach users, audit or the front page", async () => {
    const cookie = await signIn("ana");
    for (const [method, path] of [["get", "/v1/studio/users"], ["post", "/v1/studio/users"], ["get", "/v1/studio/audit"], ["put", "/v1/studio/front-page"]] as [Method, string][])
      expect((await send(app, method, path, cookie)).status, path).toBe(403);
  });

  it("2 and 3: a draft cannot publish itself, and nobody changes a colleague's draft by its id", async () => {
    const ana = await signIn("ana"), bia = await signIn("bia");
    const body = Array.from({ length: 45 }, () => "palavra").join(" ");
    const create = (data: object) => request(app.getHttpServer()).post("/v1/studio/articles").set("x-hlj-studio", "1").set("Cookie", ana).send(data);
    const l10n = { pt: "Rascunho de teste", en: "Test draft" };
    const draft = {
      slug: "rascunho-de-teste", section: "society", template: "feature", access: "open", title: l10n, dek: l10n, byline: l10n,
      body: { pt: body, en: body }, plate: { motif: "arches", tone: "ivory", caption: l10n }, tags: [],
    };
    for (const extra of [{ status: "published" }, { publishedAt: "2020-01-01T00:00:00Z" }, { authorId: "x" }]) await create({ ...draft, ...extra }).expect(400);
    const made = await create(draft).expect(201);
    const id = made.body.id ?? made.body.article.id;
    expect((await send(app, "get", `/v1/studio/articles/${id}`, ana)).status).toBe(200);
    // Colleagues in the newsroom may read a draft; changing or moving it along is refused.
    const { version } = (await send(app, "get", `/v1/studio/articles/${id}`, bia)).body;
    const asBia = (method: "patch" | "post", path: string, data: object) => request(app.getHttpServer())[method](`/v1/studio/articles/${id}${path}`).set("x-hlj-studio", "1").set("Cookie", bia).send(data);
    await asBia("patch", "", { expectedVersion: version, title: { pt: "Invadido", en: "Broken into" } }).expect(403);
    await asBia("post", "/transitions", { expectedVersion: version, action: "submit" }).expect(403);
    await request(app.getHttpServer()).get("/v1/articles/rascunho-de-teste").expect(404);
  });

  it("4: every open form refuses a robot that insists", async () => {
    const endless: string[] = [];
    for (const r of [...OPEN].filter((x) => x.startsWith("post "))) {
      const [method, path] = r.split(" ") as [Method, string];
      let refused = false;
      for (let i = 0; i < 80 && !refused; i++) refused = (await send(app, method, path)).status === 429;
      if (!refused) endless.push(r);
    }
    expect(endless.filter((r) => r !== "post /v1/studio/auth/logout")).toEqual([]);
  });

  it("4: everything else sits under the general limit", async () => {
    const small = await make("5");
    try {
      const got = [];
      for (let i = 0; i < 7; i++) got.push((await send(small, "get", "/v1/feed")).status);
      expect(got.at(-1)).toBe(429);
    } finally {
      await small.close();
    }
  });
});
