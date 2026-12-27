import { LOCALES, isLocale, societyCalendar } from "@hlj/content";
import { getDictionary } from "@/lib/dictionary";
import { buildIcs, isExportable } from "@/lib/ics";

/**
 * "Add to calendar" files: /{locale}/calendar/{event-id}.ics for one event, and
 * /{locale}/calendar/temporada.ics with every event whose dates have been announced.
 */
export const dynamicParams = false;
const ALL = "temporada";

export function generateStaticParams() {
  const ids = [ALL, ...societyCalendar.filter(isExportable).map((c) => c.id)];
  return LOCALES.flatMap((locale) => ids.map((id) => ({ locale, file: `${id}.ics` })));
}

export async function GET(_request: Request, ctx: RouteContext<"/[locale]/calendar/[file]">) {
  const { locale, file } = await ctx.params;
  if (!isLocale(locale) || !file.endsWith(".ics")) return new Response("Not found", { status: 404 });
  const id = file.slice(0, -4);
  const entries = id === ALL ? societyCalendar.filter(isExportable) : societyCalendar.filter((c) => c.id === id && isExportable(c));
  if (!entries.length) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  const name = id === ALL ? `${t.calendar.title} — High Luxury Journal` : entries[0]!.name[locale];
  return new Response(buildIcs(entries, locale, name, t.calendar.source), {
    headers: {
      "Content-Type": "text/calendar; charset=utf-8",
      "Content-Disposition": `attachment; filename="${id}.ics"`,
      "Cache-Control": "public, max-age=3600",
    },
  });
}
