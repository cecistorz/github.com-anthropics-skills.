import { describe, expect, it } from "vitest";
import {
  articleBySlug, articles, frontPage, milestones, parseBody, readingMinutes, relatedArticles, sections, slugify, societyCalendar,
} from "../src/index.js";

describe("editorial content", () => {
  it("every front-page slot points at a real article", () => {
    const slots = Object.values(frontPage).flat();
    for (const slug of slots) expect(articleBySlug.has(slug), slug).toBe(true);
    expect(new Set(slots).size).toBe(slots.length);
  });

  it("articles are complete in both languages", () => {
    for (const a of articles) {
      for (const l of ["pt", "en"] as const) {
        expect(a.blocks[l].length, `${a.slug}/${l}`).toBeGreaterThan(3);
        expect(a.readingMinutes[l]).toBeGreaterThan(0);
      }
      // Same editorial structure in both languages
      const shape = (l: "pt" | "en") => a.blocks[l].map((b) => b.type).join(",");
      expect(shape("pt"), a.slug).toBe(shape("en"));
    }
  });

  it("longform articles have a navigable table of contents", () => {
    for (const a of articles.filter((x) => x.template === "longform")) {
      expect(a.blocks.en.filter((b) => b.type === "heading").length).toBeGreaterThanOrEqual(3);
    }
  });

  it("milestones are many, unique and chronologically ordered", () => {
    expect(milestones.length).toBeGreaterThanOrEqual(40);
    expect(new Set(milestones.map((m) => m.id)).size).toBe(milestones.length);
    for (let i = 1; i < milestones.length; i++) expect(milestones[i]!.year).toBeGreaterThanOrEqual(milestones[i - 1]!.year);
  });

  it("sections are numbered uniquely and calendar covers the year", () => {
    expect(new Set(sections.map((s) => s.number)).size).toBe(sections.length);
    expect(new Set(societyCalendar.map((c) => c.month)).size).toBeGreaterThanOrEqual(10);
  });

  it("related articles exclude the article itself", () => {
    const a = articles[0]!;
    expect(relatedArticles(a).map((r) => r.slug)).not.toContain(a.slug);
  });
});

describe("markup", () => {
  it("parses headings, quotes and paragraphs into data, not HTML", () => {
    const blocks = parseBody("Intro <script>x</script>\n\n## A Heading\n\n> Quote — Someone\n\n## A Heading");
    expect(blocks[0]).toEqual({ type: "paragraph", text: "Intro <script>x</script>" });
    expect(blocks[1]).toEqual({ type: "heading", id: "a-heading", text: "A Heading" });
    expect(blocks[2]).toEqual({ type: "quote", text: "Quote", cite: "Someone" });
    expect(blocks[3]).toMatchObject({ id: "a-heading-2" });
  });
  it("slugifies accents and computes reading time", () => {
    expect(slugify("Alta-Costura é Ofício")).toBe("alta-costura-e-oficio");
    expect(readingMinutes("word ".repeat(660))).toBe(3);
  });
});
