import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, sectionBySlug, sections } from "@hlj/content";
import { getEdition, inSection } from "@/lib/edition";
import { Story } from "@/components/Story";
import { getDictionary } from "@/lib/dictionary";
import { pad2 } from "@/lib/format";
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
  return { title: s.kicker[locale], description: s.description[locale], alternates: alternates(locale, (l) => href.section(l, slug)) };
}

export default async function SectionPage({ params }: PageProps<"/[locale]/section/[slug]">) {
  const { locale, slug } = await params;
  const s = sectionBySlug.get(slug);
  if (!isLocale(locale) || !s) notFound();
  const t = getDictionary(locale);
  const list = inSection(await getEdition(), slug);
  const [lead, ...rest] = list;
  return (
    <div className="section-page" data-atmosphere={s.atmosphere === "heritage" ? undefined : s.atmosphere}>
      <header className="section-head">
        <p className="section-head__num" aria-hidden="true">Nº {pad2(s.number)}</p>
        <p className="label label--accent">{s.kicker[locale]}</p>
        <h1 className="page-title">{s.name[locale]}</h1>
        <p className="page-intro">{s.description[locale]}</p>
        <p className="section-head__count">{t.stories(list.length)}</p>
      </header>
      <div className="section-body">
        {lead ? <div className="section-lead"><Story article={lead} locale={locale} t={t} variant="cover" headingLevel={2} /></div> : null}
        {rest.length ? <div className="columns-3">{rest.map((a) => <Story key={a.slug} article={a} locale={locale} t={t} variant="column" headingLevel={2} />)}</div> : null}
        {!lead ? (
          <div className="empty-state empty-state--section">
            <span className="empty-state__mark" aria-hidden="true">◆</span>
            <p>{t.sectionEmpty}</p>
            <Link href={href.heritage(locale)} className="text-link">{t.openArchive}</Link>
          </div>
        ) : null}
      </div>
    </div>
  );
}
