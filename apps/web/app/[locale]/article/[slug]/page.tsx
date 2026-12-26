import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale, sectionBySlug } from "@hlj/content";
import { getEdition, related as relatedTo } from "@/lib/edition";
import { ArticleBody } from "@/components/ArticleBody";
import { ArticleTools } from "@/components/ArticleTools";
import { JsonLd } from "@/components/JsonLd";
import { EditorialImage, isUpright } from "@/components/EditorialImage";
import { ReadingProgress } from "@/components/ReadingProgress";
import { BandHead, Card, SectionTag } from "@/components/Card";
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
      section: sectionBySlug.get(a.section)?.name[locale],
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

  const kindLabel = isOpinion ? t.opinion : isLong ? t.portal.special : null;

  return (
    <div className={`article-page article-page--${a.template}`}>
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": isOpinion ? "OpinionNewsArticle" : "NewsArticle",
        headline: a.title[locale],
        description: a.dek[locale],
        inLanguage: locale === "pt" ? "pt-BR" : "en",
        datePublished: a.publishedAt,
        dateModified: a.updatedAt,
        articleSection: section.name[locale],
        keywords: a.tags.join(", "),
        mainEntityOfPage: url,
        url,
        ...(a.image ? { image: { "@type": "ImageObject", url: a.image.src.startsWith("https://") ? a.image.src : `${SITE_URL}${a.image.src}`, width: a.image.width, height: a.image.height, caption: a.image.caption[locale], creditText: a.image.credit, license: a.image.licenseUrl ?? a.image.sourceUrl, acquireLicensePage: a.image.sourceUrl } } : {}),
        author: { "@type": "Organization", name: a.byline[locale], url: `${SITE_URL}${href.about(locale)}` },
        ...(a.origin === "automated" ? { citation: a.sources.map((s) => ({ "@type": "CreativeWork", name: s.title, url: s.url, publisher: { "@type": "Organization", name: s.publisher } })) } : {}),
        publisher: { "@type": "NewsMediaOrganization", name: t.brand, url: SITE_URL },
        isAccessibleForFree: a.access === "open",
      }} />
      <ReadingProgress targetId="article" label={t.progress} />

      <article id="article" className="article" aria-labelledby="article-title">
        <header className="article-header">
          <h1 id="article-title" className="article-header__title">{a.title[locale]}</h1>
          <p className="article-header__dek">{a.dek[locale]}</p>
          <p className="article-header__tags">
            <SectionTag article={a} locale={locale} />
            {kindLabel ? <span className="tag tag--static tag--muted">{kindLabel}</span> : null}
            {a.origin === "automated" ? <span className="tag tag--static tag--muted" title={t.portal.automatedTagTitle}>{t.automated.badge}</span> : null}
          </p>
          <div className="article-header__meta">
            <p className="meta">
              <span>{t.by} <Link href={href.about(locale)} className="meta__author">{a.byline[locale]}</Link></span>
              <span aria-hidden="true" className="meta__sep">·</span>
              <span>{t.published} <time dateTime={a.publishedAt}>{formatDate(a.publishedAt, locale)}</time></span>
              {a.updatedAt !== a.publishedAt ? <><span aria-hidden="true" className="meta__sep">·</span><span>{t.updated} <time dateTime={a.updatedAt}>{formatDate(a.updatedAt, locale)}</time></span></> : null}
              {a.withheld ? null : <><span aria-hidden="true" className="meta__sep">·</span><span>{t.minutes(a.readingMinutes[locale])}</span></>}
            </p>
            <ArticleTools slug={a.slug} title={a.title[locale]} labels={{ save: t.save, saved: t.saved, share: t.share, linkCopied: t.linkCopied, readingMode: t.readingMode, exitReadingMode: t.exitReadingMode }} />
          </div>
        </header>

        {a.image && !isOpinion ? (
          isUpright(a.image) ? (
            // An upright picture is shown whole, at a reading width, rather than cropped to fill the column.
            <EditorialImage image={a.image} locale={locale} className="article-photo article-photo--upright" sizes="(min-width: 40rem) 600px, 100vw" priority quality={88} caption="full" />
          ) : (
            <EditorialImage image={a.image} locale={locale} className="article-photo" sizes="(min-width: 72rem) 1080px, 100vw" priority quality={88} caption="full" />
          )
        ) : null}

        {isLong && toc.length ? (
          <nav className="toc" aria-labelledby="toc-title" data-chrome>
            <p id="toc-title" className="toc__title">{t.toc}</p>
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
            <ArticleBody blocks={blocks} dropcap={!isOpinion && a.origin !== "automated"} />
          )}
          {isOpinion ? <p className="disclosure">{t.opinionNote}</p> : null}
          {a.origin === "automated" ? (
            <section className="automated-note" aria-labelledby="automated-title">
              <h2 id="automated-title" className="notice__title">{t.automated.title}</h2>
              <p>{t.automated.text}</p>
              {a.sources.length ? (
                <>
                  <h3 className="label">{t.automated.sources}</h3>
                  <ol className="sources">
                    {a.sources.map((s) => (
                      <li key={s.url}>
                        <a href={s.url} rel="noopener noreferrer nofollow" target="_blank">{s.publisher} — {s.title}</a>
                        {s.publishedDate ? <> · <time dateTime={s.publishedDate}>{formatDate(s.publishedDate, locale)}</time></> : null}
                      </li>
                    ))}
                  </ol>
                </>
              ) : null}
            </section>
          ) : null}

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
            {a.image ? <p className="standards-note">{t.portal.credits}: {a.image.credit} · {a.image.license[locale]}. <Link href={href.credits(locale)} className="text-link">{t.portal.credits}</Link></p> : null}
            <p className="standards-note">{t.standardsNote} <Link href={href.about(locale)} className="text-link">{t.readStandards}</Link></p>
          </footer>
        </div>
      </article>

      <section className="container related" aria-labelledby="related-title" data-chrome>
        <BandHead id="related-title" title={t.related} />
        <div className="related__grid">
          {related.map((r) => <Card key={r.slug} article={r} locale={locale} t={t} variant="secondary" sizes="(min-width: 64rem) 30vw, 100vw" />)}
        </div>
      </section>
    </div>
  );
}
