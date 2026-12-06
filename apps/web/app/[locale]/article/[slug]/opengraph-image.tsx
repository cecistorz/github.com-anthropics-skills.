import { ImageResponse } from "next/og";
import { LOCALES, isLocale, sectionBySlug } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { OG_SIZE, OgCard, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const revalidate = 300;
export const alt = "High Luxury Journal";

/** Cards for the stories known at build time are prerendered; later ones render on first request. */
export async function generateStaticParams() {
  const { all } = await getEdition();
  return LOCALES.flatMap((locale) => all.map((a) => ({ locale, slug: a.slug })));
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }> }) {
  const { locale, slug } = await params;
  const a = (await getEdition()).bySlug.get(slug);
  if (!isLocale(locale) || !a) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  const section = sectionBySlug.get(a.section);
  const retracted = a.status === "retracted";
  return new ImageResponse(
    <OgCard
      tone={section?.atmosphere === "obsidian" ? "obsidian" : "ivory"}
      brand={t.brand}
      kicker={retracted ? t.retractedTitle : (section?.kicker[locale] ?? "")}
      title={a.title[locale]}
      dek={retracted ? undefined : a.dek[locale]}
      foot={formatDate(a.publishedAt, locale)}
    />,
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
