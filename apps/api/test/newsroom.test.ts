import type { INestApplication } from "@nestjs/common";
import pg from "pg";
import request from "supertest";
import { afterAll, beforeAll, describe, expect, it } from "vitest";
import { createApp } from "../src/bootstrap.js";
import { loadEnv } from "../src/config/env.js";
import { runMigrations } from "../src/database/migrate.js";
import { seed } from "../src/database/seed.js";
import { MemoryMailer } from "../src/newsletter/mailer.js";
import { buildNewsroom } from "../src/newsroom/worker.js";
import { candidate, dossierFor, draftFor, evidenceFor, FakeLibrary, FakeModel, goodChoice } from "./newsroom-fakes.js";

/** Automated newsroom and newsletter, end to end against a real PostgreSQL (model and SMTP faked). */
const url = process.env.TEST_DATABASE_URL;
const suite = url ? describe : describe.skip;

const SECRET = Buffer.alloc(32, 3).toString("base64");
const quiet = { log: () => {}, warn: () => {}, error: () => {} };
/** Local time in São Paulo (UTC−3, no DST) → instant. */
const sp = (date: string, hhmm: string) => new Date(`${date}T${hhmm}:00-03:00`);

suite("automated newsroom (integration)", () => {
  let app: INestApplication;
  let pool: pg.Pool;
  const mailer = new MemoryMailer(true);
  const env = () => loadEnv({
    NODE_ENV: "test", DATABASE_URL: url, RATE_LIMIT_PER_MINUTE: "1000", NEWSLETTER_SUBSCRIBE_RATE_PER_MINUTE: "1000",
    NEWSLETTER_SECRET: SECRET, PUBLIC_SITE_URL: "https://journal.example", NEWSROOM_ENABLED: "true", MAIL_RATE_PER_SECOND: "500",
  });
  const api = () => request(app.getHttpServer());

  beforeAll(async () => {
    pool = new pg.Pool({ connectionString: url });
    await pool.query("drop schema if exists public cascade; drop schema if exists drizzle cascade; create schema public;");
    await runMigrations(url!);
    await seed(url!);
    app = await createApp(env(), { logger: false, mailer });
    await app.init();
  });
  afterAll(async () => {
    await app?.close();
    await pool?.end();
  });

  const confirmTokenFrom = (text: string) => decodeURIComponent(/token=([^\s]+)/.exec(text)![1]!);

  it("subscribes with double opt-in, without revealing whether an address exists", async () => {
    await api().post("/v1/newsletter/subscribe").send({ email: "a@example.org", locale: "pt", consent: true }).expect(403);
    await api().post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "a@example.org", locale: "pt" }).expect(400);
    const res = await api().post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "Reader@Example.org", locale: "en", consent: true }).expect(202);
    expect(res.body).toEqual({ status: "check_inbox" });
    const confirmation = mailer.outbox.at(-1)!;
    expect(confirmation.to).toBe("reader@example.org");
    expect(confirmation.text).toContain("https://journal.example/en/newsletter/confirm?token=");
    // Repeating the request within minutes sends nothing new, and answers the same.
    const before = mailer.outbox.length;
    await api().post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "reader@example.org", locale: "en", consent: true }).expect(202, { status: "check_inbox" });
    expect(mailer.outbox.length).toBe(before);

    const token = confirmTokenFrom(confirmation.text);
    await api().post("/v1/newsletter/confirm").set("x-hlj-newsletter", "1").send({ token }).expect(200, { status: "confirmed" });
    await api().post("/v1/newsletter/confirm").set("x-hlj-newsletter", "1").send({ token }).expect(400);
    // A confirmed address asking again: same answer, no e-mail, still confirmed.
    await api().post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "reader@example.org", locale: "pt", consent: true }).expect(202, { status: "check_inbox" });
    expect(mailer.outbox.length).toBe(before);
    const { rows } = await pool.query("select status, locale from newsletter_subscribers where email = 'reader@example.org'");
    expect(rows[0]).toEqual({ status: "confirmed", locale: "en" });

    // A second, unconfirmed sign-up never receives the edition.
    await api().post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "pending@example.org", locale: "pt", consent: true }).expect(202);
  });

  it("researches before 07:00, publishes at 07:00 and sends the story once to confirmed readers", async () => {
    const model = new FakeModel({ imageQueries: () => ["Example manufacture"], chooseImage: () => goodChoice(2) });
    const library = new FakeLibrary({ "Example manufacture": [
      candidate({ title: "File:Example NC.jpg", license: "CC BY-NC 2.0" }), // never offered
      candidate({ title: "File:Example logo.png", mime: "image/png" }), // never offered (logo)
      candidate({ title: "File:Example wrong building.jpg" }),
      candidate(),
    ] });
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library, picturePauseMs: 0 });
    const date = "2030-03-04";
    try {
      await newsroom.scheduler.tick(sp(date, "05:00"));
      expect(model.calls.report).toBe(0); // too early: research starts 90 minutes before publication

      await newsroom.scheduler.tick(sp(date, "05:40"));
      expect(model.calls).toEqual({ report: 1, write: 1, verify: 1 });
      const { rows: [edition] } = await pool.query("select status, article_id, publish_at from newsroom_editions where edition_date = $1", [date]);
      expect(edition.status).toBe("ready");
      expect(new Date(edition.publish_at).toISOString()).toBe("2030-03-04T10:00:00.000Z");
      const { rows: [story] } = await pool.query("select slug, status, origin, sources, byline, image from articles where id = $1", [edition.article_id]);
      expect(story).toMatchObject({ status: "scheduled", origin: "automated" });
      // The licensed picture chosen by the picture editor, with credit, licence and source.
      expect(story.image).toMatchObject({
        src: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Example.jpg/3840px-Example.jpg",
        credit: "A. Photographer",
        license: { pt: "CC BY-SA 4.0", en: "CC BY-SA 4.0" },
        sourceUrl: "https://commons.wikimedia.org/wiki/File:Example_manufacture_building.jpg",
        caption: { en: "The manufacture's building, in 2019." },
      });
      expect(story.sources).toHaveLength(2);
      expect(story.slug).toBe("a-manufacture-bets-on-hand-finishing-2030-03-04");
      // Not public before its time (the test clock is in 2030; the database clock is now).
      await api().get(`/v1/articles/${story.slug}?locale=en`).expect(404);

      const sentBefore = mailer.outbox.length;
      await newsroom.scheduler.tick(sp(date, "06:30"));
      expect(mailer.outbox.length).toBe(sentBefore); // nothing sent before 07:00
      expect(model.calls.report).toBe(1); // and nothing regenerated

      await newsroom.scheduler.tick(sp(date, "07:01"));
      const delivered = mailer.outbox.slice(sentBefore);
      expect(delivered.map((m) => m.to)).toEqual(["reader@example.org"]);
      const mail = delivered[0]!;
      expect(mail.subject).toBe("A manufacture bets on hand finishing");
      expect(mail.html).toContain("https://journal.example/en/article/a-manufacture-bets-on-hand-finishing-2030-03-04");
      expect(mail.html).toContain("Trade Press");
      expect(mail.html).toContain("https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Example.jpg/1280px-Example.jpg");
      expect(mail.html).toContain("Image: A. Photographer · CC BY-SA 4.0");
      expect(mail.text).toContain("automated newsroom");
      expect(mail.headers?.["List-Unsubscribe"]).toMatch(/^<https:\/\/journal\.example\/api\/newsletter\/one-click\?token=/);
      expect(mail.headers?.["List-Unsubscribe-Post"]).toBe("List-Unsubscribe=One-Click");

      const { rows: [after] } = await pool.query("select status, report from newsroom_editions where edition_date = $1", [date]);
      expect(after.status).toBe("dispatched");
      expect(after.report.delivery).toEqual({ recipients: 1, sent: 1, failed: 0 });
      const { rows: [slot] } = await pool.query("select article_id from front_page_slots where slot = 'cover'");
      expect(slot.article_id).toBe(edition.article_id);

      // Repeated ticks never send twice.
      await newsroom.scheduler.tick(sp(date, "07:02"));
      await newsroom.scheduler.tick(sp(date, "09:00"));
      expect(mailer.outbox.length).toBe(sentBefore + 1);
      const audit = await pool.query("select action from audit_log where action like 'newsroom.%' order by id");
      expect(audit.rows.map((r) => r.action)).toEqual(["newsroom.story_scheduled", "newsroom.front_page_rotated", "newsroom.newsletter_dispatched"]);

      // One-click unsubscribe (RFC 8058) erases the subscriber.
      const token = decodeURIComponent(/token=([^>]+)>/.exec(mail.headers!["List-Unsubscribe"]!)![1]!);
      await api().post(`/v1/newsletter/one-click?token=${encodeURIComponent(token)}`).type("form").send("List-Unsubscribe=One-Click").expect(200, { status: "unsubscribed" });
      const { rows: left } = await pool.query("select 1 from newsletter_subscribers where email = 'reader@example.org'");
      expect(left).toHaveLength(0);
      await api().post(`/v1/newsletter/one-click?token=${encodeURIComponent(token)}x`).expect(400);
    } finally {
      await newsroom.pool.end();
    }
  });

  it("exposes the automated origin and the sources in the public feed", async () => {
    await pool.query("update articles set published_at = now() - interval '1 minute' where origin = 'automated'");
    const res = await api().get("/v1/feed").expect(200);
    const story = res.body.articles.find((a: { origin: string }) => a.origin === "automated");
    expect(story.sources[0]).toMatchObject({ publisher: "The House" });
    expect(res.body.frontPage.cover).toBe(story.slug);
    const one = await api().get(`/v1/articles/${story.slug}?locale=pt`).expect(200);
    expect(one.body).toMatchObject({ origin: "automated", byline: "Redação automatizada do High Luxury Journal" });
  });

  it("publishes nothing when the fact check keeps rejecting, and retries only after a pause", async () => {
    const model = new FakeModel({ verify: () => ({ verdict: "reject", problems: [{ language: "en", excerpt: "x", reason: "unsupported figure" }] }) });
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library: new FakeLibrary(), picturePauseMs: 0 });
    const date = "2030-03-05";
    try {
      await newsroom.scheduler.tick(sp(date, "05:45"));
      expect(model.calls).toEqual({ report: 1, write: 3, verify: 3 }); // first draft + two revisions
      const { rows: [edition] } = await pool.query("select status, attempts, article_id, last_error, report from newsroom_editions where edition_date = $1", [date]);
      expect(edition).toMatchObject({ status: "failed", attempts: 1, article_id: null });
      expect(edition.last_error).toContain("fact check");
      expect(edition.report.rejectedDrafts).toHaveLength(3);
      await newsroom.scheduler.tick(sp(date, "05:50"));
      expect(model.calls.report).toBe(1); // within the retry pause
      const sent = mailer.outbox.length;
      await newsroom.scheduler.tick(sp(date, "07:05"));
      expect(model.calls.report).toBe(2); // retried after the pause, still rejected
      expect(mailer.outbox.length).toBe(sent);
      const { rows } = await pool.query("select count(*)::int as n from articles where slug like '%2030-03-05%'");
      expect(rows[0].n).toBe(0);
    } finally {
      await newsroom.pool.end();
    }
  });

  it("refuses stories built on sources the reporter never retrieved", async () => {
    const model = new FakeModel({
      report: (i) => ({
        dossier: dossierFor(i.editionDate),
        evidence: { retrievedUrls: new Set(["https://house.example.com/news/series"]), passages: [] },
      }),
    });
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library: new FakeLibrary(), picturePauseMs: 0 });
    try {
      await newsroom.scheduler.tick(sp("2030-03-06", "06:00"));
      const { rows: [edition] } = await pool.query("select status, last_error from newsroom_editions where edition_date = '2030-03-06'");
      expect(edition.status).toBe("failed");
      expect(edition.last_error).toContain("fewer_than_two_independent_sources");
      expect(model.calls.write).toBe(0);
    } finally {
      await newsroom.pool.end();
    }
  });

  it("revises a draft the checks reject, then publishes the corrected one", async () => {
    let n = 0;
    const model = new FakeModel({
      write: (i) => {
        n++;
        if (n === 1) return draftFor({ dek: { pt: draftFor().dek.pt, en: "“The finest movement we have ever made in our long history,” said the house." } });
        expect(i.revise?.problems.join()).toContain("direct quotation");
        return draftFor({ title: { pt: "Relojoaria: acabamento à mão", en: "Watchmaking: finished by hand" } });
      },
    });
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library: new FakeLibrary(), picturePauseMs: 0 });
    try {
      await newsroom.scheduler.tick(sp("2030-03-07", "06:00"));
      expect(model.calls).toEqual({ report: 1, write: 2, verify: 1 });
      const { rows: [edition] } = await pool.query("select status from newsroom_editions where edition_date = '2030-03-07'");
      expect(edition.status).toBe("ready");
    } finally {
      await newsroom.pool.end();
    }
  });

  it("publishes without a picture when picture research fails", async () => {
    const model = new FakeModel({ imageQueries: () => ["anything"], chooseImage: () => goodChoice(1) });
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library: new FakeLibrary({}, true), picturePauseMs: 0 });
    try {
      await newsroom.scheduler.tick(sp("2030-03-09", "06:00"));
      const { rows: [edition] } = await pool.query("select status, report, article_id from newsroom_editions where edition_date = '2030-03-09'");
      expect(edition.status).toBe("ready");
      expect(edition.report.picture.reason).toContain("Commons unavailable");
      const { rows: [story] } = await pool.query("select image from articles where id = $1", [edition.article_id]);
      expect(story.image).toBeNull();
      expect(model.imageCalls.choose).toBe(0);
    } finally {
      await newsroom.pool.end();
    }
  });

  it("produces no story after the day's window has passed", async () => {
    const model = new FakeModel();
    const newsroom = buildNewsroom(env(), { model, mailer, logger: quiet, library: new FakeLibrary(), picturePauseMs: 0 });
    try {
      await newsroom.scheduler.tick(sp("2030-03-08", "15:00"));
      expect(model.calls.report).toBe(0);
    } finally {
      await newsroom.pool.end();
    }
  });

  it("reports the newsletter as unavailable when mail is not configured", async () => {
    const off = await createApp(loadEnv({ NODE_ENV: "test", DATABASE_URL: url, RATE_LIMIT_PER_MINUTE: "1000" }), { logger: false });
    await off.init();
    try {
      await request(off.getHttpServer()).get("/v1/newsletter/status").expect(200, { available: false });
      await request(off.getHttpServer()).post("/v1/newsletter/subscribe").set("x-hlj-newsletter", "1").send({ email: "x@example.org", locale: "pt", consent: true }).expect(503);
    } finally {
      await off.close();
    }
  });
});

describe("fakes", () => {
  it("produce drafts long enough to pass the length checks", () => {
    expect(draftFor().body.en.split(/\s+/).length).toBeGreaterThan(350);
    expect(evidenceFor().retrievedUrls.size).toBe(2);
  });
});
