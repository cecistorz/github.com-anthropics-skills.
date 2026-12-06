import { z } from "zod";

export const LOCALES = ["pt", "en"] as const;
export type Locale = (typeof LOCALES)[number];
export const DEFAULT_LOCALE: Locale = "pt";

export const localized = <T extends z.ZodType>(inner: T) => z.object({ pt: inner, en: inner });
const text = z.string().trim().min(1);
export const LocalizedText = localized(text);
export type LocalizedText = z.infer<typeof LocalizedText>;

/** Visual atmospheres of the publication (see docs/design-system.md). */
export const Atmosphere = z.enum(["heritage", "obsidian", "quiet"]);
export type Atmosphere = z.infer<typeof Atmosphere>;

/** Art-directed illustration plates drawn in SVG by the studio; no stock photography. */
export const PlateMotif = z.enum(["arches", "horizon", "dial", "facet", "colonnade", "drape", "laurel", "wing", "star", "vine"]);
export type PlateMotif = z.infer<typeof PlateMotif>;
export const PlateTone = z.enum(["ivory", "obsidian", "bordeaux", "green", "midnight", "cognac"]);
export type PlateTone = z.infer<typeof PlateTone>;

export const Plate = z.object({
  motif: PlateMotif,
  tone: PlateTone,
  caption: LocalizedText,
});
export type Plate = z.infer<typeof Plate>;

export const Section = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  name: LocalizedText,
  kicker: LocalizedText,
  description: LocalizedText,
  atmosphere: Atmosphere,
  /** Index into the editorial numbering ("No. 04"). */
  number: z.number().int().positive(),
  inNavigation: z.boolean(),
});
export type Section = z.infer<typeof Section>;

export const ArticleTemplate = z.enum(["feature", "longform", "opinion"]);
export type ArticleTemplate = z.infer<typeof ArticleTemplate>;

export const Revision = z.object({
  date: z.iso.date(),
  kind: z.enum(["published", "updated", "correction", "retraction"]),
  note: LocalizedText,
});
export type Revision = z.infer<typeof Revision>;

export const ArticleSource = z.object({
  slug: z.string().regex(/^[a-z0-9-]+$/),
  section: z.string(),
  template: ArticleTemplate,
  /** "open" articles are public; "members" requires a server-side entitlement check (Level II). */
  access: z.enum(["open", "members"]),
  title: LocalizedText,
  dek: LocalizedText,
  byline: LocalizedText,
  publishedAt: z.iso.date(),
  updatedAt: z.iso.date(),
  plate: Plate,
  /** Body in a minimal editorial markup: blank-line paragraphs, "## " headings, "> " pull quotes. */
  body: LocalizedText,
  revisions: z.array(Revision).min(1),
  tags: z.array(z.string()).default([]),
});
export type ArticleSource = z.input<typeof ArticleSource>;

export const MilestoneCategory = z.enum([
  "horlogerie",
  "jewellery",
  "couture",
  "maisons",
  "art",
  "automobiles",
  "yachting",
  "aviation",
  "gastronomy",
  "hospitality",
  "society",
]);
export type MilestoneCategory = z.infer<typeof MilestoneCategory>;

export const Milestone = z.object({
  id: z.string().regex(/^[a-z0-9-]+$/),
  year: z.number().int().min(1000).max(2100),
  /** Optional precise date (ISO, possibly partial: YYYY-MM or YYYY-MM-DD). */
  date: z.string().regex(/^\d{4}(-\d{2}){0,2}$/).optional(),
  category: MilestoneCategory,
  place: LocalizedText,
  title: LocalizedText,
  text: LocalizedText,
});
export type Milestone = z.infer<typeof Milestone>;

export const CalendarEntry = z.object({
  id: z.string(),
  /** 1–12: the month in which the event is customarily held. */
  month: z.number().int().min(1).max(12),
  city: LocalizedText,
  name: LocalizedText,
  domain: LocalizedText,
  note: LocalizedText,
});
export type CalendarEntry = z.infer<typeof CalendarEntry>;

export const Programme = z.object({
  id: z.string(),
  name: z.string(),
  description: LocalizedText,
  cadence: LocalizedText,
});
export type Programme = z.infer<typeof Programme>;
