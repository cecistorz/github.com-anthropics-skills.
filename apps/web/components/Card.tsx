import Link from "next/link";
import { sectionBySlug, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import type { EditionArticle } from "@/lib/edition";
import { formatDate } from "@/lib/format";
import { href } from "@/lib/site";
import { EditorialImage, isUpright } from "./EditorialImage";

/** Section name, set in the meta line after the headline, linking to the section. */
export function SectionTag({ article, locale }: { article: EditionArticle; locale: Locale }) {
  const section = sectionBySlug.get(article.section);
  if (!section) return null;
  return <Link href={href.section(locale, section.slug)} className="tag">{section.name[locale]}</Link>;
}

export function Meta({ article, locale, t, date = true, section }: { article: EditionArticle; locale: Locale; t: Dictionary; date?: boolean; section?: "link" | "opinion" }) {
  return (
    <p className="meta">
      {section === "link" ? <><SectionTag article={article} locale={locale} /><span aria-hidden="true" className="meta__sep">·</span></> : null}
      {section === "opinion" ? <><span className="tag tag--static">{t.opinion}</span><span aria-hidden="true" className="meta__sep">·</span></> : null}
      <span className="meta__by">{article.byline[locale]}</span>
      {date ? <><span aria-hidden="true" className="meta__sep">·</span><time dateTime={article.publishedAt}>{formatDate(article.publishedAt, locale)}</time></> : null}
      {article.origin === "automated" ? <span className="meta__ai" title={t.portal.automatedTagTitle}>{t.portal.automatedTag}</span> : null}
    </p>
  );
}

type Variant = "lead" | "feature" | "secondary" | "headline" | "compact" | "opinion";

/**
 * Story teasers in several editorial formats. Hierarchy comes from the format chosen by the page,
 * not from a uniform card: headline-only items, secondary stories, a horizontal feature,
 * the lead story and opinion are deliberately different.
 */
export function Card({ article, locale, t, variant, headingLevel = 3, image = true, dek = true, sizes, priority = false }: {
  article: EditionArticle; locale: Locale; t: Dictionary; variant: Variant; headingLevel?: 2 | 3;
  /** Show the photograph when the story has one. */
  image?: boolean; dek?: boolean; sizes?: string; priority?: boolean;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const link = href.article(locale, article.slug);
  const photo = image && article.image && variant !== "headline" && variant !== "opinion" ? article.image : undefined;
  // Upright pictures (portraits, posters, full-length figures) keep an upright frame instead of
  // being sliced into a landscape band; the lead keeps the page's horizontal rhythm with a 4:3 frame.
  const upright = photo ? isUpright(photo) : false;
  const ratio = upright ? (variant === "lead" ? "4 / 3" : "4 / 5") : variant === "compact" || variant === "feature" ? "4 / 3" : "3 / 2";
  return (
    <article className={`story story--${variant}${photo ? " story--with-photo" : ""}`}>
      {photo ? (
        <EditorialImage className="story__photo" href={link} image={photo} locale={locale} ratio={ratio} sizes={sizes ?? "(min-width: 64rem) 33vw, 100vw"} priority={priority} quality={variant === "lead" ? 88 : 75} caption={variant === "lead" || variant === "feature" ? "credit" : "none"} />
      ) : null}
      <div className="story__text">
        <H className="story__title"><Link href={link}>{article.title[locale]}</Link></H>
        {dek && variant !== "headline" && variant !== "compact" ? <p className="story__dek">{article.dek[locale]}</p> : null}
        <Meta article={article} locale={locale} t={t} date={variant !== "opinion" && variant !== "compact"} section={variant === "opinion" ? "opinion" : "link"} />
      </div>
    </article>
  );
}

/** Section heading: a strong rule above, small capitals, optional "see all". */
export function BandHead({ id, title, more, moreLabel }: { id: string; title: string; more?: string; moreLabel?: string }) {
  return (
    <header className="band-title">
      <h2 id={id} className="band-title__text">{title}</h2>
      {more && moreLabel ? <Link href={more} className="band-title__more">{moreLabel} <span aria-hidden="true">→</span></Link> : null}
    </header>
  );
}
