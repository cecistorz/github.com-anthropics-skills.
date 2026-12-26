import type { CommonsCandidate, PictureLibrary } from "../src/newsroom/commons.js";
import type { Dossier, Draft, Evidence, ImageChoice, Verdict } from "../src/newsroom/contracts.js";
import type { ChooseImageInput, NewsroomModel, ReportInput, StoryBrief, VerifyInput, WriteInput } from "../src/newsroom/model.js";

const vocab = {
  pt: ["a", "manufatura", "anunciou", "uma", "nova", "série", "de", "relógios", "com", "acabamento", "manual", "e", "calibre", "próprio", "segundo", "a", "casa", "o", "modelo", "chega", "às", "boutiques", "neste", "inverno"],
  en: ["the", "manufacture", "announced", "a", "new", "series", "of", "watches", "with", "hand", "finishing", "and", "an", "in-house", "calibre", "according", "to", "the", "house", "the", "model", "reaches", "boutiques", "this", "winter"],
};

/** Deterministic original-looking prose: rotating vocabulary with numbered clauses (no long repeated runs). */
export function prose(lang: "pt" | "en", paragraphs = 6, wordsPer = 75): string {
  const v = vocab[lang];
  return Array.from({ length: paragraphs }, (_, p) =>
    Array.from({ length: wordsPer }, (_, i) => (i % 9 === 8 ? `n${p}x${i}` : v[(i * 7 + p * 3) % v.length])).join(" ") + ".",
  ).join("\n\n");
}

export function dossierFor(editionDate: string, overrides: Partial<Dossier> = {}): Dossier {
  return {
    status: "found",
    domain: "watches",
    topic: "A manufacture unveils a hand-finished calibre",
    angle: "Craft over volume.",
    eventDate: editionDate,
    facts: [
      { claim: "The manufacture announced a new series.", sourceUrl: "https://house.example.com/news/series" },
      { claim: "The series uses an in-house calibre.", sourceUrl: "https://house.example.com/news/series" },
      { claim: "The watches are hand-finished.", sourceUrl: "https://press.example.org/watches/launch" },
      { claim: "The model reaches boutiques this winter.", sourceUrl: "https://press.example.org/watches/launch" },
    ],
    sources: [
      { url: "https://house.example.com/news/series", title: "A new series", publisher: "The House", publishedDate: editionDate },
      { url: "https://press.example.org/watches/launch", title: "Launch report", publisher: "Trade Press", publishedDate: editionDate },
    ],
    ...overrides,
  };
}

export const evidenceFor = (): Evidence => ({
  retrievedUrls: new Set(["https://house.example.com/news/series", "https://www.press.example.org/watches/launch"]),
  passages: [{ url: "https://house.example.com/news/series", text: "Our artisans spent four years developing this exceptional movement for discerning collectors worldwide today." }],
});

export function draftFor(overrides: Partial<Draft> = {}): Draft {
  return {
    section: "haute-horlogerie",
    title: { pt: "Uma manufatura aposta no acabamento manual", en: "A manufacture bets on hand finishing" },
    dek: { pt: "Nova série com calibre próprio chega às boutiques neste inverno.", en: "A new series with an in-house calibre reaches boutiques this winter." },
    body: { pt: prose("pt"), en: prose("en") },
    plate: { motif: "dial", tone: "obsidian", caption: { pt: "Prancha editorial abstrata: um mostrador.", en: "Abstract editorial plate: a dial." } },
    tags: ["watches", "craft"],
    ...overrides,
  };
}

/** A scripted model. Each stage can be replaced per test. */
export class FakeModel implements NewsroomModel {
  calls = { report: 0, write: 0, verify: 0 };
  imageCalls = { queries: 0, choose: 0 };
  constructor(public behaviour: {
    report?: (i: ReportInput) => { dossier: Dossier; evidence: Evidence };
    write?: (i: WriteInput) => Draft;
    verify?: (i: VerifyInput, n: number) => Verdict;
    /** Default: no queries, so no picture research happens. */
    imageQueries?: (s: StoryBrief) => string[];
    chooseImage?: (i: ChooseImageInput) => ImageChoice;
  } = {}) {}
  async imageQueries(s: StoryBrief) {
    this.imageCalls.queries++;
    return { queries: this.behaviour.imageQueries?.(s) ?? [], usage: [] };
  }
  async chooseImage(i: ChooseImageInput) {
    this.imageCalls.choose++;
    return { choice: this.behaviour.chooseImage?.(i) ?? noChoice, usage: [] };
  }
  async report(i: ReportInput) {
    this.calls.report++;
    const r = this.behaviour.report?.(i) ?? { dossier: dossierFor(i.editionDate), evidence: evidenceFor() };
    return { ...r, usage: [{ stage: "report", model: "fake", inputTokens: 10, outputTokens: 10, searches: 2 }] };
  }
  async write(i: WriteInput) {
    this.calls.write++;
    return { draft: this.behaviour.write?.(i) ?? draftFor(), usage: [] };
  }
  async verify(i: VerifyInput) {
    this.calls.verify++;
    return { verdict: this.behaviour.verify?.(i, this.calls.verify) ?? { verdict: "approve" as const, problems: [] }, usage: [] };
  }
}

const noChoice: ImageChoice = { choice: 0, reason: "none pertinent", alt: { pt: "-", en: "-" }, caption: { pt: "-", en: "-" }, focal: { x: 50, y: 50 } };

export function candidate(overrides: Partial<CommonsCandidate> = {}): CommonsCandidate {
  return {
    title: "File:Example manufacture building.jpg",
    pageUrl: "https://commons.wikimedia.org/wiki/File:Example_manufacture_building.jpg",
    previewUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Example.jpg/640px-Example.jpg",
    imageUrl: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/Example.jpg/3840px-Example.jpg",
    width: 3840, height: 2560, originalWidth: 5000, originalHeight: 3333, mime: "image/jpeg",
    license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0",
    artist: "A. Photographer", description: "The manufacture's building in 2019.", date: "2019-05-01",
    nonFree: false, restrictions: "",
    ...overrides,
  };
}

/** An in-memory picture library: query → candidates. */
export class FakeLibrary implements PictureLibrary {
  queries: string[] = [];
  constructor(private readonly results: Record<string, CommonsCandidate[]> = {}, private readonly fail = false) {}
  async search(query: string) {
    this.queries.push(query);
    if (this.fail) throw new Error("Commons unavailable");
    return this.results[query] ?? [];
  }
}

export const goodChoice = (n: number): ImageChoice => ({
  choice: n,
  reason: "shows the manufacture named in the story",
  alt: { pt: "Edifício da manufatura visto da rua.", en: "The manufacture's building seen from the street." },
  caption: { pt: "O edifício da manufatura, em 2019.", en: "The manufacture's building, in 2019." },
  focal: { x: 50, y: 40 },
});
