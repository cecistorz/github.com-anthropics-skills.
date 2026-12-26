import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { NewsletterForm } from "@/components/newsletter/NewsletterForm";
import { getDictionary } from "@/lib/dictionary";
import { newsletterEnabled } from "@/lib/newsletter";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/newsletter">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale).newsletter;
  return { title: `${t.kicker} — ${t.title}`, description: t.intro, alternates: alternates(locale, href.newsletter) };
}

export default async function NewsletterPage({ params }: PageProps<"/[locale]/newsletter">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale).newsletter;
  return (
    <div className="page-shell newsletter-page">
      <header className="page-head">
        <h1 className="page-title page-title--display">{t.title}</h1>
        <p className="label label--accent">{t.kicker}</p>
        <p className="page-intro">{t.intro}</p>
      </header>
      <div className="newsletter-page__grid">
        <section aria-label={t.submit} className="newsletter-page__form">
          <NewsletterForm locale={locale} enabled={newsletterEnabled()} labels={t} />
        </section>
        <aside className="newsletter-page__notes">
          <h2 className="label">{t.how}</h2>
          <p>{t.howText}</p>
          <h2 className="label">{t.privacy}</h2>
          <p>{t.privacyText}</p>
        </aside>
      </div>
    </div>
  );
}
