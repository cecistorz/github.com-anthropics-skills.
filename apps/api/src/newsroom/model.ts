import type { CommonsCandidate } from "./commons.js";
import type { Dossier, Draft, Evidence, ImageChoice, Usage, Verdict } from "./contracts.js";
import type { Domain } from "./domains.js";

export type ReportInput = {
  editionDate: string;
  /** The beat of the day; the reporter may choose another if this one has no real news. */
  domain: Domain;
  /** Headlines of recent automated stories, so the same news is not covered twice. */
  recentHeadlines: string[];
  maxAgeDays: number;
};

export type WriteInput = {
  editionDate: string;
  dossier: Dossier;
  recentHeadlines: string[];
  /** Problems from a rejected previous draft, to be fixed in this attempt. */
  revise?: { draft: Draft; problems: string[] };
};

export type VerifyInput = { dossier: Dossier; evidence: Evidence; draft: Draft };

/** What the picture editor knows about the story. */
export type StoryBrief = { title: string; dek: string; facts: string[] };
export type ChooseImageInput = { story: StoryBrief; candidates: CommonsCandidate[] };

/**
 * The newsroom's three model-backed stages. The production implementation is Claude
 * (claude.ts); tests use a deterministic fake. Every output is validated by the caller.
 */
export interface NewsroomModel {
  report(input: ReportInput): Promise<{ dossier: Dossier; evidence: Evidence; usage: Usage[] }>;
  write(input: WriteInput): Promise<{ draft: Draft; usage: Usage[] }>;
  verify(input: VerifyInput): Promise<{ verdict: Verdict; usage: Usage[] }>;
  /** Search terms for a pertinent, freely licensed picture. */
  imageQueries(story: StoryBrief): Promise<{ queries: string[]; usage: Usage[] }>;
  /** Look at the candidates and pick the one that documents the story, or none. */
  chooseImage(input: ChooseImageInput): Promise<{ choice: ImageChoice; usage: Usage[] }>;
}

export const NEWSROOM_MODEL = Symbol("NEWSROOM_MODEL");
