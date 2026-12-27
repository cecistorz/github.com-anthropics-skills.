import { LOCALES, type Locale } from "@hlj/content";

/** Public origin. Must be set in production (see .env.example). */
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000").replace(/\/$/, "");

/** Edition metadata — bumped by the newsroom with each edition. */
export const EDITION = { number: 1, date: "2026-12-06" } as const;

export const href = {
  home: (l: Locale) => `/${l}`,
  article: (l: Locale, slug: string) => `/${l}/article/${slug}`,
  section: (l: Locale, slug: string) => `/${l}/section/${slug}`,
  heritage: (l: Locale) => `/${l}/heritage`,
  calendar: (l: Locale) => `/${l}/calendar`,
  innerCircle: (l: Locale) => `/${l}/inner-circle`,
  library: (l: Locale) => `/${l}/library`,
  search: (l: Locale) => `/${l}/search`,
  about: (l: Locale) => `/${l}/about`,
  privacy: (l: Locale) => `/${l}/privacy`,
  terms: (l: Locale) => `/${l}/terms`,
  feed: (l: Locale) => `/${l}/feed.xml`,
  latest: (l: Locale) => `/${l}/latest`,
  credits: (l: Locale) => `/${l}/credits`,
  edition: (l: Locale) => `/${l}/edition`,
  newsletter: (l: Locale) => `/${l}/newsletter`,
};

/** Canonical + hreflang alternates for a path that exists identically in every locale. */
export function alternates(locale: Locale, path: (l: Locale) => string) {
  return {
    canonical: `${SITE_URL}${path(locale)}`,
    languages: {
      ...Object.fromEntries(LOCALES.map((l) => [l === "pt" ? "pt-BR" : "en", `${SITE_URL}${path(l)}`])),
      "x-default": `${SITE_URL}${path("pt")}`,
    },
  };
}

export const htmlLang: Record<Locale, string> = { pt: "pt-BR", en: "en" };
