import type { INestApplication } from "@nestjs/common";
import { randomBytes } from "node:crypto";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/bootstrap.js";
import { loadEnv } from "../src/config/env.js";
import { runMigrations } from "../src/database/migrate.js";
import * as schema from "../src/database/schema.js";
import { seed } from "../src/database/seed.js";
import { totpCode, totpStep } from "../src/studio/crypto.js";
import { createUser } from "../src/studio/users.service.js";

/** Studio (editorial back office) integration tests against a real PostgreSQL. */
const url = process.env.TEST_DATABASE_URL;
const suite = url ? describe : describe.skip;

const ORIGIN = "https://studio.example.org";
const PASSWORD = "a long and unusual phrase";
const words = (n: number, w: string) => Array.from({ length: n }, () => w).join(" ");

suite("studio API (integration)", () => {
  let app: INestApplication;
  let pool: pg.Pool;
  const agents: Record<string, ReturnType<typeof request.agent>> = {};
  let chiefSecret = "";
  let editorSecret = "";

  const post = (who: string, path: string, body?: object) =>
    agents[who]!.post(`/v1/studio${path}`).set("x-hlj-studio", "1").set("Origin", ORIGIN).send(body ?? {});
  const patch = (who: string, path: string, body: object) =>
    agents[who]!.patch(`/v1/studio${path}`).set("x-hlj-studio", "1").set("Origin", ORIGIN).send(body);
  const put = (who: string, path: string, body: object) =>
    agents[who]!.put(`/v1/studio${path}`).set("x-hlj-studio", "1").set("Origin", ORIGIN).send(body);
  const get = (who: string, path: string) => agents[who]!.get(`/v1/studio${path}`);

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url });
    await pool.query("drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;");
    await runMigrations(url!);
    await seed(url!);
    const db = drizzle(pool, { schema });
    await createUser(db, { email: "contributor@example.org", displayName: "Contributor", roles: ["contributor"], password: PASSWORD });
    await createUser(db, { email: "editor@example.org", displayName: "Editor", roles: ["editor"], password: PASSWORD });
    await createUser(db, { email: "chief@example.org", displayName: "Chief", roles: ["chief_editor"], password: PASSWORD });
    await createUser(db, { email: "locked@example.org", displayName: "Locked", roles: ["contributor"], password: PASSWORD });
    app = await createApp(
      loadEnv({ NODE_ENV: "test", DATABASE_URL: url, STUDIO_ORIGINS: ORIGIN, STUDIO_SECRET_KEY: randomBytes(32).toString("base64"), RATE_LIMIT_PER_MINUTE: "1000", STUDIO_LOGIN_RATE_PER_MINUTE: "100" }),
      { logger: false },
    );
    await app.init();
    for (const who of ["contributor", "editor", "chief", "anon"]) agents[who] = request.agent(app.getHttpServer());
  });
  afterAll(async () => {
    await app?.close();
    await pool?.end();
  });

  it("rejects state-changing requests without the CSRF header or from foreign origins", async () => {
    await agents.anon!.post("/v1/studio/auth/login").send({ email: "editor@example.org", password: PASSWORD }).expect(403);
    await agents.anon!.post("/v1/studio/auth/login").set("x-hlj-studio", "1").set("Origin", "https://evil.example").send({ email: "editor@example.org", password: PASSWORD }).expect(403);
  });

  it("requires a session and never caches Studio responses", async () => {
    expect((await get("anon", "/auth/session").expect(200)).body).toEqual({ user: null });
    const res = await get("anon", "/articles").expect(401);
    expect(res.headers["cache-control"]).toBe("no-store");
  });

  it("gives the same answer for unknown accounts and wrong passwords", async () => {
    const a = await post("anon", "/auth/login", { email: "nobody@example.org", password: PASSWORD }).expect(401);
    const b = await post("anon", "/auth/login", { email: "editor@example.org", password: "wrong password here" }).expect(401);
    expect(a.body.error).toBe("invalid_credentials");
    expect(b.body.error).toBe("invalid_credentials");
  });

  it("locks an account after repeated failures, even for the right password", async () => {
    for (let i = 0; i < 5; i++) await post("anon", "/auth/login", { email: "locked@example.org", password: "wrong password here" }).expect(401);
    await post("anon", "/auth/login", { email: "locked@example.org", password: PASSWORD }).expect(401);
  });

  it("issues an HttpOnly, SameSite=Strict session cookie", async () => {
    for (const who of ["contributor", "editor", "chief"]) {
      const res = await post(who, "/auth/login", { email: `${who}@example.org`, password: PASSWORD }).expect(200);
      const cookie = String(res.headers["set-cookie"]);
      expect(cookie).toMatch(/hlj_studio=/);
      expect(cookie).toMatch(/HttpOnly/);
      expect(cookie).toMatch(/SameSite=Strict/);
    }
    const me = await get("contributor", "/auth/me").expect(200);
    expect(me.body.user).toMatchObject({ email: "contributor@example.org", roles: ["contributor"], mfa: false });
    expect(me.body.user.passwordHash).toBeUndefined();
  });

  const draft = {
    slug: "a-studio-test-story", section: "society", template: "feature", access: "open",
    title: { pt: "Uma matéria de teste", en: "A test story" }, dek: { pt: "Linha fina.", en: "Standfirst." },
    byline: { pt: "Redação", en: "The Editors" }, body: { pt: "Curto.", en: "Short." },
    plate: { motif: "arches", tone: "ivory", caption: { pt: "Legenda", en: "Caption" } }, tags: ["test"],
  };
  let id = "";
  let version = 0;

  it("lets a contributor create a draft and blocks incomplete submissions", async () => {
    const res = await post("contributor", "/articles", draft).expect(201);
    id = res.body.id;
    version = res.body.version;
    expect(res.body).toMatchObject({ status: "draft", version: 1, actions: ["submit"] });
    const bad = await post("contributor", `/articles/${id}/transitions`, { action: "submit", expectedVersion: version }).expect(400);
    expect(bad.body.fields).toEqual(["body.pt", "body.en"]);
    const noCaption = await post("contributor", "/articles", { ...draft, slug: "no-caption-story", body: { pt: words(45, "palavra"), en: words(45, "word") }, plate: { ...draft.plate, caption: { pt: "", en: "" } } }).expect(201);
    const refused = await post("contributor", `/articles/${noCaption.body.id}/transitions`, { action: "submit", expectedVersion: 1 }).expect(400);
    expect(refused.body.fields).toEqual(["plate.caption.pt", "plate.caption.en"]);
    await post("contributor", "/articles", draft).expect(409);
  });

  it("rejects unknown fields and invalid input", async () => {
    await patch("contributor", `/articles/${id}`, { expectedVersion: version, status: "published" }).expect(400);
    await post("contributor", "/articles", { ...draft, slug: "Not A Slug" }).expect(400);
  });

  it("uses optimistic concurrency and keeps a version history", async () => {
    const ok = await patch("contributor", `/articles/${id}`, { expectedVersion: version, body: { pt: words(45, "palavra"), en: words(45, "word") } }).expect(200);
    expect(ok.body.version).toBe(2);
    const stale = await patch("contributor", `/articles/${id}`, { expectedVersion: version, dek: { pt: "x", en: "y" } }).expect(409);
    expect(stale.body).toMatchObject({ error: "version_conflict", currentVersion: 2 });
    version = 2;
    const versions = await get("contributor", `/articles/${id}/versions`).expect(200);
    expect(versions.body.map((v: { version: number }) => v.version)).toEqual([2, 1]);
  });

  it("enforces roles at each workflow step", async () => {
    let res = await post("contributor", `/articles/${id}/transitions`, { action: "submit", expectedVersion: version }).expect(200);
    version = res.body.version;
    await post("contributor", `/articles/${id}/transitions`, { action: "approve", expectedVersion: version }).expect(403);
    await patch("contributor", `/articles/${id}`, { expectedVersion: version, dek: { pt: "a", en: "b" } }).expect(403);
    await post("editor", `/articles/${id}/transitions`, { action: "request_changes", expectedVersion: version }).expect(400);
    res = await post("editor", `/articles/${id}/transitions`, { action: "approve", expectedVersion: version }).expect(200);
    version = res.body.version;
    await post("editor", `/articles/${id}/transitions`, { action: "publish", expectedVersion: version }).expect(403);
    await post("editor", `/articles/${id}/transitions`, { action: "submit", expectedVersion: version }).expect(409);
  });

  it("requires an enrolled second factor to publish", async () => {
    const res = await post("chief", `/articles/${id}/transitions`, { action: "publish", expectedVersion: version }).expect(403);
    expect(res.body.error).toBe("mfa_enrolment_required");
    const setup = await post("chief", "/auth/totp/setup", { password: PASSWORD }).expect(200);
    chiefSecret = setup.body.secret;
    expect(setup.body.otpauthUri).toMatch(/^otpauth:\/\/totp\//);
    await post("chief", "/auth/totp/enable", { code: "000000" === totpCode(chiefSecret, totpStep()) ? "111111" : "000000" }).expect(401);
    await post("chief", "/auth/totp/enable", { code: totpCode(chiefSecret, totpStep()) }).expect(200);
  });

  it("demands the TOTP code at login and refuses replayed codes", async () => {
    agents.chief = request.agent(app.getHttpServer());
    const noCode = await post("chief", "/auth/login", { email: "chief@example.org", password: PASSWORD }).expect(401);
    expect(noCode.body.error).toBe("mfa_required");
    const replay = await post("chief", "/auth/login", { email: "chief@example.org", password: PASSWORD, totp: totpCode(chiefSecret, totpStep()) }).expect(401);
    expect(replay.body.error).toBe("invalid_mfa_code");
    await post("chief", "/auth/login", { email: "chief@example.org", password: PASSWORD, totp: totpCode(chiefSecret, totpStep() + 1) }).expect(200);
  });

  it("publishes, records the publication and exposes the story publicly", async () => {
    await agents.anon!.get(`/v1/articles/${draft.slug}`).expect(404);
    const res = await post("chief", `/articles/${id}/transitions`, { action: "publish", expectedVersion: version }).expect(200);
    version = res.body.version;
    expect(res.body.status).toBe("published");
    const pub = await agents.anon!.get(`/v1/articles/${draft.slug}?locale=en`).expect(200);
    expect(pub.body.title).toBe("A test story");
    expect(pub.body.revisions.map((r: { kind: string }) => r.kind)).toEqual(["published"]);
  });

  it("requires a bilingual correction note to edit a published story", async () => {
    const change = { expectedVersion: version, dek: { pt: "Nova linha.", en: "New standfirst." }, revision: { kind: "correction", note: { pt: "x", en: "y" } } };
    expect((await patch("editor", `/articles/${id}`, change).expect(403)).body.error).toBe("mfa_enrolment_required");
    editorSecret = (await post("editor", "/auth/totp/setup", { password: PASSWORD }).expect(200)).body.secret;
    await post("editor", "/auth/totp/enable", { code: totpCode(editorSecret, totpStep()) }).expect(200);
    await patch("editor", `/articles/${id}`, { expectedVersion: version, dek: { pt: "Nova linha.", en: "New standfirst." } }).expect(400);
    await patch("editor", `/articles/${id}`, { expectedVersion: version, slug: "another-url", revision: { kind: "updated", note: { pt: "x", en: "y" } } }).expect(400);
    const res = await patch("editor", `/articles/${id}`, {
      expectedVersion: version, dek: { pt: "Nova linha.", en: "New standfirst." },
      revision: { kind: "correction", note: { pt: "Corrigida a linha fina.", en: "Standfirst corrected." } },
    }).expect(200);
    version = res.body.version;
    const pub = await agents.anon!.get(`/v1/articles/${draft.slug}?locale=en`).expect(200);
    expect(pub.body.dek).toBe("New standfirst.");
    expect(pub.body.revisions.at(-1)).toMatchObject({ kind: "correction", note: "Standfirst corrected." });
  });

  it("curates the front page with published stories only", async () => {
    await put("editor", "/front-page", { cover: draft.slug }).expect(403);
    await put("chief", "/front-page", { cover: "does-not-exist" }).expect(400);
    await put("chief", "/front-page", { cover: draft.slug, "lead-1": draft.slug }).expect(400);
    const res = await put("chief", "/front-page", { cover: draft.slug }).expect(200);
    expect(res.body.cover).toBe(draft.slug);
    const feed = await agents.anon!.get("/v1/feed").expect(200);
    expect(feed.body.frontPage.cover).toBe(draft.slug);
    expect(new Set([feed.body.frontPage.cover, ...feed.body.frontPage.leads, feed.body.frontPage.opinion]).size).toBe(5);
  });

  it("schedules stories for an exact future time", async () => {
    const created = await post("chief", "/articles", { ...draft, slug: "a-scheduled-story", body: { pt: words(45, "palavra"), en: words(45, "word") } }).expect(201);
    let v = created.body.version;
    for (const [who, action] of [["chief", "submit"], ["editor", "approve"]] as const) {
      v = (await post(who, `/articles/${created.body.id}/transitions`, { action, expectedVersion: v }).expect(200)).body.version;
    }
    await post("chief", `/articles/${created.body.id}/transitions`, { action: "schedule", expectedVersion: v, publishAt: "2001-01-01T00:00:00Z" }).expect(400);
    const s = await post("chief", `/articles/${created.body.id}/transitions`, { action: "schedule", expectedVersion: v, publishAt: new Date(Date.now() + 3_600_000).toISOString() }).expect(200);
    expect(s.body.status).toBe("scheduled");
    await agents.anon!.get("/v1/articles/a-scheduled-story").expect(404);
    // Time passes: a scheduled story whose moment has come is public without any job.
    await pool.query("update articles set published_at = now() - interval '1 minute' where id = $1", [created.body.id]);
    await agents.anon!.get("/v1/articles/a-scheduled-story").expect(200);
  });

  it("retracts with a notice, keeps the URL in the feed and withholds the body", async () => {
    await post("chief", `/articles/${id}/transitions`, { action: "retract", expectedVersion: version }).expect(400);
    await post("chief", `/articles/${id}/transitions`, { action: "retract", expectedVersion: version, note: { pt: "Retirada por erro de apuração.", en: "Withdrawn over a reporting error." } }).expect(200);
    await agents.anon!.get(`/v1/articles/${draft.slug}`).expect(404);
    const feed = await agents.anon!.get("/v1/feed").expect(200);
    const story = feed.body.articles.find((a: { slug: string }) => a.slug === draft.slug);
    expect(story).toMatchObject({ status: "retracted", body: null });
    expect(story.revisions.at(-1).kind).toBe("retraction");
    expect(feed.body.frontPage.cover).not.toBe(draft.slug);
  });

  it("keeps an append-only audit trail", async () => {
    const { rows } = await pool.query("select action from audit_log order by id");
    const actions = rows.map((r: { action: string }) => r.action);
    expect(actions).toEqual(expect.arrayContaining(["auth.login", "auth.locked", "auth.mfa_enabled", "article.created", "article.publish", "article.updated", "frontpage.updated", "article.retract"]));
    expect(actions).toContain("auth.locked_attempt");
    await expect(pool.query("update audit_log set action = 'x'")).rejects.toThrow(/append-only/);
    await expect(pool.query("delete from audit_log")).rejects.toThrow(/append-only/);
    // The audit endpoint is reserved to administrators.
    await get("chief", "/audit").expect(403);
  });

  it("revokes other sessions on password change and ends the session on logout", async () => {
    const second = request.agent(app.getHttpServer());
    await second.post("/v1/studio/auth/login").set("x-hlj-studio", "1").send({ email: "editor@example.org", password: PASSWORD, totp: totpCode(editorSecret, totpStep() + 1) }).expect(200);
    const sessions = await get("editor", "/auth/sessions").expect(200);
    expect(sessions.body.length).toBe(2);
    expect(sessions.body[0].handle).toMatch(/^[0-9a-f]{12}$/);
    await post("editor", "/auth/password", { current: PASSWORD, next: "short" }).expect(400);
    await post("editor", "/auth/password", { current: PASSWORD, next: "another long unusual phrase" }).expect(200);
    await get("editor", "/auth/me").expect(200);
    await second.get("/v1/studio/auth/me").expect(401);
    await post("editor", "/auth/logout").expect(204);
    await get("editor", "/auth/me").expect(401);
  });
});
