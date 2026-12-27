import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { LegalArticle } from "@/components/LegalArticle";
import { terms } from "@/lib/legal";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/terms">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: terms[locale].title, description: terms[locale].intro, alternates: alternates(locale, href.terms) };
}

export default async function TermsPage({ params }: PageProps<"/[locale]/terms">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  return <LegalArticle locale={locale} page={terms[locale]} />;
}
