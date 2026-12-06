import { readFile } from "node:fs/promises";
import { join } from "node:path";
import type { ReactNode } from "react";

/**
 * Shared frame for generated social cards (1200×630). Social images are rendered outside the
 * page's CSS, so the semantic tokens cannot be read here: this palette mirrors the primitives in
 * styles/tokens.css and must be kept in step with them.
 */
export const OG_SIZE = { width: 1200, height: 630 } as const;

const PALETTE = {
  ivory: { surface: "#f6f3eb", ink: "#0c0c0d", muted: "#5c5850", accent: "#6b5630", rule: "#bca478" },
  obsidian: { surface: "#0c0c0d", ink: "#ece8de", muted: "#a29d92", accent: "#bca478", rule: "#bca478" },
} as const;
export type OgTone = keyof typeof PALETTE;

// Resolved from the app root, as Next's docs prescribe (satori reads .woff, not .woff2).
const fontDir = join(process.cwd(), "node_modules/@fontsource/cormorant-garamond/files");
const load = (file: string) => readFile(join(fontDir, file));

let fontsPromise: Promise<{ name: string; data: Buffer; weight: 500 | 600; style: "normal" | "italic" }[]> | null = null;
export function ogFonts() {
  fontsPromise ??= Promise.all([
    load("cormorant-garamond-latin-500-normal.woff").then((data) => ({ name: "Cormorant", data, weight: 500 as const, style: "normal" as const })),
    load("cormorant-garamond-latin-500-italic.woff").then((data) => ({ name: "Cormorant", data, weight: 500 as const, style: "italic" as const })),
    load("cormorant-garamond-latin-600-normal.woff").then((data) => ({ name: "Cormorant", data, weight: 600 as const, style: "normal" as const })),
  ]);
  return fontsPromise;
}

/** Title size steps down with length so long headlines stay within three lines. */
function titleSize(title: string): number {
  if (title.length <= 48) return 76;
  if (title.length <= 80) return 64;
  if (title.length <= 120) return 54;
  return 46;
}

export function OgCard({ tone, kicker, title, dek, foot, brand }: { tone: OgTone; kicker: string; title: string; dek?: string; foot: string; brand: string }): ReactNode {
  const c = PALETTE[tone];
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", flexDirection: "column", background: c.surface, color: c.ink, fontFamily: "Cormorant", padding: "56px 72px" }}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", borderBottom: `1px solid ${c.rule}`, paddingBottom: 22 }}>
        <span style={{ fontSize: 34, fontWeight: 600, letterSpacing: 1 }}>{brand}</span>
        <span style={{ fontSize: 22, color: c.muted, fontStyle: "italic" }}>{foot}</span>
      </div>
      <div style={{ display: "flex", flexDirection: "column", flexGrow: 1, justifyContent: "center" }}>
        <span style={{ fontSize: 22, letterSpacing: 5, textTransform: "uppercase", color: c.accent, marginBottom: 26 }}>{kicker}</span>
        <span style={{ fontSize: titleSize(title), fontWeight: 500, lineHeight: 1.06, letterSpacing: -0.5 }}>{title}</span>
        {dek ? <span style={{ marginTop: 28, fontSize: 30, fontStyle: "italic", color: c.muted, lineHeight: 1.25 }}>{dek.length > 150 ? `${dek.slice(0, 147).trimEnd()}…` : dek}</span> : null}
      </div>
      <div style={{ display: "flex", height: 2, width: 120, background: c.rule }} />
    </div>
  );
}
