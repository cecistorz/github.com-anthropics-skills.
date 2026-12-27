import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { getDictionary } from "@/lib/dictionary";
import { getEdition } from "@/lib/edition";
import { alternates, href } from "@/lib/site";

export const revalidate = 300; // must be a literal; mirrors REVALIDATE_SECONDS

export async function generateMetadata({ params }: PageProps<"/[locale]/credits">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  const t = getDictionary(locale);
  return { title: t.portal.credits, description: t.portal.creditsIntro, alternates: alternates(locale, href.credits) };
}

/** Photo credits: every published image with its author, licence and verifiable source. */
export default async function CreditsPage({ params }: PageProps<"/[locale]/credits">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const t = getDictionary(locale);
  const { live } = await getEdition();
  const withImages = live.filter((a) => a.image);
  return (
    <div className="container page-portal">
      <header className="portal-head">
        <h1 className="portal-head__title">{t.portal.credits}</h1>
        <p className="portal-head__dek">{t.portal.creditsIntro}</p>
      </header>
      <ol className="credits">
        {withImages.map((a) => {
          const img = a.image!;
          return (
            <li key={a.slug} className="credits__item">
              <div className="credits__thumb">
                <Image src={img.src} alt={img.alt[locale]} width={240} height={Math.round((240 * img.height) / img.width)} sizes="120px" />
              </div>
              <dl className="credits__data">
                <dt>{t.portal.creditsStory}</dt>
                <dd><Link href={href.article(locale, a.slug)}>{a.title[locale]}</Link></dd>
                <dt className="visually-hidden">{locale === "pt" ? "Legenda" : "Caption"}</dt>
                <dd className="credits__caption">{img.caption[locale]}</dd>
                <dt>{t.portal.creditsAuthor}</dt>
                <dd>{img.credit}</dd>
                <dt>{t.portal.creditsLicense}</dt>
                <dd>{img.licenseUrl ? <a href={img.licenseUrl} rel="noopener noreferrer license" target="_blank">{img.license[locale]}</a> : img.license[locale]}</dd>
              </dl>
              <a className="text-link credits__source" href={img.sourceUrl} rel="noopener noreferrer" target="_blank">{t.portal.creditsSource}</a>
            </li>
          );
        })}
      </ol>
    </div>
  );
}
