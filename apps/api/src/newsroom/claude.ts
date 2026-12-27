import Anthropic from "@anthropic-ai/sdk";
import { z } from "zod";
import { Dossier, Draft, type Evidence, ImageChoice, ImageQueries, type Usage, Verdict } from "./contracts.js";
import { DOMAINS } from "./domains.js";
import type { ChooseImageInput, NewsroomModel, ReportInput, StoryBrief, VerifyInput, WriteInput } from "./model.js";

type Msg = Anthropic.Beta.Messages.BetaMessage;
type MsgParam = Anthropic.Beta.Messages.BetaMessageParam;

/** Server-side fallback: if a request is declined by a safety classifier, the API reroutes it. */
const BETAS: Anthropic.Beta.AnthropicBeta[] = ["server-side-fallback-2026-07-01"];

/** JSON Schema for structured outputs. Length/count limits are enforced by Zod afterwards. */
function jsonSchema(schema: z.ZodType): Record<string, unknown> {
  const strip = (node: unknown): unknown => {
    if (Array.isArray(node)) return node.map(strip);
    if (node && typeof node === "object") {
      const out: Record<string, unknown> = {};
      for (const [k, v] of Object.entries(node)) {
        if (["$schema", "minLength", "maxLength", "minItems", "maxItems", "pattern", "format"].includes(k)) continue;
        out[k] = strip(v);
      }
      return out;
    }
    return node;
  };
  return strip(z.toJSONSchema(schema, { target: "draft-2020-12" })) as Record<string, unknown>;
}

const usageOf = (stage: string, m: Msg): Usage => ({
  stage,
  model: m.model,
  inputTokens: m.usage.input_tokens + (m.usage.cache_read_input_tokens ?? 0) + (m.usage.cache_creation_input_tokens ?? 0),
  outputTokens: m.usage.output_tokens,
  searches: m.usage.server_tool_use?.web_search_requests ?? 0,
});

export class ModelRefusedError extends Error {}

function assertUsable(m: Msg, stage: string) {
  if (m.stop_reason === "refusal") throw new ModelRefusedError(`${stage}: request declined (${m.stop_details?.category ?? "unspecified"})`);
  if (m.stop_reason === "max_tokens") throw new Error(`${stage}: output truncated at max_tokens`);
}

function textOf(m: Msg): string {
  return m.content.flatMap((b) => (b.type === "text" ? [b.text] : [])).join("");
}

function parseJson<T extends z.ZodType>(schema: T, m: Msg, stage: string): z.output<T> {
  let raw: unknown;
  try { raw = JSON.parse(textOf(m)); } catch { throw new Error(`${stage}: response was not valid JSON`); }
  const parsed = schema.safeParse(raw);
  if (!parsed.success) throw new Error(`${stage}: response failed validation (${parsed.error.issues.map((i) => i.path.join(".")).join(", ")})`);
  return parsed.data;
}

const REPORTER_SYSTEM = `You are the senior international reporter of the High Luxury Journal, a bilingual (Portuguese/English) daily newspaper about the world of high luxury, read by an international audience — not a Brazilian-only one.

Your job today is research, not writing. Use web search and web fetch to find ONE genuinely newsworthy, recent and verifiable story in the world of high luxury, and assemble a factual dossier.

Standards (non-negotiable):
- The story must be real and recent: an event, announcement, result, sale, launch, appointment or decision dated within the window you are given. Check the publication dates of the pages you read.
- Work only from what you actually read in sources during this session. Never rely on memory for facts, figures, names or dates.
- Prefer primary sources (the company, house, auctioneer, organiser, regulator) and established news organisations. Use at least two independent sources, and fetch the most important pages to read them in full.
- Record figures exactly as the sources state them, with currency and units. If sources disagree, say so.
- Do not choose rumours, unconfirmed reports, celebrity gossip, tragedies or stories about private individuals' private lives.
- If, after a serious search, nothing meets this bar for the beat of the day, you may switch to another beat from the list. If nothing anywhere meets the bar, say so plainly: publishing nothing is better than publishing something weak or unverified.

Finish with a dossier in plain prose: the story, why it matters, the date of the event, and a numbered list of facts, each followed by the exact URL of the page that states it.`;

const STRUCTURER_SYSTEM = `You convert a reporter's research dossier into a structured record. Copy facts faithfully; do not add, infer or embellish anything. Each fact must be one self-contained, checkable statement with the URL of the page that states it, exactly as given in the dossier. Use only URLs from the list of retrieved pages. If the dossier says no suitable story was found, set status to "nothing".`;

const WRITER_SYSTEM = `You are the writer of the High Luxury Journal, a bilingual daily newspaper of the high-luxury world with the voice of a great international magazine: precise, elegant, calm, never breathless. You write the day's story from a verified fact sheet, in Portuguese (pt-BR) and in English.

Rules (non-negotiable):
- Use ONLY the facts in the fact sheet. Add no facts, figures, dates, names, places, quotations or background from memory. You may explain the significance of the facts and give context that follows logically from them, but never assert new facts.
- Write entirely original prose. Do not reproduce sentences or distinctive phrases from any source; restructure and rephrase everything in the house voice.
- No direct quotations and no pull quotes. Report what people said in indirect speech, attributed ("according to the house", "the organisers said").
- Attribute claims that are a source's own characterisation ("the auction house describes it as…").
- No clickbait, superlatives without basis, sensationalism, emoji or exclamation marks. Luxury is conveyed through precision, not adjectives.
- Write each language natively — the English is not a literal translation of the Portuguese — but both versions must state exactly the same facts.
- Body: 450 to 800 words per language, at least five paragraphs separated by blank lines, optionally one or two subheadings starting with "## ". No HTML, no Markdown other than "## ", no links, no URLs.
- Headline: concise and informative (max ~12 words). Dek: one or two sentences that tell the reader what happened and why it matters.
- Choose the section that best fits. Choose an illustration plate (motif and tone) from the allowed values whose mood suits the story, and write a short caption describing the illustration as an abstract editorial plate (it is a drawing, not a photograph — never describe it as a photo of real people or places).
- Tags: three to six short topical tags in English, lower case.`;

const VERIFIER_SYSTEM = `You are the fact-checker of the High Luxury Journal. You receive a verified fact sheet, verbatim passages from the sources, and a bilingual draft story. Approve the draft only if BOTH language versions satisfy every condition:
1. Every factual statement (names, numbers, currencies, dates, places, titles, rankings, sequences of events) is supported by the fact sheet or the source passages. Interpretation and context are allowed only if they assert no new fact.
2. Nothing is exaggerated, and attributions are correct: a claim made by a company is presented as the company's claim.
3. The Portuguese and English versions state the same facts and do not contradict each other.
4. There are no direct quotations and no sentences copied from the source passages.
5. The story is not defamatory, does not speculate about private individuals, and contains nothing that is not news.
List every problem with the exact excerpt. If there are no problems, the verdict is "approve". If there is any problem, the verdict is "reject". Be strict: an unsupported number is a reason to reject.`;

const PICTURE_QUERIES_SYSTEM = `You are the picture researcher of the High Luxury Journal. You search Wikimedia Commons, a library of freely licensed and public-domain images, for ONE image that documents a news story.
Return up to four short search queries, most specific first: the exact named subject of the story (a building, a watch or car model, a yacht, an aircraft type, a venue, a public figure, an institution, a trophy, an artwork), then a slightly broader but still pertinent subject (the venue or the brand's headquarters, the event in an earlier year). Commons file names are mostly in English: write queries in English, using proper names. Never write generic mood queries such as "luxury" or "wealth".`;

const PICTURE_EDITOR_SYSTEM = `You are the picture editor of the High Luxury Journal. You see numbered candidate images from Wikimedia Commons, each with its title, author, licence and description, and the story they would illustrate.
Choose the candidate that best DOCUMENTS the story: it must show the actual subject of the story (the same building, object, model, place, person or event — an earlier edition of the event or the venue is acceptable when clearly labelled as such), and it must be of editorial quality (sharp, well composed, not a logo, map, diagram, screenshot, poster with heavy text or collage).
Reject candidates that show a different subject, that would mislead the reader about what happened, whose main subject is an identifiable private individual, or that are distasteful. If none is pertinent, answer choice 0 — a story without a picture is better than a wrong picture.
For the chosen image write:
- alt: what is visibly in the image, factually, in Portuguese (pt-BR) and English, one sentence each.
- caption: one sentence per language identifying the subject and, when the Commons description or date states it, the place and year. Use ONLY what is visible and what the description and date say; add nothing from the story or from memory. Never present an archive image as if it were taken at the event in the story.
- focal: the point (percent of width and height) that must stay visible when the image is cropped.`;

export class ClaudeNewsroomModel implements NewsroomModel {
  constructor(private readonly client: Anthropic, private readonly model: string) {}

  /** Research with live web search and fetch; then a no-tools pass turns the dossier into a record. */
  async report(input: ReportInput) {
    const beats = DOMAINS.map((d) => `- ${d.id}: ${d.en}`).join("\n");
    const user = `Today is ${input.editionDate}. The journal covers everything in the world of luxury and great wealth — from jewellery, watches and couture to markets, banks, crypto, energy, mining and geopolitics. Beat of the day: ${input.domain.id} — ${input.domain.en}.
The story must concern an event or announcement from the last ${input.maxAgeDays} days, anywhere in the world.

Other beats you may switch to if today's beat has no real news:
${beats}

Already covered recently (do not repeat these stories):
${input.recentHeadlines.length ? input.recentHeadlines.map((h) => `- ${h}`).join("\n") : "- (none yet)"}`;

    const messages: MsgParam[] = [{ role: "user", content: user }];
    const usage: Usage[] = [];
    const evidence: Evidence = { retrievedUrls: new Set(), passages: [] };
    let research: Msg | undefined;
    let dossierText = "";
    for (let turn = 0; turn < 5; turn++) {
      research = await this.client.beta.messages.stream({
        model: this.model,
        max_tokens: 64000,
        betas: BETAS,
        fallbacks: "default",
        output_config: { effort: "high" },
        system: REPORTER_SYSTEM,
        tools: [
          { type: "web_search_20260209", name: "web_search", max_uses: 15 },
          { type: "web_fetch_20260209", name: "web_fetch", max_uses: 10, max_content_tokens: 30000, citations: { enabled: true } },
        ],
        messages,
      }).finalMessage();
      usage.push(usageOf("report", research));
      collectEvidence(research, evidence);
      dossierText += textOf(research);
      assertUsable(research, "report");
      if (research.stop_reason !== "pause_turn") break;
      // Server-side tool loop paused: resend the turn so far and let the server resume it.
      messages.push({ role: "assistant", content: research.content });
    }
    if (!research || research.stop_reason === "pause_turn") throw new Error("report: research did not finish");

    const retrieved = [...evidence.retrievedUrls].map((u) => `- ${u}`).join("\n");
    const structured = await this.client.beta.messages.create({
      model: this.model,
      max_tokens: 16000,
      betas: BETAS,
      fallbacks: "default",
      output_config: { effort: "medium", format: { type: "json_schema", schema: jsonSchema(Dossier) } },
      system: STRUCTURER_SYSTEM,
      messages: [{
        role: "user",
        content: `Edition date: ${input.editionDate}. Allowed domain ids: ${DOMAINS.map((d) => d.id).join(", ")}.

<retrieved_pages>
${retrieved || "(none)"}
</retrieved_pages>

<dossier>
${dossierText}
</dossier>`,
      }],
    });
    usage.push(usageOf("structure", structured));
    assertUsable(structured, "structure");
    return { dossier: parseJson(Dossier, structured, "structure"), evidence, usage };
  }

  async write(input: WriteInput) {
    const facts = input.dossier.facts.map((f, i) => `${i + 1}. ${f.claim} [${f.sourceUrl}]`).join("\n");
    const sources = input.dossier.sources.map((s) => `- ${s.publisher}: ${s.title} (${s.publishedDate || "undated"}) ${s.url}`).join("\n");
    const revision = input.revise
      ? `\n\nYour previous draft was rejected by the fact-checker. Fix every problem below and return a complete new version.\n<problems>\n${input.revise.problems.map((p) => `- ${p}`).join("\n")}\n</problems>\n<previous_draft>\n${JSON.stringify(input.revise.draft)}\n</previous_draft>`
      : "";
    const m = await this.client.beta.messages.stream({
      model: this.model,
      max_tokens: 64000,
      betas: BETAS,
      fallbacks: "default",
      output_config: { effort: "high", format: { type: "json_schema", schema: jsonSchema(Draft) } },
      system: WRITER_SYSTEM,
      messages: [{
        role: "user",
        content: `Edition date: ${input.editionDate}.
Story: ${input.dossier.topic}
Angle: ${input.dossier.angle}
Date of the event: ${input.dossier.eventDate}

<fact_sheet>
${facts}
</fact_sheet>

<sources>
${sources}
</sources>

Recent headlines (do not echo their wording):
${input.recentHeadlines.map((h) => `- ${h}`).join("\n") || "- (none)"}${revision}`,
      }],
    }).finalMessage();
    assertUsable(m, "write");
    return { draft: parseJson(Draft, m, "write"), usage: [usageOf("write", m)] };
  }

  imageQueries(story: StoryBrief) {
    return claudeImageQueries(this.client, this.model, story);
  }

  chooseImage(input: ChooseImageInput) {
    return claudeChooseImage(this.client, this.model, input);
  }

  async verify(input: VerifyInput) {
    const facts = input.dossier.facts.map((f, i) => `${i + 1}. ${f.claim} [${f.sourceUrl}]`).join("\n");
    let budget = 120_000;
    const passages: string[] = [];
    for (const p of input.evidence.passages) {
      if (budget <= 0) break;
      const text = p.text.slice(0, Math.min(budget, 20_000));
      budget -= text.length;
      passages.push(`<passage url="${p.url}">\n${text}\n</passage>`);
    }
    const m = await this.client.beta.messages.stream({
      model: this.model,
      max_tokens: 32000,
      betas: BETAS,
      fallbacks: "default",
      output_config: { effort: "high", format: { type: "json_schema", schema: jsonSchema(Verdict) } },
      system: VERIFIER_SYSTEM,
      messages: [{
        role: "user",
        content: `<fact_sheet>\n${facts}\n</fact_sheet>\n\n<source_passages>\n${passages.join("\n") || "(none)"}\n</source_passages>\n\n<draft>\n${JSON.stringify(input.draft)}\n</draft>`,
      }],
    }).finalMessage();
    assertUsable(m, "verify");
    return { verdict: parseJson(Verdict, m, "verify"), usage: [usageOf("verify", m)] };
  }
}

/** Picture research and selection (Claude looks at the actual images). */
export async function claudeImageQueries(client: Anthropic, model: string, story: StoryBrief) {
  const m = await client.beta.messages.create({
    model, max_tokens: 4000, betas: BETAS, fallbacks: "default",
    output_config: { effort: "low", format: { type: "json_schema", schema: jsonSchema(ImageQueries) } },
    system: PICTURE_QUERIES_SYSTEM,
    messages: [{ role: "user", content: `Headline: ${story.title}
Summary: ${story.dek}
Facts:
${story.facts.map((f) => `- ${f}`).join("\n")}` }],
  });
  assertUsable(m, "image-queries");
  return { queries: parseJson(ImageQueries, m, "image-queries").queries, usage: [usageOf("image-queries", m)] };
}

export async function claudeChooseImage(client: Anthropic, model: string, input: ChooseImageInput) {
  const content: Anthropic.Beta.Messages.BetaContentBlockParam[] = [{
    type: "text",
    text: `The story:
Headline: ${input.story.title}
Summary: ${input.story.dek}
Facts:
${input.story.facts.map((f) => `- ${f}`).join("\n")}

Candidates follow.`,
  }];
  input.candidates.forEach((c, i) => {
    content.push({ type: "text", text: `Candidate ${i + 1}: ${c.title}
Author: ${c.artist}
Licence: ${c.license}
Date: ${c.date || "not stated"}
Description: ${c.description || "none"}` });
    content.push({ type: "image", source: { type: "url", url: c.previewUrl } });
  });
  const m = await client.beta.messages.create({
    model, max_tokens: 8000, betas: BETAS, fallbacks: "default",
    output_config: { effort: "medium", format: { type: "json_schema", schema: jsonSchema(ImageChoice) } },
    system: PICTURE_EDITOR_SYSTEM,
    messages: [{ role: "user", content }],
  });
  assertUsable(m, "image-choice");
  return { choice: parseJson(ImageChoice, m, "image-choice"), usage: [usageOf("image-choice", m)] };
}

/** Collect what the reporter actually saw: retrieved URLs and verbatim passages (citations, fetched pages). */
export function collectEvidence(m: Msg, evidence: Evidence) {
  for (const block of m.content) {
    if (block.type === "web_search_tool_result" && Array.isArray(block.content)) {
      for (const r of block.content) evidence.retrievedUrls.add(r.url);
    } else if (block.type === "web_fetch_tool_result" && block.content.type === "web_fetch_result") {
      evidence.retrievedUrls.add(block.content.url);
      const source = block.content.content.source;
      if (source.type === "text") evidence.passages.push({ url: block.content.url, text: source.data });
    } else if (block.type === "text") {
      for (const c of block.citations ?? []) {
        if ("url" in c && typeof c.url === "string" && "cited_text" in c) {
          evidence.retrievedUrls.add(c.url);
          evidence.passages.push({ url: c.url, text: c.cited_text });
        }
      }
    }
  }
}
