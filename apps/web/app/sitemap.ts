import type { MetadataRoute } from "next";
import { LOCALES, sections } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { LEGAL_UPDATED } from "@/lib/legal";
import { EDITION, SITE_URL, href } from "@/lib/site";
import type { Locale } from "@hlj/content";

function entry(path: (l: Locale) => string, lastModified: string, priority: number): MetadataRoute.Sitemap {
  return LOCALES.map((l) => ({
    url: `${SITE_URL}${path(l)}`,
    lastModified,
    priority,
    alternates: { languages: { "pt-BR": `${SITE_URL}${path("pt")}`, en: `${SITE_URL}${path("en")}` } },
  }));
}

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { live } = await getEdition();
  return [
    ...entry(href.home, EDITION.date, 1),
    ...entry(href.latest, EDITION.date, 0.9),
    ...entry(href.edition, EDITION.date, 0.7),
    ...entry(href.newsletter, EDITION.date, 0.6),
    ...entry(href.credits, EDITION.date, 0.2),
    ...entry(href.heritage, EDITION.date, 0.8),
    ...entry(href.calendar, EDITION.date, 0.6),
    ...entry(href.about, EDITION.date, 0.5),
    ...entry(href.innerCircle, EDITION.date, 0.4),
    ...entry(href.search, EDITION.date, 0.3),
    ...entry(href.privacy, LEGAL_UPDATED, 0.2),
    ...entry(href.terms, LEGAL_UPDATED, 0.2),
    ...sections.flatMap((s) => entry((l) => href.section(l, s.slug), EDITION.date, 0.6)),
    ...live.flatMap((a) => entry((l) => href.article(l, a.slug), a.updatedAt, 0.9)),
  ];
}
