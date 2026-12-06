import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { isLocale } from "@hlj/content";
import { pad2 } from "@/lib/format";
import { innerCircle } from "@/lib/pages";
import { alternates, href } from "@/lib/site";

export async function generateMetadata({ params }: PageProps<"/[locale]/inner-circle">): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};
  return { title: innerCircle[locale].title, description: innerCircle[locale].intro, alternates: alternates(locale, href.innerCircle) };
}

export default async function InnerCirclePage({ params }: PageProps<"/[locale]/inner-circle">) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const c = innerCircle[locale];
  return (
    <div className="inner-circle-page" data-atmosphere="obsidian">
      <div className="page-shell">
        <header className="page-head page-head--center">
          <p className="label label--accent">{c.kicker}</p>
          <h1 className="page-title page-title--display">{c.title}</h1>
          <p className="page-intro">{c.intro}</p>
          <p className="status-note" role="note">{c.status}</p>
        </header>
        <ol className="pillars">
          {c.pillars.map((p, i) => (
            <li key={p.title}>
              <span className="pillars__num" aria-hidden="true">{pad2(i + 1)}</span>
              <h2 className="pillars__title">{p.title}</h2>
              <p>{p.text}</p>
            </li>
          ))}
        </ol>
        <section className="principles" aria-labelledby="principles-title">
          <h2 id="principles-title" className="label label--accent">{c.principlesTitle}</h2>
          <ul>{c.principles.map((p) => <li key={p}>{p}</li>)}</ul>
        </section>
      </div>
    </div>
  );
}
