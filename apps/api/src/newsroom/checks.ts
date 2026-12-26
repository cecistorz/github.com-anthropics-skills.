import { parseBody } from "@hlj/content";
import type { Dossier, Draft, Evidence } from "./contracts.js";

/**
 * Deterministic checks that do not depend on a model's judgement. A story that fails any of
 * them is not published. They complement — never replace — the model-based fact check.
 */

export const MIN_WORDS = 350;
export const MAX_WORDS = 1100;
/** Shared runs of this many consecutive words with a source count as copying. */
export const SHINGLE = 8;

const normalizeUrl = (u: string) => {
  try {
    const url = new URL(u.trim());
    url.hash = "";
    for (const k of [...url.searchParams.keys()]) if (/^utm_|^fbclid$|^gclid$/i.test(k)) url.searchParams.delete(k);
    return `${url.protocol}//${url.host.toLowerCase().replace(/^www\./, "")}${url.pathname.replace(/\/$/, "")}${url.search}`;
  } catch {
    return u.trim();
  }
};

export const hostOf = (u: string) => {
  try { return new URL(u).host.toLowerCase().replace(/^www\./, ""); } catch { return ""; }
};

/**
 * Keep only facts and sources the reporter actually retrieved. A URL the model "remembers" but
 * never fetched or saw in search results is treated as unverified and dropped.
 */
export function groundDossier(d: Dossier, evidence: Evidence): { dossier: Dossier; dropped: number } {
  const seen = new Set([...evidence.retrievedUrls].map(normalizeUrl));
  const sources = d.sources.filter((s) => /^https:\/\//.test(s.url) && seen.has(normalizeUrl(s.url)));
  const known = new Set(sources.map((s) => normalizeUrl(s.url)));
  const facts = d.facts.filter((f) => known.has(normalizeUrl(f.sourceUrl)));
  return { dossier: { ...d, sources, facts }, dropped: d.facts.length - facts.length };
}

/** Problems that make a dossier unusable for a news story (empty array = usable). */
export function dossierProblems(d: Dossier, editionDate: string, maxAgeDays: number): string[] {
  const problems: string[] = [];
  if (d.status !== "found") problems.push("no_story_found");
  if (d.facts.length < 4) problems.push("too_few_verified_facts");
  const hosts = new Set(d.sources.map((s) => hostOf(s.url)).filter(Boolean));
  if (hosts.size < 2) problems.push("fewer_than_two_independent_sources");
  const event = Date.parse(`${d.eventDate.slice(0, 10)}T00:00:00Z`);
  const today = Date.parse(`${editionDate}T00:00:00Z`);
  if (Number.isNaN(event)) problems.push("event_date_unknown");
  else if (today - event > maxAgeDays * 86_400_000) problems.push("story_not_recent");
  else if (event - today > 86_400_000) problems.push("event_date_in_future");
  return problems;
}

const words = (s: string) =>
  s.normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase().replace(/[^a-z0-9\s]/g, " ").split(/\s+/).filter(Boolean);

function shingles(s: string, n = SHINGLE): Set<string> {
  const w = words(s);
  const out = new Set<string>();
  for (let i = 0; i + n <= w.length; i++) out.add(w.slice(i, i + n).join(" "));
  return out;
}

/** Passages of the draft that reproduce a source verbatim (SHINGLE+ consecutive words). */
export function copiedPassages(text: string, evidence: Evidence): string[] {
  const mine = shingles(text);
  const hits = new Set<string>();
  for (const p of evidence.passages) {
    for (const s of shingles(p.text)) if (mine.has(s)) hits.add(s);
  }
  return [...hits];
}

/** Every deterministic problem with a draft (empty array = passes). */
export function draftProblems(draft: Draft, evidence: Evidence): string[] {
  const problems: string[] = [];
  for (const l of ["pt", "en"] as const) {
    const blocks = parseBody(draft.body[l]);
    const paragraphs = blocks.filter((b) => b.type === "paragraph");
    const n = draft.body[l].split(/\s+/).filter(Boolean).length;
    if (n < MIN_WORDS) problems.push(`${l}: body too short (${n} words)`);
    if (n > MAX_WORDS) problems.push(`${l}: body too long (${n} words)`);
    if (paragraphs.length < 4) problems.push(`${l}: fewer than four paragraphs`);
    if (blocks.some((b) => b.type === "quote")) problems.push(`${l}: pull quotes are not allowed in automated stories`);
    // Direct quotation is reserved for human reporting: a quoted statement must be verifiable word for word.
    const all = `${draft.title[l]} ${draft.dek[l]} ${draft.body[l]}`;
    const quoted = all.match(/[“"«]([^”"»]{0,400})[”"»]/g) ?? [];
    if (quoted.some((q) => q.split(/\s+/).length > 5)) problems.push(`${l}: contains a direct quotation`);
    if (/<[a-z/!][^>]*>/i.test(all)) problems.push(`${l}: contains markup`);
    if (/https?:\/\//i.test(all)) problems.push(`${l}: contains a URL in the text`);
    const copied = copiedPassages(all, evidence);
    if (copied.length) problems.push(`${l}: reproduces source wording verbatim: “${copied[0]}”`);
    if (draft.title[l].length > 140) problems.push(`${l}: title too long`);
    if (draft.dek[l].length > 320) problems.push(`${l}: dek too long`);
  }
  return problems;
}

/** A URL-safe, dated, unique-per-day slug from the English headline. */
export function storySlug(title: string, editionDate: string): string {
  const base = title
    .normalize("NFD").replace(/[̀-ͯ]/g, "").toLowerCase()
    .replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "")
    .split("-").slice(0, 9).join("-")
    .slice(0, 90)
    .replace(/-+$/g, "");
  return `${base || "story"}-${editionDate}`;
}
