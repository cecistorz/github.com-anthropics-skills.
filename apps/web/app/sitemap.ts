import type { MetadataRoute } from "next";
import { LOCALES, articles, sections } from "@hlj/content";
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

export default function sitemap(): MetadataRoute.Sitemap {
  return [
    ...entry(href.home, EDITION.date, 1),
    ...entry(href.heritage, EDITION.date, 0.8),
    ...entry(href.calendar, EDITION.date, 0.6),
    ...entry(href.about, EDITION.date, 0.5),
    ...entry(href.innerCircle, EDITION.date, 0.4),
    ...sections.flatMap((s) => entry((l) => href.section(l, s.slug), EDITION.date, 0.6)),
    ...articles.flatMap((a) => entry((l) => href.article(l, a.slug), a.updatedAt, 0.9)),
  ];
}
