import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, sectionBySlug } from "@hlj/content";
import { getEdition, related as relatedTo } from "@/lib/edition";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleTools } from "@/components/ArticleTools";
import { JsonLd } from "@/components/JsonLd";
import { Plate } from "@/components/Plate";
import { ReadingProgress } from "@/components/ReadingProgress";
import { Kicker, Story } from "@/components/Story";
import { getDictionary } from "@/lib/dictionary";
import { formatDate } from "@/lib/format";
import { SITE_URL, alternates, href } from "@/lib/site";

/** Stories published after the last build are rendered on first request, then cached. */
export const dynamicParams = true;
export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS
export async function generateStaticParams() {
  const { all } = await getEdition();
  return LOCALES.flatMap((locale) => all.map((a) => ({ locale, slug: a.slug })));
}

export async function generateMetadata({ params }: PageProps<"/[locale]/article/[slug]">): Promise<Metadata> {
  const { locale, slug } = await params;
  const a = (await getEdition()).bySlug.get(slug);
  if (!isLocale(locale) || !a) return {};
  return {
    ...(a.status === "retracted" ? { robots: { index: false, follow: true } } : {}),
    title: a.title[locale],
    description: a.dek[locale],
    alternates: alternates(locale, (l) => href.article(l, slug)),
    authors: [{ name: a.byline[locale] }],
    openGraph: {
      type: "article",
      title: a.title[locale],
      description: a.dek[locale],
      publishedTime: a.publishedAt,
      modifiedTime: a.updatedAt,
      section: sectionBySlug.get(a.section)?.kicker[locale],
      tags: a.tags,
    },
  };
}

export default async function ArticlePage({ params }: PageProps<"/[locale]/article/[slug]">) {
  const { locale, slug } = await params;
  if (!isLocale(locale)) notFound();
  const edition = await getEdition();
  const a = edition.bySlug.get(slug);
  if (!a) notFound();
  const t = getDictionary(locale);
  const section = sectionBySlug.get(a.section)!;
  const blocks = a.blocks[locale];
  const toc = blocks.filter((b) => b.type === "heading");
  const isOpinion = a.template === "opinion";
  const isLong = a.template === "longform";
  const related = relatedTo(edition, a);
  const retracted = a.status === "retracted";
  const url = `${SITE_URL}${href.article(locale, slug)}`;

  return (
    <div className={`article-shell article-shell--${a.template}`} data-atmosphere={section.atmosphere === "quiet" ? "quiet" : undefined}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": isOpinion ? "OpinionNewsArticle" : "NewsArticle",
        headline: a.title[locale],
        description: a.dek[locale],
        inLanguage: locale === "pt" ? "pt-BR" : "en",
        datePublished: a.publishedAt,
        dateModified: a.updatedAt,
        articleSection: section.kicker[locale],
        keywords: a.tags.join(", "),
        mainEntityOfPage: url,
        url,
        author: { "@type": "Organization", name: a.byline[locale], url: `${SITE_URL}${href.about(locale)}` },
        publisher: { "@type": "NewsMediaOrganization", name: t.brand, url: SITE_URL },
        isAccessibleForFree: a.access === "open",
      }} />
      <ReadingProgress targetId="article" label={t.progress} />

      <article id="article" className="article" aria-labelledby="article-title">
        <header className={`article-head ${section.atmosphere === "obsidian" ? "article-head--obsidian" : ""}`} data-atmosphere={section.atmosphere === "obsidian" ? "obsidian" : undefined}>
          <div className="article-head__text">
            {isOpinion ? <p className="label label--accent article-head__opinion">{t.opinion}</p> : null}
            <Kicker article={a} locale={locale} />
            <h1 id="article-title" className="article-head__title">{a.title[locale]}</h1>
            <p className="article-head__dek">{a.dek[locale]}</p>
            <div className="article-head__meta">
              <p className="byline">
                <span className="byline__by">{t.by}</span> <Link href={href.about(locale)} className="byline__name">{a.byline[locale]}</Link>
              </p>
              <p className="dateline">
                <span>{t.published} <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time></span>
                {a.updatedAt !== a.publishedAt ? <span> · {t.updated} <time dateTime={a.updatedAt}>{formatDate(a.updatedAt, locale)}</time></span> : null}
                {a.withheld ? null : <><span aria-hidden="true" className="sep">·</span><span>{t.minutes(a.readingMinutes[locale])}</span></>}
              </p>
            </div>
            <ArticleTools slug={a.slug} title={a.title[locale]} labels={{ save: t.save, saved: t.saved, share: t.share, linkCopied: t.linkCopied, readingMode: t.readingMode, exitReadingMode: t.exitReadingMode }} />
          </div>
          {!isOpinion ? (
            <figure className="article-head__figure">
              <Plate motif={a.plate.motif} tone={a.plate.tone} label={a.plate.caption[locale]} />
              <figcaption className="caption">{a.plate.caption[locale]}</figcaption>
            </figure>
          ) : null}
        </header>

        <div className={`article-layout ${isLong && toc.length ? "article-layout--toc" : ""}`}>
          {isLong && toc.length ? (
            <nav className="toc" aria-labelledby="toc-title" data-chrome>
              <p id="toc-title" className="label">{t.toc}</p>
              <ol>
                {toc.map((h) => <li key={h.id}><a href={`#${h.id}`}>{h.text}</a></li>)}
              </ol>
            </nav>
          ) : null}

          <div className="article-main">
            {retracted ? (
              <div className="notice notice--retraction" role="note" aria-labelledby="notice-title">
                <p id="notice-title" className="notice__title">{t.retractedTitle}</p>
                <p>{t.retractedText}</p>
              </div>
            ) : a.withheld ? (
              <div className="notice" role="note" aria-labelledby="notice-title">
                <p id="notice-title" className="notice__title">{t.membersTitle}</p>
                <p>{t.membersText} <Link href={href.innerCircle(locale)} className="text-link">The Inner Circle</Link></p>
              </div>
            ) : (
              <ArticleBody blocks={blocks} dropcap={!isOpinion} />
            )}
            {isOpinion ? <p className="disclosure">{t.opinionNote}</p> : null}

            <footer className="article-foot">
              <section className="revisions" aria-labelledby="revisions-title">
                <h2 id="revisions-title" className="label">{t.history}</h2>
                <ol>
                  {a.revisions.map((r, i) => (
                    <li key={i} data-kind={r.kind}>
                      <time dateTime={r.date}>{formatDate(r.date, locale)}</time>
                      <span className="revisions__kind">{t.revisionKinds[r.kind]}</span>
                      <span>{r.note[locale]}</span>
                    </li>
                  ))}
                </ol>
              </section>
              <p className="standards-note">{t.standardsNote} <Link href={href.about(locale)} className="text-link">{t.readStandards}</Link></p>
            </footer>
          </div>
        </div>
      </article>

      <aside className="related" aria-labelledby="related-title" data-chrome>
        <h2 id="related-title" className="band-head__title">{t.related}</h2>
        <div className="columns-3">
          {related.map((r) => <Story key={r.slug} article={r} locale={locale} t={t} variant="column" />)}
        </div>
      </aside>
    </div>
  );
}
