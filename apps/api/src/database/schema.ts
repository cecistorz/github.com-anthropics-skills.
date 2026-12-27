import { sql } from "drizzle-orm";
import { bigserial, boolean, check, date, index, integer, jsonb, pgTable, serial, smallint, text, timestamp, uniqueIndex, uuid } from "drizzle-orm/pg-core";

/** Localised text is stored as {"pt": "...", "en": "..."} — new locales need no migration. */
type L10n = { pt: string; en: string };
type Plate = { motif: string; tone: string; caption: L10n };
/** A public source an automated story was reported from (shown to readers under the story). */
/** Licensed lead image (see packages/content ArticleImage). */
export type StoryImage = {
  src: string; width: number; height: number;
  alt: L10n; caption: L10n; credit: string; license: L10n; licenseUrl?: string; sourceUrl: string;
  focal?: { x: number; y: number };
};
export type StorySource = { url: string; title: string; publisher: string; publishedDate: string | null };

export const sections = pgTable("sections", {
  slug: text("slug").primaryKey(),
  number: smallint("number").notNull().unique(),
  atmosphere: text("atmosphere").notNull(),
  name: jsonb("name").$type<L10n>().notNull(),
  kicker: jsonb("kicker").$type<L10n>().notNull(),
  description: jsonb("description").$type<L10n>().notNull(),
  inNavigation: boolean("in_navigation").notNull().default(false),
}, (t) => [check("sections_atmosphere_chk", sql`${t.atmosphere} in ('heritage','obsidian','quiet')`)]);

export const articles = pgTable("articles", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: text("slug").notNull().unique(),
  sectionSlug: text("section_slug").notNull().references(() => sections.slug, { onUpdate: "cascade", onDelete: "restrict" }),
  template: text("template").notNull(),
  access: text("access").notNull().default("open"),
  /** Editorial workflow state. Only 'published' rows with published_at <= now() are public. */
  status: text("status").notNull().default("draft"),
  title: jsonb("title").$type<L10n>().notNull(),
  dek: jsonb("dek").$type<L10n>().notNull(),
  byline: jsonb("byline").$type<L10n>().notNull(),
  body: jsonb("body").$type<L10n>().notNull(),
  plate: jsonb("plate").$type<Plate>().notNull(),
  /** Licensed lead image with credit and licence; null = typographic presentation. */
  image: jsonb("image").$type<StoryImage>(),
  tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
  /** "newsroom": written by people in the Studio. "automated": written by the automated newsroom (disclosed to readers). */
  origin: text("origin").notNull().default("newsroom"),
  /** Public sources the story was reported from. Required (non-empty) for automated stories. */
  sources: jsonb("sources").$type<StorySource[]>().notNull().default(sql`'[]'::jsonb`),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  /** Optimistic concurrency token: every save must present the version it edited. */
  version: integer("version").notNull().default(1),
  createdBy: uuid("created_by"),
  updatedBy: uuid("updated_by"),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("articles_template_chk", sql`${t.template} in ('feature','longform','opinion')`),
  check("articles_access_chk", sql`${t.access} in ('open','members')`),
  check("articles_status_chk", sql`${t.status} in ('draft','in_review','approved','scheduled','published','retracted')`),
  check("articles_origin_chk", sql`${t.origin} in ('newsroom','automated')`),
  check("articles_automated_sources_chk", sql`${t.origin} <> 'automated' or jsonb_array_length(${t.sources}) > 0`),
  check("articles_published_chk", sql`${t.status} not in ('scheduled','published') or ${t.publishedAt} is not null`),
  // Keyset pagination of the public feed, overall and per section.
  index("articles_feed_idx").on(t.status, t.publishedAt.desc(), t.id.desc()),
  index("articles_section_feed_idx").on(t.sectionSlug, t.status, t.publishedAt.desc(), t.id.desc()),
]);

/** Append-only editorial history (publication, updates, corrections) shown to readers. */
export const articleRevisions = pgTable("article_revisions", {
  id: serial("id").primaryKey(),
  articleId: uuid("article_id").notNull().references(() => articles.id, { onDelete: "cascade" }),
  date: date("date").notNull(),
  kind: text("kind").notNull(),
  note: jsonb("note").$type<L10n>().notNull(),
}, (t) => [
  check("article_revisions_kind_chk", sql`${t.kind} in ('published','updated','correction','retraction')`),
  index("article_revisions_article_idx").on(t.articleId, t.date),
]);

export const milestones = pgTable("milestones", {
  id: text("id").primaryKey(),
  year: integer("year").notNull(),
  date: text("date"),
  category: text("category").notNull(),
  place: jsonb("place").$type<L10n>().notNull(),
  title: jsonb("title").$type<L10n>().notNull(),
  text: jsonb("text").$type<L10n>().notNull(),
}, (t) => [index("milestones_category_year_idx").on(t.category, t.year), index("milestones_year_idx").on(t.year)]);

/* ===================== Studio (editorial back office) ===================== */

export const ROLES = ["contributor", "editor", "chief_editor", "admin"] as const;
export type Role = (typeof ROLES)[number];

export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** Stored lower-cased; uniqueness enforced on the normalised value. */
  email: text("email").notNull().unique(),
  displayName: text("display_name").notNull(),
  roles: text("roles").array().$type<Role[]>().notNull(),
  passwordHash: text("password_hash").notNull(),
  /** TOTP secret encrypted with AES-256-GCM (STUDIO_SECRET_KEY); never stored in clear. */
  totpSecretEnc: text("totp_secret_enc"),
  totpEnabled: boolean("totp_enabled").notNull().default(false),
  /** Last accepted TOTP time-step: prevents code replay. */
  totpLastStep: integer("totp_last_step").notNull().default(0),
  failedAttempts: smallint("failed_attempts").notNull().default(0),
  lockedUntil: timestamp("locked_until", { withTimezone: true }),
  disabledAt: timestamp("disabled_at", { withTimezone: true }),
  lastLoginAt: timestamp("last_login_at", { withTimezone: true }),
  passwordChangedAt: timestamp("password_changed_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
});

/** Server-side sessions. Only the SHA-256 of the session token is stored. No IP addresses are kept. */
export const sessions = pgTable("sessions", {
  id: text("id").primaryKey(),
  userId: uuid("user_id").notNull().references(() => users.id, { onDelete: "cascade" }),
  userAgent: text("user_agent"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  lastSeenAt: timestamp("last_seen_at", { withTimezone: true }).notNull().defaultNow(),
  expiresAt: timestamp("expires_at", { withTimezone: true }).notNull(),
  revokedAt: timestamp("revoked_at", { withTimezone: true }),
}, (t) => [index("sessions_user_idx").on(t.userId)]);

/** Full content snapshot on every save: versioning and the basis for diff/restore. */
export const articleVersions = pgTable("article_versions", {
  id: serial("id").primaryKey(),
  articleId: uuid("article_id").notNull().references(() => articles.id, { onDelete: "cascade" }),
  version: integer("version").notNull(),
  snapshot: jsonb("snapshot").$type<Record<string, unknown>>().notNull(),
  authorId: uuid("author_id").references(() => users.id, { onDelete: "set null" }),
  note: text("note"),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [uniqueIndex("article_versions_unique").on(t.articleId, t.version)]);

/** Append-only audit trail (UPDATE/DELETE blocked by trigger, see migration 0002). */
export const auditLog = pgTable("audit_log", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  at: timestamp("at", { withTimezone: true }).notNull().defaultNow(),
  /** Restrict: accounts are disabled, never deleted, so the trail always resolves its actors. */
  actorId: uuid("actor_id").references(() => users.id, { onDelete: "restrict" }),
  action: text("action").notNull(),
  targetType: text("target_type"),
  targetId: text("target_id"),
  detail: jsonb("detail").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
}, (t) => [index("audit_log_at_idx").on(t.at.desc()), index("audit_log_target_idx").on(t.targetType, t.targetId)]);

/** Manual front-page curation: editorial slots → article. Empty slots are filled with the latest stories. */
export const frontPageSlots = pgTable("front_page_slots", {
  slot: text("slot").primaryKey(),
  articleId: uuid("article_id").references(() => articles.id, { onDelete: "set null" }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  updatedBy: uuid("updated_by").references(() => users.id, { onDelete: "set null" }),
});

/* ===================== Automated newsroom & daily newsletter ===================== */

/**
 * One row per edition day (in the newsroom's time zone): the daily automated story and its delivery.
 * The unique edition date makes generation idempotent across retries and worker instances.
 */
export const newsroomEditions = pgTable("newsroom_editions", {
  id: uuid("id").primaryKey().defaultRandom(),
  editionDate: date("edition_date").notNull().unique(),
  /** pending → generating → ready (story saved, scheduled) → dispatching → dispatched; or failed. */
  status: text("status").notNull().default("pending"),
  domain: text("domain").notNull(),
  articleId: uuid("article_id").references(() => articles.id, { onDelete: "set null" }),
  publishAt: timestamp("publish_at", { withTimezone: true }).notNull(),
  attempts: smallint("attempts").notNull().default(0),
  lastError: text("last_error"),
  /** Verification and cost telemetry: model, token usage, verifier verdict. No personal data. */
  report: jsonb("report").$type<Record<string, unknown>>().notNull().default(sql`'{}'::jsonb`),
  /** Lease held by the worker currently processing this edition (crash-safe: it expires). */
  lockedUntil: timestamp("locked_until", { withTimezone: true }),
  generatedAt: timestamp("generated_at", { withTimezone: true }),
  dispatchedAt: timestamp("dispatched_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("newsroom_editions_status_chk", sql`${t.status} in ('pending','generating','ready','dispatching','dispatched','failed')`),
  index("newsroom_editions_status_idx").on(t.status, t.editionDate),
]);

/**
 * Newsletter subscribers. Minimal data: e-mail, language, consent timestamps. No IP addresses,
 * no open or click tracking. Double opt-in: only 'confirmed' rows receive mail.
 * Unsubscribing deletes the row (and its delivery records) outright.
 */
export const newsletterSubscribers = pgTable("newsletter_subscribers", {
  id: uuid("id").primaryKey().defaultRandom(),
  /** Stored lower-cased and trimmed. */
  email: text("email").notNull().unique(),
  locale: text("locale").notNull().default("pt"),
  status: text("status").notNull().default("pending"),
  /** SHA-256 of the single-use confirmation token; cleared on confirmation. */
  confirmTokenHash: text("confirm_token_hash"),
  confirmExpiresAt: timestamp("confirm_expires_at", { withTimezone: true }),
  consentVersion: text("consent_version").notNull(),
  consentedAt: timestamp("consented_at", { withTimezone: true }).notNull().defaultNow(),
  confirmedAt: timestamp("confirmed_at", { withTimezone: true }),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("newsletter_subscribers_status_chk", sql`${t.status} in ('pending','confirmed')`),
  check("newsletter_subscribers_locale_chk", sql`${t.locale} in ('pt','en')`),
  uniqueIndex("newsletter_subscribers_confirm_idx").on(t.confirmTokenHash),
  index("newsletter_subscribers_status_idx").on(t.status, t.id),
]);

/** One row per (edition, subscriber): makes delivery idempotent — a retry never sends twice. */
export const newsletterDeliveries = pgTable("newsletter_deliveries", {
  id: bigserial("id", { mode: "number" }).primaryKey(),
  editionId: uuid("edition_id").notNull().references(() => newsroomEditions.id, { onDelete: "cascade" }),
  subscriberId: uuid("subscriber_id").notNull().references(() => newsletterSubscribers.id, { onDelete: "cascade" }),
  status: text("status").notNull().default("pending"),
  attempts: smallint("attempts").notNull().default(0),
  lastError: text("last_error"),
  sentAt: timestamp("sent_at", { withTimezone: true }),
}, (t) => [
  check("newsletter_deliveries_status_chk", sql`${t.status} in ('pending','sent','failed')`),
  uniqueIndex("newsletter_deliveries_unique").on(t.editionId, t.subscriberId),
  index("newsletter_deliveries_edition_status_idx").on(t.editionId, t.status),
]);
