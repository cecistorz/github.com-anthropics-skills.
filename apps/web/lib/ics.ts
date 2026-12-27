import type { CalendarEntry, Locale } from "@hlj/content";

/**
 * iCalendar (RFC 5545) files for the society calendar. Only entries with announced, day-precise
 * dates are exported; they are written as all-day events (the organiser's times are not published).
 */
export const isExportable = (c: CalendarEntry): c is CalendarEntry & { next: NonNullable<CalendarEntry["next"]> } =>
  Boolean(c.next && c.next.start.length === 10 && (!c.next.end || c.next.end.length === 10));

/** Escape text values: backslash, semicolon, comma and line breaks. */
const text = (s: string) => s.replace(/\\/g, "\\\\").replace(/;/g, "\\;").replace(/,/g, "\\,").replace(/\r?\n/g, "\\n");

/** Fold lines longer than 75 octets, as the standard requires (continuation lines start with a space). */
function fold(line: string): string {
  const bytes = new TextEncoder();
  if (bytes.encode(line).length <= 75) return line;
  const out: string[] = [];
  let current = "";
  for (const ch of line) {
    if (bytes.encode(current + ch).length > (out.length ? 74 : 75)) {
      out.push(current);
      current = ch;
    } else current += ch;
  }
  out.push(current);
  return out.join("\r\n ");
}

const day = (iso: string) => iso.replace(/-/g, "");
/** DTEND is exclusive for all-day events: the day after the last day. */
function dayAfter(iso: string): string {
  const [y, m, d] = iso.split("-").map(Number);
  const next = new Date(Date.UTC(y!, m! - 1, d! + 1));
  return next.toISOString().slice(0, 10).replace(/-/g, "");
}

function vevent(c: CalendarEntry & { next: NonNullable<CalendarEntry["next"]> }, locale: Locale, stamp: string, sourceLabel: string): string[] {
  const { start, end, source, sourceName } = c.next;
  return [
    "BEGIN:VEVENT",
    `UID:${c.id}-${start.slice(0, 4)}@highluxuryjournal`,
    `DTSTAMP:${stamp}`,
    `DTSTART;VALUE=DATE:${day(start)}`,
    `DTEND;VALUE=DATE:${dayAfter(end ?? start)}`,
    `SUMMARY:${text(c.name[locale])}`,
    `LOCATION:${text(`${c.city[locale]}, ${c.country[locale]}`)}`,
    `DESCRIPTION:${text(`${c.about[locale]}\n${sourceLabel} ${sourceName} — ${source}`)}`,
    `URL:${source}`,
    "TRANSP:TRANSPARENT",
    "END:VEVENT",
  ];
}

export function buildIcs(entries: CalendarEntry[], locale: Locale, calendarName: string, sourceLabel: string): string {
  // DTSTAMP: when the dates were last checked (deterministic, so the file is cacheable).
  const exportable = entries.filter(isExportable);
  const lines = [
    "BEGIN:VCALENDAR",
    "VERSION:2.0",
    "PRODID:-//High Luxury Journal//Society Calendar//" + locale.toUpperCase(),
    "CALSCALE:GREGORIAN",
    "METHOD:PUBLISH",
    `X-WR-CALNAME:${text(calendarName)}`,
    ...exportable.flatMap((c) => vevent(c, locale, `${day(c.next.checked)}T000000Z`, sourceLabel)),
    "END:VCALENDAR",
  ];
  return lines.map(fold).join("\r\n") + "\r\n";
}
