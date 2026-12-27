import "@/styles/tokens.css";
import "@/styles/base.css";
import "@/styles/layout.css";
import "@/styles/masthead.css";
import "@/styles/story.css";
import "@/styles/front.css";
import "@/styles/lists.css";
import "@/styles/article.css";
import "@/styles/archive.css";
import "@/styles/calendar.css";
import "@/styles/pages.css";
import "@/styles/footer.css";
import "@/styles/motion.css";
import "@/styles/print.css";

import type { Metadata, Viewport } from "next";
import { notFound } from "next/navigation";
import { LOCALES, isLocale } from "@hlj/content";
import { Footer } from "@/components/layout/Footer";
import { Header } from "@/components/layout/Header";
import { THEME_SCRIPT } from "@/components/layout/theme-script";
import { getDictionary } from "@/lib/dictionary";
import { display, serif, ui } from "@/lib/fonts";
import { SITE_URL, alternates, href, htmlLang } from "@/lib/site";

// No `dynamicParams = false` here: it would also bind child routes and 404 stories published
// after the build. Unknown locales are rejected below with notFound().
export function generateStaticParams() {
  return LOCALES.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: LayoutProps<"/[locale]">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return {
    metadataBase: new URL(SITE_URL),
    title: { default: `${t.brand} — ${t.tagline}`, template: `%s — ${t.brand}` },
    description: t.footer.about,
    applicationName: t.brand,
    alternates: { ...alternates(locale, href.home), types: { "application/rss+xml": `${SITE_URL}${href.feed(locale)}` } },
    openGraph: { siteName: t.brand, locale: locale === "pt" ? "pt_BR" : "en_GB", type: "website" },
    twitter: { card: "summary_large_image" },
    formatDetection: { telephone: false, email: false, address: false },
  };
}

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eeefec" },
    { media: "(prefers-color-scheme: dark)", color: "#17191c" },
  ],
  colorScheme: "light dark",
};

export default async function LocaleLayout({ children, params }: LayoutProps<"/[locale]">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  return (
    <html lang={htmlLang[locale]} data-theme="light" className={`${display.variable} ${serif.variable} ${ui.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: THEME_SCRIPT }} />
      </head>
      <body>
        <a href="#main" className="skip-link">{t.skip}</a>
        <Header locale={locale} t={t} />
        <main id="main" tabIndex={-1}>{children}</main>
        <Footer locale={locale} t={t} />
      </body>
    </html>
  );
}
