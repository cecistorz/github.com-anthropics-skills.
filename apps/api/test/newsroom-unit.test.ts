import { describe, expect, it } from "vitest";
import { addDays, localDate, zonedInstant } from "../src/newsroom/clock.js";
import { copiedPassages, dossierProblems, draftProblems, groundDossier, storySlug } from "../src/newsroom/checks.js";
import { DOMAINS, domainFor } from "../src/newsroom/domains.js";
import { renderEditionEmail } from "../src/newsletter/templates.js";
import { upcomingSeason } from "../src/newsletter/season.js";
import { unsubscribeToken, verifyUnsubscribeToken } from "../src/newsletter/tokens.js";
import { acceptable, plain } from "../src/newsroom/commons.js";
import { emailImageUrl } from "../src/newsroom/dispatch.service.js";
import { PictureDesk, licenceLabel } from "../src/newsroom/pictures.js";
import { candidate, dossierFor, draftFor, evidenceFor, FakeLibrary, FakeModel, goodChoice } from "./newsroom-fakes.js";

const SECRET = Buffer.alloc(32, 7).toString("base64");

describe("newsroom clock", () => {
  it("resolves 07:00 in São Paulo to 10:00 UTC", () => {
    expect(zonedInstant("2026-12-07", "07:00", "America/Sao_Paulo").toISOString()).toBe("2026-12-07T10:00:00.000Z");
  });
  it("handles zones with daylight saving time", () => {
    expect(zonedInstant("2026-07-01", "07:00", "Europe/Paris").toISOString()).toBe("2026-07-01T05:00:00.000Z");
    expect(zonedInstant("2026-01-15", "07:00", "Europe/Paris").toISOString()).toBe("2026-01-15T06:00:00.000Z");
  });
  it("computes the local calendar date", () => {
    expect(localDate(new Date("2026-12-07T02:30:00Z"), "America/Sao_Paulo")).toBe("2026-12-06");
    expect(addDays("2026-12-31", 1)).toBe("2027-01-01");
  });
});

describe("beat rotation", () => {
  it("visits every beat before repeating", () => {
    const seen = new Set(Array.from({ length: DOMAINS.length }, (_, i) => domainFor(addDays("2026-12-01", i)).id));
    expect(seen.size).toBe(DOMAINS.length);
  });
});

describe("grounding and checks", () => {
  it("drops facts whose source was never retrieved", () => {
    const d = dossierFor("2026-12-07", {
      facts: [...dossierFor("2026-12-07").facts, { claim: "Invented figure.", sourceUrl: "https://never-seen.example.net/x" }],
      sources: [...dossierFor("2026-12-07").sources, { url: "https://never-seen.example.net/x", title: "x", publisher: "x", publishedDate: "" }],
    });
    const { dossier, dropped } = groundDossier(d, evidenceFor());
    expect(dropped).toBe(1);
    expect(dossier.sources.map((s) => s.url)).not.toContain("https://never-seen.example.net/x");
  });

  it("requires two independent sources, enough facts and a recent event", () => {
    expect(dossierProblems(dossierFor("2026-12-07"), "2026-12-07", 3)).toEqual([]);
    const one = dossierFor("2026-12-07", { sources: [dossierFor("2026-12-07").sources[0]!] });
    expect(dossierProblems(one, "2026-12-07", 3)).toContain("fewer_than_two_independent_sources");
    expect(dossierProblems(dossierFor("2026-11-01"), "2026-12-07", 3)).toContain("story_not_recent");
    expect(dossierProblems(dossierFor("2026-12-07", { status: "nothing" }), "2026-12-07", 3)).toContain("no_story_found");
  });

  it("accepts a clean draft and flags copying, quotations, markup and URLs", () => {
    expect(draftProblems(draftFor(), evidenceFor())).toEqual([]);
    const copied = draftFor({ body: { pt: draftFor().body.pt, en: `${draftFor().body.en}\n\nOur artisans spent four years developing this exceptional movement for collectors.` } });
    expect(draftProblems(copied, evidenceFor()).join()).toContain("verbatim");
    expect(copiedPassages("our artisans spent four years developing this exceptional movement", evidenceFor())).toHaveLength(2);
    expect(copiedPassages("our artisans spent four years on a new movement", evidenceFor())).toHaveLength(0);
    const quoted = draftFor({ dek: { pt: draftFor().dek.pt, en: "“This is the finest movement we have ever made,” said the house." } });
    expect(draftProblems(quoted, evidenceFor()).join()).toContain("direct quotation");
    const markup = draftFor({ title: { pt: "<b>Título</b>", en: "See https://example.com" } });
    const problems = draftProblems(markup, evidenceFor()).join();
    expect(problems).toContain("markup");
    expect(problems).toContain("URL");
    expect(draftProblems(draftFor({ body: { pt: "curto", en: "short" } }), evidenceFor()).join()).toContain("too short");
  });

  it("builds dated, URL-safe slugs", () => {
    expect(storySlug("Patek Philippe’s Calibre: A €2.5m Record!", "2026-12-07")).toBe("patek-philippe-s-calibre-a-2-5m-record-2026-12-07");
  });
});

describe("newsletter tokens and e-mail", () => {
  it("signs and verifies unsubscribe tokens; rejects tampering", () => {
    const id = "6f1c1c1e-1111-4222-8333-944444444444";
    const token = unsubscribeToken(id, SECRET);
    expect(verifyUnsubscribeToken(token, SECRET)).toBe(id);
    expect(verifyUnsubscribeToken(token.replace(/.$/, (c) => (c === "A" ? "B" : "A")), SECRET)).toBeNull();
    expect(verifyUnsubscribeToken(`6f1c1c1e-1111-4222-8333-955555555555.${token.split(".")[1]}`, SECRET)).toBeNull();
    expect(verifyUnsubscribeToken(token, Buffer.alloc(32, 9).toString("base64"))).toBeNull();
  });

  it("escapes every dynamic value and links only http(s) URLs", () => {
    const mail = renderEditionEmail({
      locale: "en", sectionLabel: "Haute Horlogerie", editionDateLabel: "7 December 2026",
      title: `<script>alert(1)</script>`, dek: `"quoted" & <b>bold</b>`, body: "First paragraph.\n\n## A heading\n\nSecond <img src=x onerror=alert(1)>.",
      url: "https://journal.example/en/article/x",
      sources: [{ url: "javascript:alert(1)", title: "Evil", publisher: "X", publishedDate: null }],
      unsubscribeUrl: "https://journal.example/en/newsletter/unsubscribe?token=t",
    });
    expect(mail.html).not.toContain("<script>");
    expect(mail.html).not.toContain("<img");
    expect(mail.html).not.toContain("javascript:");
    expect(mail.html).toContain("&lt;script&gt;");
    expect(mail.text).toContain("Unsubscribe: https://journal.example/en/newsletter/unsubscribe?token=t");
  });
});

describe("picture desk", () => {
  const quiet = { warn: () => {} };
  const story = { title: "A manufacture opens its archive", dek: "…", facts: ["The manufacture opened its archive."] };

  it("accepts only freely licensed, sizeable editorial images", () => {
    expect(acceptable(candidate())).toBeNull();
    expect(acceptable(candidate({ license: "Public domain" }))).toBeNull();
    expect(acceptable(candidate({ license: "CC0" }))).toBeNull();
    expect(acceptable(candidate({ license: "CC BY 2.0" }))).toBeNull();
    expect(acceptable(candidate({ license: "CC BY-NC-SA 2.0" }))).toMatch(/licence|non-commercial/);
    expect(acceptable(candidate({ license: "CC BY-ND 4.0" }))).toMatch(/licence|no-derivatives/);
    expect(acceptable(candidate({ license: "GFDL" }))).toMatch(/licence/);
    expect(acceptable(candidate({ license: "" }))).toMatch(/licence/);
    expect(acceptable(candidate({ nonFree: true }))).toBe("non-free");
    expect(acceptable(candidate({ originalWidth: 800, originalHeight: 600 }))).toBe("too small");
    expect(acceptable(candidate({ title: "File:Brand logo.jpg" }))).toBe("not an editorial photograph");
    expect(acceptable(candidate({ mime: "image/svg+xml" }))).toMatch(/format/);
    expect(acceptable(candidate({ artist: "" }))).toMatch(/author/);
  });

  it("offers only acceptable candidates and builds a credited image from the choice", async () => {
    const library = new FakeLibrary({ q1: [candidate({ title: "File:NC.jpg", license: "CC BY-NC 2.0" }), candidate()], q2: [candidate()] });
    let offered = 0;
    const model = new FakeModel({ imageQueries: () => ["q1", "q2"], chooseImage: (i) => { offered = i.candidates.length; return goodChoice(1); } });
    const { image, report } = await new PictureDesk(library, model, quiet, 0).find(story, []);
    expect(offered).toBe(1); // the NC file is filtered out, the duplicate is not offered twice
    expect(report.rejected["non-commercial or no-derivatives licence"] ?? report.rejected["licence not allowed: CC BY-NC 2.0"]).toBe(1);
    expect(image).toMatchObject({ credit: "A. Photographer", width: 3840, height: 2560, focal: { x: 50, y: 40 } });
  });

  it("returns no picture when the editor finds none pertinent, or the caption is unsafe", async () => {
    const library = new FakeLibrary({ q: [candidate()] });
    expect((await new PictureDesk(library, new FakeModel({ imageQueries: () => ["q"] }), quiet, 0).find(story, [])).image).toBeNull();
    const unsafe = new FakeModel({ imageQueries: () => ["q"], chooseImage: () => ({ ...goodChoice(1), caption: { pt: "Veja https://x.y", en: "ok" } }) });
    const out = await new PictureDesk(library, unsafe, quiet, 0).find(story, []);
    expect(out.image).toBeNull();
    expect(out.report.reason).toContain("caption rejected");
  });

  it("labels licences and sizes e-mail images", () => {
    expect(licenceLabel("Public domain")).toEqual({ pt: "Domínio público", en: "Public domain" });
    expect(licenceLabel("CC0")).toEqual({ pt: "CC0 (domínio público)", en: "CC0 (public domain)" });
    expect(licenceLabel("cc by-sa 3.0").en).toBe("CC BY-SA 3.0");
    expect(emailImageUrl("https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/X.jpg/3840px-X.jpg", "https://j.example")).toBe("https://upload.wikimedia.org/wikipedia/commons/thumb/a/ab/X.jpg/1280px-X.jpg");
    expect(emailImageUrl("/images/stories/x.jpg", "https://j.example")).toBe("https://j.example/_next/image?url=%2Fimages%2Fstories%2Fx.jpg&w=1200&q=75");
  });
});

describe("Commons metadata", () => {
  it("decodes each HTML entity once", () => {
    expect(plain("<b>Fish &amp; Co.</b> &lt;1900&gt;")).toBe("Fish & Co. <1900>");
    expect(plain("&amp;lt;b&amp;gt; &amp;quot;x&amp;quot;")).toBe("&lt;b&gt; &quot;x&quot;");
  });
  it("writes Creative Commons labels in one form", () => {
    expect(licenceLabel("cc-by-sa 4.0").en).toBe("CC BY-SA 4.0");
    expect(licenceLabel("cc by 2.0").pt).toBe("CC BY 2.0");
  });
});

describe("the season ahead in the morning e-mail", () => {
  it("lists the next announced events in date order, never past ones", () => {
    const items = upcomingSeason("2027-06-01", "en");
    expect(items).toHaveLength(3);
    // An event already under way (Glyndebourne, from 20 May) stays listed until it ends.
    expect(items.map((i) => i.name)).toEqual(["Glyndebourne Festival", "Monaco Grand Prix", "24 Hours of Le Mans"]);
    // Intl puts thin spaces around the dash; compare with ordinary spaces.
    expect(items[1]!.date.replace(/\s/gu, " ")).toBe("4 – 6 June 2027");
    expect(upcomingSeason("2027-06-01", "pt")[1]!.date.replace(/\s/gu, " ")).toBe("4 – 6 de junho de 2027");
    expect(upcomingSeason("2027-12-31", "en")).toHaveLength(0);
  });
  it("renders the block escaped, in HTML and plain text", () => {
    const mail = renderEditionEmail({
      locale: "en", sectionLabel: "S", editionDateLabel: "1 June 2027", title: "T", dek: "D", body: "Body text.",
      url: "https://journal.example/en/article/x", sources: [], unsubscribeUrl: "https://journal.example/u",
      season: { url: "https://journal.example/en/calendar", items: [{ date: "4 – 6 June 2027", name: "<b>Race</b>", place: "Monaco" }] },
    });
    expect(mail.html).toContain("The season ahead");
    expect(mail.html).toContain("&lt;b&gt;Race&lt;/b&gt;");
    expect(mail.html).not.toContain("<b>Race</b>");
    expect(mail.text).toContain("- <b>Race</b> — 4 – 6 June 2027, Monaco");
    expect(mail.text).toContain("See the full calendar: https://journal.example/en/calendar");
  });
});
