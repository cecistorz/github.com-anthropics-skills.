import Link from "next/link";
import { sections, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import { href } from "@/lib/site";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="site-footer" data-atmosphere="obsidian" data-chrome>
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <p className="site-footer__title">High <span aria-hidden="true">◆</span> Luxury Journal</p>
          <p className="site-footer__about">{t.footer.about}</p>
          <p className="site-footer__est">{t.established}</p>
        </div>
        <nav aria-label={t.footer.sections} className="site-footer__col site-footer__col--sections">
          <h2 className="label">{t.footer.sections}</h2>
          <ul>
            {sections.map((s) => (
              <li key={s.slug}><Link href={href.section(locale, s.slug)}>{s.kicker[locale]}</Link></li>
            ))}
          </ul>
        </nav>
        <nav aria-label={t.footer.house} className="site-footer__col">
          <h2 className="label">{t.footer.house}</h2>
          <ul>
            <li><Link href={href.heritage(locale)}>{t.nav.heritage}</Link></li>
            <li><Link href={href.calendar(locale)}>{t.nav.calendar}</Link></li>
            <li><Link href={href.innerCircle(locale)}>{t.nav.innerCircle}</Link></li>
            <li><Link href={href.library(locale)}>{t.nav.library}</Link></li>
            <li><Link href={href.about(locale)}>{t.nav.about}</Link></li>
            <li><Link href={href.privacy(locale)}>{t.footer.privacyLink}</Link></li>
            <li><Link href={href.terms(locale)}>{t.footer.termsLink}</Link></li>
            <li><a href={href.feed(locale)}>{t.footer.rss}</a></li>
          </ul>
        </nav>
      </div>
      <div className="site-footer__base">
        <p>{t.footer.privacy}</p>
        <p>© MMXXVI High Luxury Journal. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
