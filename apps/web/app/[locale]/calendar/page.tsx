import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale, societyCalendar } from "@hlj/content";
import { getDictionary } from "@/lib/dictionary";
import { pad2 } from "@/lib/format";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/calendar">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.calendar.title, description: t.calendar.intro, alternates: alternates(locale, href.calendar) };
}

export default async function CalendarPage({ params }: PageProps<"/[locale]/calendar">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const months = Array.from({ length: 12 }, (_, i) => i + 1).map((m) => ({ m, entries: societyCalendar.filter((c) => c.month === m) }));
  return (
    <div className="page-shell calendar-page">
      <header className="page-head">
        <p className="label label--accent">{t.calendar.kicker}</p>
        <h1 className="page-title page-title--display">{t.calendar.title}</h1>
        <p className="page-intro">{t.calendar.intro}</p>
      </header>
      <ol className="calendar">
        {months.map(({ m, entries }) => (
          <li key={m} className={`calendar__month ${entries.length ? "" : "calendar__month--quiet"}`}>
            <h2 className="calendar__name"><span className="calendar__num" aria-hidden="true">{pad2(m)}</span>{t.months[m - 1]}</h2>
            <ul className="calendar__entries">
              {entries.map((c) => (
                <li key={c.id}>
                  <p className="calendar__event">{c.name[locale]}</p>
                  <p className="calendar__meta">{c.city[locale]} · {c.domain[locale]}</p>
                </li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
      <p className="method-note">{t.calendar.note}</p>
    </div>
  );
}
