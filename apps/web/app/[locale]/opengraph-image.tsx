import { ImageResponse } from "next/og";
import { LOCALES, isLocale } from "@hlj/content";
import { getDictionary } from "@/lib/dictionary";
import { OG_SIZE, OgCard, ogFonts } from "@/lib/og";

export const size = OG_SIZE;
export const contentType = "image/png";
export const alt = "High Luxury Journal";

export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

/** The house card, inherited by every page that does not generate its own. */
export default async function Image({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  return new ImageResponse(
    <OgCard tone="obsidian" brand={t.brand} kicker={t.established} title={t.tagline} dek={t.footer.about} foot={t.launchEdition} />,
    { ...OG_SIZE, fonts: await ogFonts() },
  );
}
