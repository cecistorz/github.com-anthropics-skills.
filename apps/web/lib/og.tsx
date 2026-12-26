import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";
import sharp from "sharp";

/**
 * Shared frame for generated social cards (1200×630), the picture shown when a link is shared
 * (WhatsApp, LinkedIn, X, iMessage). Social images are rendered outside the page's CSS, so the
 * semantic tokens cannot be read here: this palette mirrors the primitives in styles/tokens.css
 * and must be kept in step with them.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;

// "ivory" is the day dial (opaline silver), "navy" the anthracite night dial; the keys predate the redesign.
const PALETTE = {
  ivory: { surface: "#eeefec", ink: "#121315", muted: "#575b60", kicker: "#1d3c96", rule: "#121315", hairline: "#c9ccc8", tick: "#8e9296" },
  navy: { surface: "#17191c", ink: "#e7e9ea", muted: "#9da2a8", kicker: "#9db2ff", rule: "#e7e9ea", hairline: "#33373c", tick: "#6d7277" },
} as const;
export type OgTone = keyof typeof PALETTE;

// The site's own families, as static .woff (satori reads neither .woff2 nor variable fonts).
const files = (pkg: string) => join(process.cwd(), "node_modules/@fontsource", pkg, "files");
const load = (pkg: string, file: string) => readFile(join(files(pkg), file));

type OgFont = { name: string; data: Buffer; weight: 400 | 500 | 600; style: "normal" | "italic" };
let fontsPromise: Promise<OgFont[]> | null = null;
export function ogFonts() {
  fontsPromise ??= Promise.all([
    load("bodoni-moda", "bodoni-moda-latin-400-normal.woff").then((data): OgFont => ({ name: "Bodoni Moda", data, weight: 400, style: "normal" })),
    load("bodoni-moda", "bodoni-moda-latin-500-normal.woff").then((data): OgFont => ({ name: "Bodoni Moda", data, weight: 500, style: "normal" })),
    load("bodoni-moda", "bodoni-moda-latin-400-italic.woff").then((data): OgFont => ({ name: "Bodoni Moda", data, weight: 400, style: "italic" })),
    load("jost", "jost-latin-500-normal.woff").then((data): OgFont => ({ name: "Jost", data, weight: 500, style: "normal" })),
  ]);
  return fontsPromise;
}

/** Panel width for the photograph in a picture card; the text takes the rest. */
const PHOTO_W = 520;

/**
 * The story's photograph, cropped on its focal point to fill the card's picture panel and returned
 * as an inline data URL. Local pictures are read from /public; freely licensed Commons pictures are
 * fetched (with a timeout). Any failure returns null and the card falls back to text alone.
 */
export async function ogPhoto(image: { src: string; focal?: { x: number; y: number } | null } | null | undefined): Promise<string | null> {
  if (!image) return null;
  try {
    let input: Buffer;
    if (image.src.startsWith("/images/")) {
      input = await readFile(join(process.cwd(), "public", image.src));
    } else if (/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\//.test(image.src)) {
      const res = await fetch(image.src, { signal: AbortSignal.timeout(8000) });
      if (!res.ok) return null;
      input = Buffer.from(await res.arrayBuffer());
    } else {
      return null;
    }
    const { width = 0, height = 0 } = await sharp(input).metadata();
    if (!width || !height) return null;
    // Largest crop with the panel's proportions, centred on the focal point and kept inside the picture.
    const target = PHOTO_W / OG_SIZE.height;
    const cropW = Math.min(width, Math.round(height * target));
    const cropH = Math.min(height, Math.round(cropW / target));
    const fx = ((image.focal?.x ?? 50) / 100) * width;
    const fy = ((image.focal?.y ?? 50) / 100) * height;
    const left = Math.round(Math.min(Math.max(fx - cropW / 2, 0), width - cropW));
    const top = Math.round(Math.min(Math.max(fy - cropH / 2, 0), height - cropH));
    const jpeg = await sharp(input)
      .rotate()
      .extract({ left, top, width: cropW, height: cropH })
      .resize(PHOTO_W * 2, OG_SIZE.height * 2, { fit: "cover" })
      .toColourspace("srgb")
      .jpeg({ quality: 82, mozjpeg: true })
      .toBuffer();
    return `data:image/jpeg;base64,${jpeg.toString("base64")}`;
  } catch {
    return null;
  }
}

/** Title size steps down with length so long headlines stay within the panel. */
function titleSize(title: string, narrow: boolean): number {
  const n = title.length;
  if (narrow) return n <= 40 ? 64 : n <= 64 ? 56 : n <= 96 ? 48 : 42;
  return n <= 48 ? 76 : n <= 80 ? 64 : n <= 120 ? 54 : 46;
}

const clip = (s: string, max: number) => (s.length > max ? `${s.slice(0, max - 1).trimEnd()}…` : s);

export function OgCard({ tone, kicker, title, dek, foot, brand, photo }: {
  tone: OgTone; kicker: string; title: string; dek?: string; foot: string; brand: string;
  /** Inline data URL from ogPhoto(); when present the card leads with the picture. */
  photo?: string | null;
}): ReactNode {
  const c = PALETTE[tone];
  const narrow = Boolean(photo);
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", background: c.surface, color: c.ink, fontFamily: "Bodoni Moda" }}>
      {photo ? (
        // A plain <img>: satori renders this card into an image file, so next/image does not apply here.
        <img src={photo} width={PHOTO_W} height={OG_SIZE.height} alt="" style={{ width: PHOTO_W, height: OG_SIZE.height, objectFit: "cover" }} />
      ) : null}
      <div style={{ display: "flex", flexDirection: "column", width: narrow ? OG_SIZE.width - PHOTO_W : OG_SIZE.width, height: OG_SIZE.height, padding: narrow ? "52px 60px 48px" : "56px 72px" }}>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${c.ink}`, paddingBottom: 18 }}>
          <span style={{ fontSize: narrow ? 30 : 36, fontWeight: 500, letterSpacing: -0.5 }}>{brand}</span>
          {narrow ? null : <span style={{ fontSize: 22, color: c.muted, fontStyle: "italic" }}>{foot}</span>}
        </div>
        {/* The masthead's railway minute track: sixty divisions, every fifth an hour index. */}
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", height: 12, borderBottom: `1px solid ${c.tick}` }}>
          {Array.from({ length: 61 }, (_, i) => <div key={i} style={{ display: "flex", width: i % 5 ? 1 : 2, height: i % 5 ? 6 : 12, background: i % 5 ? c.tick : c.ink }} />)}
        </div>
        <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
          <span style={{ fontSize: titleSize(title, narrow), fontWeight: 500, lineHeight: 1.05, letterSpacing: -1 }}>{title}</span>
          <span style={{ fontFamily: "Jost", fontWeight: 500, fontSize: 24, color: c.kicker, marginTop: 20 }}>{kicker}</span>
          {dek && !narrow ? <span style={{ marginTop: 26, fontSize: 30, fontStyle: "italic", color: c.muted, lineHeight: 1.3 }}>{clip(dek, 150)}</span> : null}
        </div>
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderTop: `1px solid ${c.hairline}`, paddingTop: 16 }}>
          <div style={{ display: "flex", height: 2, width: 64, background: c.rule }} />
          {narrow ? <span style={{ fontSize: 22, color: c.muted, fontStyle: "italic" }}>{foot}</span> : null}
        </div>
      </div>
    </div>
  );
}
