/**
 * Wikimedia Commons as the newsroom's picture library: freely licensed or public-domain
 * photographs and historical works, each with a machine-readable licence and author.
 * Only files that pass `acceptable()` can ever reach a story.
 */

export type CommonsCandidate = {
  /** "File:..." page title. */
  title: string;
  /** Page where the work and its licence can be verified. */
  pageUrl: string;
  /** Small preview (about 640 px wide) used for the editorial choice. */
  previewUrl: string;
  /** High-resolution rendition used on the site (longest side up to about 2560 px). */
  imageUrl: string;
  /** Pixel size of `imageUrl`. */
  width: number;
  height: number;
  /** Size of the original file. */
  originalWidth: number;
  originalHeight: number;
  mime: string;
  license: string;
  licenseUrl: string | null;
  /** Author or institution, as plain text. */
  artist: string;
  /** File description from Commons, as plain text (may be empty). */
  description: string;
  date: string;
  nonFree: boolean;
  restrictions: string;
};

export interface PictureLibrary {
  search(query: string, limit?: number): Promise<CommonsCandidate[]>;
}

const API = "https://commons.wikimedia.org/w/api.php";

/** Strip HTML and collapse whitespace (Commons metadata fields are HTML fragments). */
export function plain(html: string | undefined): string {
  return (html ?? "")
    .replace(/<[^>]*>/g, " ")
    .replace(/&nbsp;/g, " ")
    .replace(/&quot;/g, "\"")
    .replace(/&#0?39;/g, "'")
    .replace(/&lt;/g, "<")
    .replace(/&gt;/g, ">")
    // Last, so text that was escaped twice is decoded only once.
    .replace(/&amp;/g, "&")
    .replace(/\s+/g, " ")
    .trim();
}

/** Licences that allow editorial reuse with attribution: public domain, CC0, CC BY and CC BY-SA. */
const FREE_LICENCE = /^(public domain|pd(-[\w.-]+)?|cc0( 1\.0)?|cc[ -]by( |-)\d(\.\d)?( [a-z-]{2,10})?|cc[ -]by-sa( |-)\d(\.\d)?( [a-z-]{2,10})?)$/i;
/** File names that are almost never editorial photographs. */
const NOT_A_PHOTO = /\b(logo|icon|emblem|coat of arms|flag of|map|locator|diagram|chart|graph|screenshot|signature|seal of|svg)\b/i;
const MIME_OK = new Set(["image/jpeg", "image/png", "image/webp", "image/tiff"]);
export const MIN_WIDTH = 1200;

export type Rejection = { title: string; reason: string };

/** Deterministic gate: a file failing any rule is never offered to the model or published. */
export function acceptable(c: CommonsCandidate): string | null {
  if (c.nonFree) return "non-free";
  if (!FREE_LICENCE.test(c.license.trim())) return `licence not allowed: ${c.license || "unknown"}`;
  if (/\b(nc|nd)\b/i.test(c.license)) return "non-commercial or no-derivatives licence";
  if (!MIME_OK.has(c.mime)) return `format not allowed: ${c.mime}`;
  if (c.originalWidth < MIN_WIDTH && c.originalHeight < MIN_WIDTH) return "too small";
  const ratio = c.originalWidth / c.originalHeight;
  if (ratio > 3 || ratio < 0.33) return "extreme proportions";
  if (NOT_A_PHOTO.test(c.title)) return "not an editorial photograph";
  if (!c.artist) return "no author or institution stated";
  return null;
}

/** Commons API client. Wikimedia asks automated clients to identify themselves with a contact. */
export class WikimediaCommons implements PictureLibrary {
  constructor(private readonly userAgent: string, private readonly fetchImpl: typeof fetch = fetch) {}

  async search(query: string, limit = 10): Promise<CommonsCandidate[]> {
    const url = new URL(API);
    const params: Record<string, string> = {
      action: "query", format: "json", formatversion: "2", maxlag: "5",
      generator: "search", gsrsearch: `${query} filetype:bitmap`, gsrnamespace: "6", gsrlimit: String(limit),
      prop: "imageinfo", iiprop: "url|size|mime|extmetadata", iiurlwidth: "2560",
      iiextmetadatafilter: "LicenseShortName|LicenseUrl|Artist|Credit|ImageDescription|DateTimeOriginal|NonFree|Restrictions",
    };
    for (const [k, v] of Object.entries(params)) url.searchParams.set(k, v);
    const res = await this.fetchImpl(url, { headers: { "User-Agent": this.userAgent, accept: "application/json" }, signal: AbortSignal.timeout(15_000) });
    if (!res.ok) throw new Error(`Commons search failed (HTTP ${res.status})`);
    const body = (await res.json()) as { query?: { pages?: CommonsPage[] } };
    const pages = (body.query?.pages ?? []).sort((a, b) => (a.index ?? 0) - (b.index ?? 0));
    return pages.flatMap((p) => {
      const ii = p.imageinfo?.[0];
      if (!ii?.thumburl || !ii.descriptionurl) return [];
      const m = ii.extmetadata ?? {};
      const preview = ii.thumburl.replace(/\/\d+px-/, "/640px-");
      return [{
        title: p.title,
        pageUrl: ii.descriptionurl,
        previewUrl: ii.width > 640 ? preview : ii.url,
        imageUrl: ii.thumburl,
        width: ii.thumbwidth ?? ii.width,
        height: ii.thumbheight ?? ii.height,
        originalWidth: ii.width,
        originalHeight: ii.height,
        mime: ii.mime ?? "",
        license: plain(m.LicenseShortName?.value),
        licenseUrl: plain(m.LicenseUrl?.value) || null,
        artist: plain(m.Artist?.value).slice(0, 200),
        description: plain(m.ImageDescription?.value).slice(0, 600),
        date: plain(m.DateTimeOriginal?.value).slice(0, 60),
        nonFree: plain(m.NonFree?.value) === "true",
        restrictions: plain(m.Restrictions?.value),
      }];
    });
  }
}

type CommonsPage = {
  title: string;
  index?: number;
  imageinfo?: {
    url: string; descriptionurl?: string; thumburl?: string; thumbwidth?: number; thumbheight?: number;
    width: number; height: number; mime?: string;
    extmetadata?: Record<string, { value?: string }>;
  }[];
};

/** Only Commons hosts are ever stored as image sources (enforced again by the website). */
export const COMMONS_IMAGE_URL = /^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\//;
