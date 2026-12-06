import Link from "next/link";
import { sectionBySlug, type Article, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import { pad2 } from "@/lib/format";
import { href } from "@/lib/site";
import { Plate } from "./Plate";

export function Kicker({ article, locale, as: Tag = "p" }: { article: Article; locale: Locale; as?: "p" | "span" }) {
  const section = sectionBySlug.get(article.section);
  if (!section) return null;
  return (
    <Tag className="kicker">
      <span className="kicker__num">Nº {pad2(section.number)}</span>
      <Link href={href.section(locale, section.slug)} className="kicker__name">{section.kicker[locale]}</Link>
    </Tag>
  );
}

export function StoryMeta({ article, locale, t }: { article: Article; locale: Locale; t: Dictionary }) {
  return (
    <p className="story-meta">
      <span>{t.by} {article.byline[locale]}</span>
      <span aria-hidden="true" className="sep">·</span>
      <span>{t.minutes(article.readingMinutes[locale])}</span>
    </p>
  );
}

type Variant = "cover" | "column" | "band" | "quiet" | "compact";

/**
 * One editorial teaser, many rhythms. Variants change hierarchy and proportion —
 * not just size — so the front page never reads as a grid of identical cards.
 */
export function Story({ article, locale, t, variant, index, headingLevel = 3 }: {
  article: Article; locale: Locale; t: Dictionary; variant: Variant; index?: number; headingLevel?: 2 | 3;
}) {
  const H = headingLevel === 2 ? "h2" : "h3";
  const link = href.article(locale, article.slug);
  const showPlate = variant !== "compact";
  return (
    <article className={`story story--${variant}`}>
      {showPlate ? (
        <Link href={link} className="story__plate" tabIndex={-1} aria-hidden="true">
          <Plate motif={article.plate.motif} tone={article.plate.tone} label={article.plate.caption[locale]} />
        </Link>
      ) : null}
      <div className="story__text">
        {index !== undefined ? <span className="story__index" aria-hidden="true">{["I", "II", "III", "IV", "V"][index]}</span> : null}
        {variant === "cover" ? <p className="label label--accent">{t.cover}</p> : null}
        <Kicker article={article} locale={locale} />
        <H className="story__title"><Link href={link}>{article.title[locale]}</Link></H>
        <p className="story__dek">{article.dek[locale]}</p>
        <StoryMeta article={article} locale={locale} t={t} />
      </div>
    </article>
  );
}
