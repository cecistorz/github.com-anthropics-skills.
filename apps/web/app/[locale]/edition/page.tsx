import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import type { ReactNode } from "react";
import { isLocale, milestones, sectionBySlug, societyCalendar } from "@hlj/content";
import { EditionBook } from "@/components/EditionBook";
import { EditorialImage } from "@/components/story/EditorialImage";
import { getDictionary } from "@/lib/dictionary";
import { type EditionArticle, getEdition } from "@/lib/edition";
import { formatToday } from "@/lib/format";
import { alternates, href } from "@/lib/site";
import "@/styles/paper.css";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

/** Cover, index and two closing pages around eight stories: twelve pages, so every spread is full. */
const STORY_PAGES = 8;
const FIRST_STORY_PAGE = 2;

export async function generateMetadata({ params }: PageProps<"/[locale]/edition">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.paper.title, description: t.paper.intro, alternates: alternates(locale, href.edition) };
}

export default async function PaperEditionPage({ params }: PageProps<"/[locale]/edition">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const { live, frontPage } = await getEdition();
  const today = formatToday(locale);
  const month = Number(today.iso.slice(5, 7));

  const cover = frontPage.cover;
  const chosen = [cover, ...frontPage.leads, frontPage.longread, frontPage.opinion, ...live].filter((a) => !a.withheld);
  const stories = [...new Map(chosen.map((a) => [a.slug, a])).values()].slice(0, STORY_PAGES);
  const sectionName = (a: EditionArticle) => sectionBySlug.get(a.section)?.name[locale];
  const ahead = [0, 1, 2].map((o) => ((month - 1 + o) % 12) + 1).flatMap((m) => societyCalendar.filter((c) => c.month === m).slice(0, 3)).slice(0, 7);
  const archive = milestones.filter((_, i) => i % Math.ceil(milestones.length / 7) === 0).slice(0, 7);
  const total = stories.length + FIRST_STORY_PAGE + 2;

  const sheet = (index: number, name: string, body: ReactNode, className = "") => (
    <section key={index} className={`sheet ${className}`} aria-label={`${t.paper.page} ${index + 1}, ${name}`}>
      <div className="sheet__inner">{body}</div>
      {index ? <p className="sheet__folio"><span>{t.brand}</span><span>{index + 1}</span></p> : null}
    </section>
  );

  return (
    <div className="container page-shell paper-page">
      <header className="page-head" data-chrome>
        <h1 className="page-title">{t.paper.title}</h1>
        <p className="page-intro">{t.paper.intro}</p>
      </header>
      <EditionBook total={total} labels={t.paper}>
        {sheet(0, cover.title[locale], (
          <>
            <p className="sheet__brand">{t.brand}</p>
            <p className="sheet__date"><time dateTime={today.iso}>{today.label}</time></p>
            {cover.image ? <EditorialImage image={cover.image} locale={locale} sizes="(min-width: 56rem) 40rem, 100vw" priority caption="none" className="sheet__cover-photo" /> : null}
            <h2 className="sheet__headline">{cover.title[locale]}</h2>
            <p className="sheet__dek">{cover.dek[locale]}</p>
          </>
        ), "sheet--cover")}
        {sheet(1, t.paper.index, (
          <>
            <h2 className="sheet__headline">{t.paper.index}</h2>
            <ol className="sheet__index">
              {stories.map((a, i) => (
                <li key={a.slug}>
                  <a href={href.article(locale, a.slug)} data-goto={i + FIRST_STORY_PAGE}><span>{a.title[locale]}</span><span className="sheet__index-page">{i + FIRST_STORY_PAGE + 1}</span></a>
                  <span className="sheet__small">{sectionName(a)}</span>
                </li>
              ))}
            </ol>
          </>
        ))}
        {stories.map((a, i) => sheet(i + FIRST_STORY_PAGE, a.title[locale], (
          <>
            {a.image && a.slug !== cover.slug ? <EditorialImage image={a.image} locale={locale} ratio="3 / 2" sizes="(min-width: 56rem) 36rem, 100vw" caption="none" className="sheet__photo" /> : null}
            <p className="sheet__small">{sectionName(a)}</p>
            <h2 className={a.template === "opinion" ? "sheet__headline sheet__headline--opinion" : "sheet__headline"}>{a.title[locale]}</h2>
            <p className="sheet__dek">{a.dek[locale]}</p>
            <div className="sheet__columns">
              {a.blocks[locale].filter((b) => b.type === "paragraph").slice(0, 5).map((b) => <p key={b.text}>{b.text}</p>)}
            </div>
            <p className="sheet__more"><Link href={href.article(locale, a.slug)}>{t.paper.readFull}</Link></p>
          </>
        )))}
        {sheet(total - 2, t.calendarTitle, (
          <>
            <h2 className="sheet__headline">{t.calendarTitle}</h2>
            <ul className="sheet__list">
              {ahead.map((c) => <li key={c.id}><span className="sheet__key">{t.months[c.month - 1]}</span><span>{c.name[locale]}<span className="sheet__small">{c.city[locale]}</span></span></li>)}
            </ul>
            <p className="sheet__more"><Link href={href.calendar(locale)}>{t.portal.calendarCta}</Link></p>
          </>
        ))}
        {sheet(total - 1, t.portal.archiveTitle, (
          <>
            <h2 className="sheet__headline">{t.portal.archiveTitle}</h2>
            <ul className="sheet__list">
              {archive.map((m) => <li key={m.id}><span className="sheet__key">{m.year}</span><span>{m.title[locale]}</span></li>)}
            </ul>
            <p className="sheet__more"><Link href={href.heritage(locale)}>{t.portal.archiveCta}</Link></p>
          </>
        ))}
      </EditionBook>
    </div>
  );
}
