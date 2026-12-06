import { sql } from "drizzle-orm";
import { boolean, check, date, index, integer, jsonb, pgTable, serial, smallint, text, timestamp, uuid } from "drizzle-orm/pg-core";

/** Localised text is stored as {"pt": "...", "en": "..."} — new locales need no migration. */
type L10n = { pt: string; en: string };
type Plate = { motif: string; tone: string; caption: L10n };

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
  tags: text("tags").array().notNull().default(sql`'{}'::text[]`),
  publishedAt: timestamp("published_at", { withTimezone: true }),
  updatedAt: timestamp("updated_at", { withTimezone: true }).notNull().defaultNow(),
  createdAt: timestamp("created_at", { withTimezone: true }).notNull().defaultNow(),
}, (t) => [
  check("articles_template_chk", sql`${t.template} in ('feature','longform','opinion')`),
  check("articles_access_chk", sql`${t.access} in ('open','members')`),
  check("articles_status_chk", sql`${t.status} in ('draft','in_review','approved','scheduled','published','retracted')`),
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
  check("article_revisions_kind_chk", sql`${t.kind} in ('published','updated','correction')`),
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
