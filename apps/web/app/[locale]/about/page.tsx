import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { roman } from "@/lib/format";
import { standards } from "@/lib/pages";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/about">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: standards[locale].title, description: standards[locale].intro, alternates: alternates(locale, href.about) };
}

export default async function AboutPage({ params }: PageProps<"/[locale]/about">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const s = standards[locale];
  return (
    <div className="page-shell standards-page">
      <header className="page-head">
        <p className="label label--accent">{s.kicker}</p>
        <h1 className="page-title page-title--display">{s.title}</h1>
        <p className="page-intro">{s.intro}</p>
      </header>
      <ol className="standards">
        {s.items.map((item, i) => (
          <li key={item.id} id={item.id}>
            <span className="standards__num" aria-hidden="true">{roman(i + 1)}</span>
            <h2 className="standards__title">{item.title}</h2>
            <p>{item.text}</p>
          </li>
        ))}
      </ol>
    </div>
  );
}
