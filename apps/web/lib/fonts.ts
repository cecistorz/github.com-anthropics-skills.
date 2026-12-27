import localFont from "next/font/local";

/**
 * Three families, set like the printing on a fine dress-watch dial.
 * Bodoni Moda (variable, optical size): the nameplate, headlines and numerals — the dial's printed brand and indices.
 * Source Serif 4 (variable, optical size): reading text, calm at body size.
 * Jost: navigation, metadata and functional labels — the "Swiss Made" line.
 * Self-hosted (SIL Open Font License) via next/font, with metric-adjusted fallbacks to avoid layout shift.
 */
export const display = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-normal.woff2", style: "normal", weight: "400 900" },
    { path: "../node_modules/@fontsource-variable/bodoni-moda/files/bodoni-moda-latin-opsz-italic.woff2", style: "italic", weight: "400 900" },
  ],
  variable: "--font-display-local",
  display: "swap",
  fallback: ["Didot", "Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const serif = localFont({
  src: [
    { path: "../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2", style: "normal", weight: "200 900" },
    { path: "../node_modules/@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-italic.woff2", style: "italic", weight: "200 900" },
  ],
  variable: "--font-serif-local",
  display: "swap",
  fallback: ["Georgia", "serif"],
  adjustFontFallback: "Times New Roman",
});

export const ui = localFont({
  src: [{ path: "../node_modules/@fontsource-variable/jost/files/jost-latin-wght-normal.woff2", style: "normal", weight: "100 900" }],
  variable: "--font-ui-local",
  display: "swap",
  fallback: ["system-ui", "sans-serif"],
  adjustFontFallback: "Arial",
});
