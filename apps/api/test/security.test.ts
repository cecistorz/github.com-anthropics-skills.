import type { INestApplication } from "@nestjs/common";
import { randomBytes } from "node:crypto";
import { drizzle } from "drizzle-orm/node-postgres";
import pg from "pg";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/bootstrap.js";
import { loadEnv } from "../src/config/env.js";
import { MemoryMailer } from "../src/newsletter/mailer.js";
import { runMigrations } from "../src/database/migrate.js";
import * as schema from "../src/database/schema.js";
import { seed } from "../src/database/seed.js";
import { totpCode, totpStep } from "../src/studio/crypto.js";
import { createUser } from "../src/studio/users.service.js";

/** Regression tests for the 27-item security review. Each one failed before its fix. */
const url = process.env.TEST_DATABASE_URL;
const suite = url ? describe : describe.skip;
const PASSWORD = "a long and unusual phrase";
const body = (w: string) => Array.from({ length: 45 }, () => w).join(" ");

suite("security review regressions", () => {
  let app: INestApplication;
  let pool: pg.Pool;
  const mailer = new MemoryMailer();
  const http = () => request(app.getHttpServer());
  const login = (email: string, password = PASSWORD, totp?: string) =>
    http().post("/v1/studio/auth/login").set("x-hlj-studio", "1").send({ email, password, ...(totp ? { totp } : {}) });
  const signIn = async (email: string, totp?: string) => {
    const res = await login(email, PASSWORD, totp).expect(200);
    return String(res.headers["set-cookie"]).split(";")[0]!;
  };
  const call = (cookie: string, method: "post" | "patch", path: string, data: object = {}) =>
    http()[method](`/v1/studio${path}`).set("x-hlj-studio", "1").set("Cookie", cookie).send(data);
  const enrol = async (email: string) => {
    const cookie = await signIn(email);
    const setup = await call(cookie, "post", "/auth/totp/setup", { password: PASSWORD }).expect(200);
    await call(cookie, "post", "/auth/totp/enable", { code: totpCode(setup.body.secret, totpStep()) }).expect(200);
    return { cookie, secret: setup.body.secret as string };
  };

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url });
    await pool.query("drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;");
    await runMigrations(url!);
    await seed(url!);
    const db = drizzle(pool, { schema });
    for (const [name, role] of [["race", "contributor"], ["replay", "contributor"], ["stale", "contributor"], ["reauth", "contributor"], ["ana", "contributor"], ["bia", "contributor"], ["editor", "editor"], ["chief", "chief_editor"]] as const) {
      await createUser(db, { email: `${name}@example.org`, displayName: name, roles: [role], password: PASSWORD });
    }
    app = await createApp(
      loadEnv({ NODE_ENV: "test", DATABASE_URL: url, STUDIO_SECRET_KEY: randomBytes(32).toString("base64"), RATE_LIMIT_PER_MINUTE: "1000", STUDIO_LOGIN_RATE_PER_MINUTE: "1000", SECURITY_ALERT_EMAIL: "duty@example.org" }),
      { logger: false, mailer },
    );
    await app.init();
  });
  afterAll(async () => {
    await app?.close();
    await pool?.end();
  });

  it("locks the account even when wrong passwords arrive in parallel", async () => {
    await Promise.all(Array.from({ length: 12 }, () => login("race@example.org", "wrong password here")));
    const { rows } = await pool.query("select locked_until > now() as locked from users where email = 'race@example.org'");
    expect(rows[0].locked).toBe(true);
    expect(mailer.outbox[0]?.to).toBe("duty@example.org");
    expect(JSON.stringify(mailer.outbox)).not.toContain("race@example.org");
  });

  it("accepts a one-time code only once, even in parallel", async () => {
    const { secret } = await enrol("replay@example.org");
    const code = totpCode(secret, totpStep() + 1);
    const res = await Promise.all(Array.from({ length: 6 }, () => login("replay@example.org", PASSWORD, code)));
    expect(res.filter((r) => r.status === 200)).toHaveLength(1);
  });

  it("answers a malformed cookie as signed out, not as a server error", async () => {
    await http().get("/v1/studio/auth/me").set("Cookie", "hlj_studio=%E0%A4%A").expect(401);
  });

  it("answers an oversized body with 413, not 500", async () => {
    await http().post("/v1/studio/auth/login").set("x-hlj-studio", "1").send({ email: "a@example.org", password: "x".repeat(600_000) }).expect(413);
  });

  it("asks for the password before starting a second-factor enrolment", async () => {
    const cookie = await signIn("reauth@example.org");
    await call(cookie, "post", "/auth/totp/setup").expect(400);
    const wrong = await call(cookie, "post", "/auth/totp/setup", { password: "not the password" }).expect(403);
    expect(wrong.body.error).toBe("wrong_password");
    await call(cookie, "post", "/auth/totp/setup", { password: PASSWORD }).expect(200);
  });

  it("e-mails the person when their account opens in an unknown browser or their password changes", async () => {
    const enter = async (jar: Map<string, string>, email: string, password = PASSWORD) => {
      const cookie = [...jar].map(([k, v]) => `${k}=${v}`).join("; ");
      const res = await http().post("/v1/studio/auth/login").set("x-hlj-studio", "1").set("Cookie", cookie).send({ email, password }).expect(200);
      keep(jar, res);
    };
    const keep = (jar: Map<string, string>, res: { headers: Record<string, unknown> }) => {
      for (const c of [res.headers["set-cookie"]].flat()) jar.set(String(c).split("=")[0]!, String(c).split(";")[0]!.split("=")[1]!);
    };
    const received = (email: string) => mailer.outbox.filter((m) => m.to === email).map((m) => m.subject);
    const desk = new Map<string, string>();

    await enter(desk, "ana@example.org");
    await enter(desk, "bia@example.org");
    await enter(desk, "ana@example.org");
    await enter(desk, "bia@example.org");
    expect([...received("ana@example.org"), ...received("bia@example.org")]).toEqual([]);

    const forged = new Map([...desk.keys()].map((k) => [k, "x".repeat(43)]));
    await enter(forged, "ana@example.org");
    expect(received("ana@example.org")).toEqual([expect.stringContaining("navegador novo")]);
    expect(received("bia@example.org")).toEqual([]);

    const cookie = [...desk].map(([k, v]) => `${k}=${v}`).join("; ");
    const next = "another long and unusual phrase";
    keep(desk, await call(cookie, "post", "/auth/password", { current: PASSWORD, next }).expect(200));
    expect(received("bia@example.org")).toEqual([expect.stringContaining("senha")]);
    await enter(desk, "bia@example.org", next);
    expect(received("bia@example.org")).toHaveLength(1);
    await enter(new Map([...desk].map(([k, v]) => [k, k.includes("browser") ? "" : v])), "bia@example.org", next);
    expect(received("bia@example.org")).toHaveLength(2);
  });

  it("purges sessions that ended more than 30 days ago", async () => {
    await signIn("stale@example.org");
    await pool.query("update sessions set expires_at = now() - interval '31 days' where user_id = (select id from users where email = 'stale@example.org')");
    await signIn("stale@example.org");
    const { rows } = await pool.query("select count(*)::int as n from sessions where user_id = (select id from users where email = 'stale@example.org')");
    expect(rows[0].n).toBe(1);
  });

  it("treats a scheduled story whose time has come as published: second factor, public note, no silent withdrawal", async () => {
    const chief = await enrol("chief@example.org");
    const editorPlain = await signIn("editor@example.org");
    const draft = {
      slug: "scheduled-and-live", section: "society", template: "feature", access: "open",
      title: { pt: "Título", en: "Title" }, dek: { pt: "Linha.", en: "Line." }, byline: { pt: "Redação", en: "The Editors" },
      body: { pt: body("palavra"), en: body("word") }, plate: { motif: "arches", tone: "ivory", caption: { pt: "Legenda", en: "Caption" } }, tags: [],
    };
    const created = (await call(chief.cookie, "post", "/articles", draft).expect(201)).body;
    let version = created.version as number;
    const path = `/articles/${created.id}`;
    for (const step of [{ action: "submit" }, { action: "approve" }, { action: "schedule", publishAt: new Date(Date.now() + 3_600_000).toISOString() }]) {
      version = (await call(chief.cookie, "post", `${path}/transitions`, { ...step, expectedVersion: version }).expect(200)).body.version;
    }
    await pool.query("update articles set published_at = now() - interval '1 minute' where id = $1", [created.id]);
    const change = { expectedVersion: version, dek: { pt: "Trocada.", en: "Swapped." } };
    const note = { revision: { kind: "correction", note: { pt: "Corrigida.", en: "Corrected." } } };

    const noMfa = await call(editorPlain, "patch", path, { ...change, ...note }).expect(403);
    expect(noMfa.body.error).toBe("mfa_enrolment_required");
    const editor = await enrol("editor@example.org");
    const silent = await call(editor.cookie, "patch", path, change).expect(400);
    expect(silent.body.error).toBe("revision_note_required");
    const withdrawn = await call(chief.cookie, "post", `${path}/transitions`, { action: "unschedule", expectedVersion: version }).expect(409);
    expect(withdrawn.body.error).toBe("already_public");
    await call(editor.cookie, "patch", path, { ...change, ...note }).expect(200);
    const pub = await http().get(`/v1/articles/${draft.slug}?locale=en`).expect(200);
    expect(pub.body.revisions.at(-1)).toMatchObject({ kind: "correction" });
  });
});
