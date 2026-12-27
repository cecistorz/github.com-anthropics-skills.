import type { Locale } from "@hlj/content";

const intlLocale: Record<Locale, string> = { pt: "pt-BR", en: "en-GB" };

/** Dates are stored as ISO calendar dates and rendered in UTC to avoid off-by-one drift. */
export function formatDate(iso: string, locale: Locale, style: "long" | "full" = "long"): string {
  const parts = iso.split("-").map(Number);
  const [y, m = 1, d = 1] = parts;
  const date = new Date(Date.UTC(y!, m - 1, d));
  return new Intl.DateTimeFormat(intlLocale[locale], {
    timeZone: "UTC",
    ...(style === "full" ? { weekday: "long" } : {}),
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(date);
}

/** Partial ISO dates (YYYY-MM) render as "month year". */
export function formatPartialDate(iso: string, locale: Locale): string {
  const [y, m, d] = iso.split("-").map(Number);
  if (d) return formatDate(iso, locale);
  if (m) return new Intl.DateTimeFormat(intlLocale[locale], { timeZone: "UTC", month: "long", year: "numeric" }).format(new Date(Date.UTC(y!, m - 1, 1)));
  return String(y);
}

/**
 * A date or range from ISO calendar dates, at day (YYYY-MM-DD) or month (YYYY-MM) precision,
 * e.g. "17 – 20 de junho de 2027" or "September 2027 – January 2028".
 */
export function formatDateRange(start: string, end: string | undefined, locale: Locale): string {
  const monthOnly = start.length === 7;
  const toDate = (iso: string) => { const [y, m = 1, d = 1] = iso.split("-").map(Number); return new Date(Date.UTC(y!, m - 1, d)); };
  const fmt = new Intl.DateTimeFormat(intlLocale[locale], { timeZone: "UTC", ...(monthOnly ? {} : { day: "numeric" }), month: "long", year: "numeric" });
  return end && end !== start ? fmt.formatRange(toDate(start), toDate(end)) : fmt.format(toDate(start));
}

const ROMAN: [number, string][] = [[1000, "M"], [900, "CM"], [500, "D"], [400, "CD"], [100, "C"], [90, "XC"], [50, "L"], [40, "XL"], [10, "X"], [9, "IX"], [5, "V"], [4, "IV"], [1, "I"]];
export function roman(n: number): string {
  let out = "";
  for (const [v, s] of ROMAN) while (n >= v) { out += s; n -= v; }
  return out;
}

export const pad2 = (n: number) => String(n).padStart(2, "0");

/** Today's date as the reader of the edition sees it (the edition's time zone), e.g. for the masthead. */
export function formatToday(locale: Locale, timeZone = "America/Sao_Paulo"): { iso: string; label: string } {
  const now = new Date();
  const iso = new Intl.DateTimeFormat("en-CA", { timeZone, year: "numeric", month: "2-digit", day: "2-digit" }).format(now);
  const label = new Intl.DateTimeFormat(intlLocale[locale], { timeZone, weekday: "long", day: "numeric", month: "long", year: "numeric" }).format(now);
  return { iso, label };
}
