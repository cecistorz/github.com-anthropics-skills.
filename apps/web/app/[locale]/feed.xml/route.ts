import { LOCALES, isLocale, sectionBySlug } from "@hlj/content";
import { getEdition } from "@/lib/edition";
import { getDictionary } from "@/lib/dictionary";
import { SITE_URL, href } from "@/lib/site";

export const dynamic = "force-static";
export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

const esc = (s: string) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

export async function GET(_req: Request, { params }: RouteContext<"/[locale]/feed.xml">) {
  const { locale } = await params;
  if (!isLocale(locale)) return new Response("Not found", { status: 404 });
  const t = getDictionary(locale);
  const items = (await getEdition()).live
    .map((a) => {
      const url = `${SITE_URL}${href.article(locale, a.slug)}`;
      return `<item><title>${esc(a.title[locale])}</title><link>${url}</link><guid isPermaLink="true">${url}</guid><description>${esc(a.dek[locale])}</description><category>${esc(sectionBySlug.get(a.section)?.kicker[locale] ?? "")}</category><pubDate>${new Date(`${a.publishedAt}T00:00:00Z`).toUTCString()}</pubDate></item>`;
    })
    .join("");
  const xml = `<?xml version="1.0" encoding="UTF-8"?><rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom"><channel><title>${esc(t.brand)}</title><link>${SITE_URL}${href.home(locale)}</link><atom:link href="${SITE_URL}${href.feed(locale)}" rel="self" type="application/rss+xml"/><description>${esc(t.tagline)}</description><language>${locale === "pt" ? "pt-BR" : "en"}</language>${items}</channel></rss>`;
  return new Response(xml, { headers: { "Content-Type": "application/rss+xml; charset=utf-8" } });
}
