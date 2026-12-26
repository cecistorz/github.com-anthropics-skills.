import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CalendarKind, calendarKinds, isLocale, societyCalendar } from "@hlj/content";
import { JsonLd } from "@/components/JsonLd";
import { getDictionary } from "@/lib/dictionary";
import { formatDateRange, pad2 } from "@/lib/format";
import { isExportable } from "@/lib/ics";
import { EDITION, SITE_URL, alternates, href } from "@/lib/site";

/** The category filter comes from the query string, so the page renders per request. */
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/calendar">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.calendar.title, description: t.calendar.intro, alternates: alternates(locale, href.calendar) };
}

/** Categories in reading order; only those with at least one event are offered as filters. */
const ORDER = CalendarKind.options;

export default async function CalendarPage({ params, searchParams }: PageProps<"/[locale]/calendar">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const q = await searchParams;
  const raw = typeof q.tipo === "string" ? q.tipo : "";
  const kind = (ORDER as readonly string[]).includes(raw) ? (raw as CalendarKind) : null;

  const shown = societyCalendar.filter((c) => !kind || c.kind === kind);
  const kinds = ORDER.filter((k) => societyCalendar.some((c) => c.kind === k));
  const thisMonth = Number(EDITION.date.slice(5, 7));
  // Start the year at the current month, so the next events come first.
  const months = Array.from({ length: 12 }, (_, i) => ((thisMonth - 1 + i) % 12) + 1).map((m) => ({ m, entries: shown.filter((c) => c.month === m).sort((a, b) => (a.next?.start ?? "9999").localeCompare(b.next?.start ?? "9999")) }))
    // With a category chosen, only the months that have something are listed.
    .filter(({ entries }) => !kind || entries.length > 0);
  const base = href.calendar(locale);

  return (
    <div className="page-shell calendar-page">
      <header className="page-head">
        <h1 className="page-title page-title--display">{t.calendar.title}</h1>
        <p className="label label--accent">{t.calendar.kicker}</p>
        <p className="page-intro">{t.calendar.intro}</p>
      </header>

      {/* Structured data for search engines: only events with announced, day-precise dates. */}
      <JsonLd data={{
        "@context": "https://schema.org",
        "@type": "ItemList",
        name: t.calendar.title,
        url: `${SITE_URL}${base}`,
        itemListElement: societyCalendar.filter(isExportable).map((c, i) => ({
          "@type": "ListItem",
          position: i + 1,
          item: {
            "@type": "Event",
            name: c.name[locale],
            description: c.about[locale],
            startDate: c.next.start,
            endDate: c.next.end ?? c.next.start,
            eventStatus: "https://schema.org/EventScheduled",
            eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
            location: { "@type": "Place", name: c.city[locale], address: { "@type": "PostalAddress", addressLocality: c.city[locale], addressCountry: c.country[locale] } },
            url: c.next.source,
            inLanguage: locale === "pt" ? "pt-BR" : "en",
          },
        })),
      }} />
      <nav className="cal-filters" aria-label={t.calendar.filterLabel}>
        <Link href={base} className="cal-filters__chip" aria-current={kind ? undefined : "page"}>{t.calendar.all}</Link>
        {kinds.map((k) => (
          <Link key={k} href={`${base}?tipo=${k}`} className="cal-filters__chip" aria-current={kind === k ? "page" : undefined}>{calendarKinds[k][locale]}</Link>
        ))}
      </nav>
      <p className="cal-download"><a href={`${base}/temporada.ics`} download className="cal-entry__ics">{t.calendar.downloadAll}</a> <span className="meta">{t.calendar.downloadHint}</span></p>
      <p className="filters__count meta" aria-live="polite">{t.calendar.count(shown.length)} · {t.calendar.datedCount(shown.filter((c) => c.next).length)}</p>

      <ol className="calendar">
        {months.map(({ m, entries }) => (
          <li key={m} className={`calendar__month${entries.length ? "" : " calendar__month--quiet"}${m === thisMonth ? " calendar__month--now" : ""}`}>
            <h2 className="calendar__name">
              <span className="calendar__num" aria-hidden="true">{pad2(m)}</span>{t.months[m - 1]}
              {m === thisMonth ? <span className="calendar__now">{t.calendar.now}</span> : null}
            </h2>
            {entries.length ? (
              <ul className="calendar__entries">
                {entries.map((c) => (
                  <li key={c.id} className="cal-entry">
                    <p className="cal-entry__kind">{c.domain[locale]}</p>
                    <p className="calendar__event">{c.name[locale]}</p>
                    <p className="calendar__meta">{c.city[locale]} · {c.country[locale]}</p>
                    <p className="cal-entry__about">{c.about[locale]}</p>
                    {c.next ? (
                      <p className="cal-entry__date">
                        <time dateTime={c.next.start}>{formatDateRange(c.next.start, c.next.end, locale)}</time>
                        <span className="cal-entry__source"> · {t.calendar.source} <a href={c.next.source} rel="noopener noreferrer" target="_blank">{c.next.sourceName}</a></span>
                      </p>
                    ) : c.note[locale] !== t.calendar.defaultNote ? <p className="cal-entry__note">{c.note[locale]}</p> : null}
                    <p className="cal-entry__actions">
                      {isExportable(c) ? <a href={`${base}/${c.id}.ics`} className="cal-entry__ics" download>{t.calendar.addToCalendar}</a> : null}
                      {c.story ? <Link href={href.article(locale, c.story)} className="cal-entry__story">{t.calendar.readStory} <span aria-hidden="true">→</span></Link> : null}
                    </p>
                  </li>
                ))}
              </ul>
            ) : <p className="calendar__empty">{t.calendar.empty}</p>}
          </li>
        ))}
      </ol>
      <p className="method-note">{t.calendar.note}</p>
    </div>
  );
}
