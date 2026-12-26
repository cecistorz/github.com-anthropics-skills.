import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, sectionBySlug } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { LibraryList } from "@/components/story/LibraryList";
import { getDictionary } from "@/lib/dictionary";
import { alternates, href } from "@/lib/site";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

export async function generateMetadata({ params }: PageProps<"/[locale]/library">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  // Personal, device-local page: keep it out of search indexes.
  return { title: t.library.title, alternates: alternates(locale, href.library), robots: { index: false, follow: true } };
}

export default async function LibraryPage({ params }: PageProps<"/[locale]/library">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const entries = (await getEdition()).live.map((a) => ({
    slug: a.slug,
    title: a.title[locale],
    dek: a.dek[locale],
    kicker: sectionBySlug.get(a.section)?.kicker[locale] ?? "",
    href: href.article(locale, a.slug),
  }));
  return (
    <div className="page-shell library-page">
      <header className="page-head">
        <h1 className="page-title page-title--display">{t.library.title}</h1>
        <p className="label label--accent">{t.library.kicker}</p>
        <p className="page-intro">{t.library.intro}</p>
      </header>
      <LibraryList entries={entries} empty={t.library.empty} remove={t.library.remove} />
    </div>
  );
}
