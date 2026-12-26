import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { ClearDeviceData } from "@/components/ClearDeviceData";
import { LegalArticle } from "@/components/LegalArticle";
import { legalUi, privacy } from "@/lib/legal";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/privacy">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: privacy[locale].title, description: privacy[locale].intro, alternates: alternates(locale, href.privacy) };
}

export default async function PrivacyPage({ params }: PageProps<"/[locale]/privacy">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { stored, clear } = legalUi[locale];
  const table = (
    <table className="legal-table">
      <caption className="visually-hidden">{stored.caption}</caption>
      <thead><tr><th scope="col">{stored.name}</th><th scope="col">{stored.purpose}</th><th scope="col">{stored.kind}</th><th scope="col">{stored.duration}</th></tr></thead>
      <tbody>
        {stored.rows.map((r) => (
          <tr key={r.name}><th scope="row"><code>{r.name}</code></th><td>{r.purpose}</td><td>{r.kind}</td><td>{r.duration}</td></tr>
        ))}
      </tbody>
    </table>
  );
  return <LegalArticle locale={locale} page={privacy[locale]} after={{ device: table }}><ClearDeviceData t={clear} /></LegalArticle>;
}
