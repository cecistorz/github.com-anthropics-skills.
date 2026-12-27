import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { NewsletterAction } from "@/components/newsletter/NewsletterAction";
import { getDictionary } from "@/lib/dictionary";

/** Personal, token-bearing page: never indexed, never cached. */
export const dynamic = "force-dynamic";

export async function generateMetadata({ params }: PageProps<"/[locale]/newsletter/confirm">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: getDictionary(locale).newsletter.confirmTitle, robots: { index: false, follow: false }, referrer: "no-referrer" };
}

export default async function Page({ params, searchParams }: PageProps<"/[locale]/newsletter/confirm">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale).newsletter;
  const raw = (await searchParams).token;
  const token = typeof raw === "string" && /^[A-Za-z0-9._-]{16,200}$/.test(raw) ? raw : null;
  return (
    <div className="page-shell newsletter-page">
      <header className="page-head">
        <h1 className="page-title">{t.confirmTitle}</h1>
        <p className="label label--accent">{t.kicker}</p>
        <p className="page-intro">{token ? t.confirmText : t.missingToken}</p>
      </header>
      {token ? (
        <NewsletterAction action="confirm" token={token} labels={{ cta: t.confirmCta, done: t.confirmed, invalid: t.confirmInvalid, error: t.error, sending: t.sending }} />
      ) : null}
    </div>
  );
}
