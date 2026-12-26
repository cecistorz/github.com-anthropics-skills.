import { NextResponse, type NextRequest } from "next/server";

const LOCALES = ["pt", "en"] as const;
type Locale = (typeof LOCALES)[number];

/** Pick a locale: explicit cookie choice first, then Accept-Language, then Portuguese. */
function negotiate(request: NextRequest): Locale {
  const cookie = request.cookies.get("hlj-locale")?.value;
  if (cookie === "pt" || cookie === "en") return cookie;
  const header = request.headers.get("accept-language") ?? "";
  const ranked = header
    .split(",")
    .map((part) => {
      const [tag = "", q] = part.trim().split(";q=");
      return { lang: tag.toLowerCase().slice(0, 2), q: q ? Number(q) : 1 };
    })
    .filter((x) => Number.isFinite(x.q))
    .sort((a, b) => b.q - a.q);
  for (const { lang } of ranked) if (lang === "pt" || lang === "en") return lang;
  return "pt";
}

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  if (LOCALES.some((l) => pathname === `/${l}` || pathname.startsWith(`/${l}/`))) return;
  const url = request.nextUrl.clone();
  url.pathname = `/${negotiate(request)}${pathname === "/" ? "" : pathname}`;
  const res = NextResponse.redirect(url, 307);
  res.headers.set("Vary", "Accept-Language, Cookie");
  return res;
}

export const config = {
  // Skip framework assets, editorial images and metadata files served at the root.
  matcher: ["/((?!_next/|images/|favicon\\.ico|icon\\.svg|robots\\.txt|sitemap\\.xml|manifest\\.webmanifest|api/|studio(?:/|$)).*)"],
};
