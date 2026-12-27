import { ImageResponse } from "next/og";
import { LOCALES, isLocale, sectionBySlug } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import sharp from "sharp";
import { OG_SIZE, OgCard, ogFonts, ogPhoto } from "@/lib/og";

// JPEG, not PNG: a photographic card stays well under the ~300 KB that WhatsApp accepts for previews.
export const contentType = "image/jpeg";
export const revalidate = 300;

/** Cards for the stories known at build time are prerendered; later ones render on first request. */
export async function generateStaticParams() {
  const { all } = await getEdition();
  return LOCALES.flatMap((locale) => all.map((a) => ({ locale, slug: a.slug })));
}

/** One card per story, described by its headline (the alt text link previews read aloud). */
export async function generateImageMetadata({ params }: { params: { locale: string; slug: string } }) {
  const a = (await getEdition()).bySlug.get(params.slug);
  const title = a && isLocale(params.locale) ? a.title[params.locale] : "High Luxury Journal";
  return [{ id: "card", alt: `${title} — High Luxury Journal`, size: OG_SIZE, contentType }];
}

export default async function Image({ params }: { params: Promise<{ locale: string; slug: string }>; id: Promise<string> }) {
  const { locale, slug } = await params;
  const a = (await getEdition()).bySlug.get(slug);
  if (!isLocale(locale) || !a) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  const section = sectionBySlug.get(a.section);
  const retracted = a.status === "retracted";
  // A retracted story is never shown with its picture.
  const photo = retracted ? null : await ogPhoto(a.image);
  const png = new ImageResponse(
    <OgCard
      tone={!photo && section?.atmosphere === "obsidian" ? "navy" : "ivory"}
      brand={t.brand}
      kicker={retracted ? t.retractedTitle : (section?.name[locale] ?? "")}
      title={a.title[locale]}
      dek={retracted ? undefined : a.dek[locale]}
      foot={formatDate(a.publishedAt, locale)}
      photo={photo}
    />,
    { ...OG_SIZE, fonts: await ogFonts() },
  );
  const jpeg = await sharp(Buffer.from(await png.arrayBuffer())).jpeg({ quality: 84, mozjpeg: true, chromaSubsampling: "4:4:4" }).toBuffer();
  return new Response(new Uint8Array(jpeg), { headers: { "content-type": contentType, "cache-control": png.headers.get("cache-control") ?? "public, max-age=300" } });
}
