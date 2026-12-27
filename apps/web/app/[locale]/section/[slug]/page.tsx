import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, sectionBySlug, sections } from "@hlj/content";
import { BandHead, Card } from "@/components/story/Card";
import { getDictionary } from "@/lib/dictionary";
import { getEdition, inSection } from "@/lib/edition";
import { alternates, href } from "@/lib/site";

export const dynamicParams = false;
export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS
export function generateStaticParams() {
  return LOCALES.flatMap((locale) => sections.map((s) => ({ locale, slug: s.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/section/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const s = sectionBySlug.get(slug);
  if (!isLocale(locale) || !s) return {};
  return { title: s.name[locale], description: s.description[locale], alternates: alternates(locale, (l) => href.section(l, slug)) };
}

/** A section front: its lead story, then picture stories and a column of headlines. */
export default async function SectionPage({ params }: PageProps<"/[locale]/section/[slug]">) {
  const { locale, slug } = await params;
  const s = sectionBySlug.get(slug);
  if (!isLocale(locale) || !s) notFound();
  const t = getDictionary(locale);
  const edition = await getEdition();
  const list = inSection(edition, slug);
  const [lead, ...rest] = list;
  const pictures = rest.filter((a) => a.image).slice(0, 2);
  const headlines = rest.filter((a) => !pictures.includes(a));
  const elsewhere = edition.live.filter((a) => a.section !== slug).slice(0, 5);
  return (
    <div className="container page-portal">
      <header className="portal-head portal-head--section">
        <p className="tag tag--static">{s.kicker[locale]}</p>
        <h1 className="portal-head__title">{s.name[locale]}</h1>
        <p className="portal-head__dek">{s.description[locale]}</p>
      </header>
      <div className="section-front">
        <div className="section-front__main">
          {lead ? <Card article={lead} locale={locale} t={t} variant="lead" headingLevel={2} priority sizes="(min-width: 64rem) 60vw, 100vw" /> : (
            <div className="empty-panel">
              <p>{t.sectionEmpty}</p>
              <Link href={href.heritage(locale)} className="text-link">{t.openArchive}</Link>
            </div>
          )}
          {pictures.length ? <div className="pair">{pictures.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="secondary" headingLevel={2} sizes="(min-width: 64rem) 30vw, 100vw" />)}</div> : null}
          {headlines.length ? <div className="columns-ruled">{headlines.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="headline" headingLevel={2} image={false} />)}</div> : null}
        </div>
        <aside className="section-front__aside" aria-labelledby="elsewhere-title">
          <BandHead id="elsewhere-title" title={t.portal.latest} more={href.latest(locale)} moreLabel={t.portal.seeAll} />
          {elsewhere.map((a) => <Card key={a.slug} article={a} locale={locale} t={t} variant="headline" dek={false} image={false} />)}
        </aside>
      </div>
    </div>
  );
}
