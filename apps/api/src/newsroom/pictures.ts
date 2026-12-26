import type { StoryImage } from "../database/schema.js";
import { COMMONS_IMAGE_URL, type CommonsCandidate, type PictureLibrary, acceptable } from "./commons.js";
import type { ImageChoice, Usage } from "./contracts.js";
import type { NewsroomModel, StoryBrief } from "./model.js";

const MAX_CANDIDATES = 8;
const PER_QUERY = 10;

export type PictureReport = {
  queries: string[];
  searched: number;
  rejected: Record<string, number>;
  offered: number;
  chosen: string | null;
  reason: string;
};

type Logger = { warn: (o: object) => void };

/** Localised licence label for captions and the credits page. */
export function licenceLabel(short: string): { pt: string; en: string } {
  const s = short.trim();
  if (/^cc0/i.test(s)) return { pt: "CC0 (domínio público)", en: "CC0 (public domain)" };
  if (/^(public domain|pd\b|pd-)/i.test(s)) return { pt: "Domínio público", en: "Public domain" };
  const cc = s.replace(/^cc[ -]/i, "CC ").toUpperCase().replace(/^CC BY-SA /, "CC BY-SA ").replace(/^CC BY /, "CC BY ");
  return { pt: cc, en: cc };
}

/** Text the picture editor wrote must be short, plain and free of links or markup. */
function captionProblems(c: ImageChoice): string[] {
  const out: string[] = [];
  for (const l of ["pt", "en"] as const) {
    for (const [field, value, max] of [["alt", c.alt[l], 250], ["caption", c.caption[l], 300]] as const) {
      if (!value.trim()) out.push(`${field}.${l} empty`);
      if (value.length > max) out.push(`${field}.${l} too long`);
      if (/https?:\/\/|<[a-z/!]/i.test(value)) out.push(`${field}.${l} contains a link or markup`);
    }
  }
  return out;
}

/**
 * The picture desk of the automated newsroom. Searches Wikimedia Commons with queries written for
 * the story, keeps only freely licensed editorial images, and lets the model LOOK at the candidates
 * and pick one that documents the story — or none. It never blocks publication: any failure
 * leaves the story without a picture, presented typographically.
 */
export class PictureDesk {
  constructor(
    private readonly library: PictureLibrary,
    private readonly model: NewsroomModel,
    private readonly logger: Logger,
    private readonly pauseMs = 1000,
  ) {}

  async find(story: StoryBrief, usage: Usage[]): Promise<{ image: StoryImage | null; report: PictureReport }> {
    const report: PictureReport = { queries: [], searched: 0, rejected: {}, offered: 0, chosen: null, reason: "" };
    try {
      const q = await this.model.imageQueries(story);
      usage.push(...q.usage);
      report.queries = q.queries.slice(0, 4);

      const seen = new Set<string>();
      const candidates: CommonsCandidate[] = [];
      for (const [i, query] of report.queries.entries()) {
        if (candidates.length >= MAX_CANDIDATES) break;
        if (i > 0 && this.pauseMs) await new Promise((r) => setTimeout(r, this.pauseMs)); // be gentle with Commons
        const found = await this.library.search(query, PER_QUERY);
        for (const c of found) {
          if (seen.has(c.title)) continue;
          seen.add(c.title);
          report.searched++;
          const why = acceptable(c) ?? (COMMONS_IMAGE_URL.test(c.imageUrl) ? null : "unexpected host");
          if (why) { report.rejected[why] = (report.rejected[why] ?? 0) + 1; continue; }
          if (candidates.length < MAX_CANDIDATES) candidates.push(c);
        }
      }
      report.offered = candidates.length;
      if (!candidates.length) { report.reason = "no freely licensed editorial image found"; return { image: null, report }; }

      const chosen = await this.model.chooseImage({ story, candidates });
      usage.push(...chosen.usage);
      report.reason = chosen.choice.reason.slice(0, 300);
      const pick = chosen.choice.choice >= 1 ? candidates[chosen.choice.choice - 1] : undefined;
      if (!pick) return { image: null, report };
      const problems = captionProblems(chosen.choice);
      if (problems.length) { report.reason = `caption rejected: ${problems.join(", ")}`; return { image: null, report }; }

      report.chosen = pick.title;
      return {
        report,
        image: {
          src: pick.imageUrl,
          width: pick.width,
          height: pick.height,
          alt: chosen.choice.alt,
          caption: chosen.choice.caption,
          credit: pick.artist,
          license: licenceLabel(pick.license),
          ...(pick.licenseUrl && /^https?:\/\//.test(pick.licenseUrl) ? { licenseUrl: pick.licenseUrl } : {}),
          sourceUrl: pick.pageUrl,
          focal: chosen.choice.focal,
        },
      };
    } catch (err) {
      report.reason = `picture research failed: ${(err instanceof Error ? err.message : String(err)).slice(0, 200)}`;
      this.logger.warn({ msg: "newsroom_picture_failed", error: report.reason });
      return { image: null, report };
    }
  }
}
