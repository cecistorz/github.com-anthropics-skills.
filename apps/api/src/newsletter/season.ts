import { societyCalendar } from "@hlj/content";

type Locale = "pt" | "en";
export type SeasonItem = { date: string; name: string; place: string };

const intl = (l: Locale) => (l === "pt" ? "pt-BR" : "en-GB");
const utc = (iso: string) => { const [y, m, d] = iso.split("-").map(Number); return new Date(Date.UTC(y!, m! - 1, d!)); };

/** "17 – 20 de junho de 2027", or a single day. */
export function seasonDateLabel(start: string, end: string | undefined, locale: Locale): string {
  const fmt = new Intl.DateTimeFormat(intl(locale), { timeZone: "UTC", day: "numeric", month: "long", year: "numeric" });
  return end && end !== start ? fmt.formatRange(utc(start), utc(end)) : fmt.format(utc(start));
}

/**
 * The next society-calendar events with announced, day-precise dates on or after the edition date
 * (events already under way are included until they end), for the "season ahead" block of the
 * morning e-mail. Only organiser-announced dates are used, never estimates.
 */
export function upcomingSeason(editionDate: string, locale: Locale, limit = 3): SeasonItem[] {
  return societyCalendar
    .filter((c) => c.next && c.next.start.length === 10 && (c.next.end ?? c.next.start) >= editionDate)
    .sort((a, b) => a.next!.start.localeCompare(b.next!.start))
    .slice(0, limit)
    .map((c) => ({
      date: seasonDateLabel(c.next!.start, c.next!.end, locale),
      name: c.name[locale],
      place: `${c.city[locale]}, ${c.country[locale]}`,
    }));
}
