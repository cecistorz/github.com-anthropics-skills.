import type { ArticleSource, Plate } from "../types.js";

/**
 * What the stories have in common. Bylines are institutional until real journalists exist.
 * Rules for every story: dates and figures follow the established public record; tradition and legend are
 * named as such; quotations only where the words are documented; no invented people, sources or events.
 */
export type Story = ArticleSource;

export const EDITORS = { pt: "A Redação", en: "The Editors" };
export const LAUNCH_DATE = "2026-12-06";

export const launched = [{ date: LAUNCH_DATE, kind: "published" as const, note: { pt: "Publicado na edição de lançamento.", en: "Published in the launch edition." } }];
export const referenced = [{ date: LAUNCH_DATE, kind: "published" as const, note: { pt: "Publicado como reportagem de referência.", en: "Published as a reference feature." } }];

export const studioCredit = (pt: string, en: string) => ({ pt: `Ilustração: Estúdio HLJ — ${pt}`, en: `Illustration: HLJ Studio — ${en}` });
export const plate = (motif: Plate["motif"], tone: Plate["tone"], pt: string, en: string) => ({ motif, tone, caption: { pt, en } });
