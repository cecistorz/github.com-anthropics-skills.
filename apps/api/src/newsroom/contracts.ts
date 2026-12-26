import { z } from "zod";
import { AUTOMATED_SECTIONS, DOMAINS } from "./domains.js";

/**
 * Contracts between the newsroom's stages. Every model output is parsed with these schemas;
 * anything that does not validate is rejected, never "repaired" by guesswork.
 */

const Text = z.string().trim().min(1);
const DOMAIN_IDS = DOMAINS.map((d) => d.id) as [string, ...string[]];

/** Raw material captured from the reporter's web research (not model-authored). */
export type Evidence = {
  /** Every URL the reporter actually retrieved through search or fetch. */
  retrievedUrls: Set<string>;
  /** Verbatim passages from sources (citations and fetched pages): the basis of the copy check. */
  passages: { url: string; text: string }[];
};

export const Dossier = z.object({
  /** "found": a real, recent, verifiable story. "nothing": no story met the bar today. */
  status: z.enum(["found", "nothing"]),
  domain: z.enum(DOMAIN_IDS),
  topic: z.string(),
  /** Why this matters to readers of a high-luxury journal, in one or two sentences. */
  angle: z.string(),
  /** ISO date of the underlying event or announcement. */
  eventDate: z.string(),
  facts: z.array(z.object({
    claim: Text,
    /** URL of the retrieved source that states this fact. */
    sourceUrl: Text,
  })),
  sources: z.array(z.object({
    url: Text,
    title: Text,
    publisher: Text,
    /** ISO date (YYYY-MM-DD) or empty when the page does not state one. */
    publishedDate: z.string(),
  })),
});
export type Dossier = z.infer<typeof Dossier>;

const Bilingual = z.object({ pt: Text, en: Text });

export const PLATE_MOTIFS = ["arches", "horizon", "dial", "facet", "colonnade", "drape", "laurel", "wing", "star", "vine"] as const;
export const PLATE_TONES = ["ivory", "obsidian", "bordeaux", "green", "midnight", "cognac"] as const;

export const Draft = z.object({
  section: z.enum(AUTOMATED_SECTIONS),
  title: Bilingual,
  dek: Bilingual,
  /** Editorial markup: paragraphs separated by blank lines, optional "## " subheadings. */
  body: Bilingual,
  plate: z.object({ motif: z.enum(PLATE_MOTIFS), tone: z.enum(PLATE_TONES), caption: Bilingual }),
  tags: z.array(Text).max(6),
});
export type Draft = z.infer<typeof Draft>;

export const Verdict = z.object({
  verdict: z.enum(["approve", "reject"]),
  problems: z.array(z.object({ language: z.enum(["pt", "en"]), excerpt: z.string(), reason: z.string() })),
});
export type Verdict = z.infer<typeof Verdict>;

/** Token usage reported back for cost telemetry (no content, no personal data). */
export type Usage = { stage: string; model: string; inputTokens: number; outputTokens: number; searches: number };

/** Search terms for the picture library, most specific first (a named building, model, person, venue). */
export const ImageQueries = z.object({
  queries: z.array(z.string().trim().min(2).max(80)).max(4),
});
export type ImageQueries = z.infer<typeof ImageQueries>;

/** The picture editor's choice among numbered candidates, or none. */
export const ImageChoice = z.object({
  /** 1-based number of the chosen candidate; 0 = none is pertinent enough. */
  choice: z.number().int().min(0),
  reason: z.string(),
  alt: Bilingual,
  caption: Bilingual,
  focal: z.object({ x: z.number().min(0).max(100), y: z.number().min(0).max(100) }),
});
export type ImageChoice = z.infer<typeof ImageChoice>;
