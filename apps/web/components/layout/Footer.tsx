import Link from "next/link";
import { sections, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import { href } from "@/lib/site";
import { Logo } from "./Header";

export function Footer({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <footer className="site-footer" data-atmosphere="obsidian" data-chrome>
      <div className="site-footer__inner">
        <div className="site-footer__brand">
          <Logo locale={locale} size="small" />
          <p className="site-footer__about">{t.footer.about}</p>
          <p className="site-footer__est">{t.established}</p>
        </div>
        <nav aria-label={t.footer.sections} className="site-footer__col site-footer__col--sections">
          <h2 className="site-footer__heading">{t.footer.sections}</h2>
          <ul>
            {sections.map((s) => <li key={s.slug}><Link href={href.section(locale, s.slug)}>{s.name[locale]}</Link></li>)}
          </ul>
        </nav>
        <nav aria-label={t.portal.house} className="site-footer__col">
          <h2 className="site-footer__heading">{t.portal.house}</h2>
          <ul>
            <li><Link href={href.latest(locale)}>{t.portal.latest}</Link></li>
            <li><Link href={href.edition(locale)}>{t.paper.title}</Link></li>
            <li><Link href={href.newsletter(locale)}>{t.newsletter.nav}</Link></li>
            <li><Link href={href.heritage(locale)}>{t.nav.heritage}</Link></li>
            <li><Link href={href.calendar(locale)}>{t.nav.calendar}</Link></li>
            <li><Link href={href.innerCircle(locale)}>{t.nav.innerCircle}</Link></li>
            <li><Link href={href.library(locale)}>{t.nav.library}</Link></li>
            <li><a href={href.feed(locale)}>{t.footer.rss}</a></li>
          </ul>
        </nav>
        <nav aria-label={t.portal.legal} className="site-footer__col">
          <h2 className="site-footer__heading">{t.portal.legal}</h2>
          <ul>
            <li><Link href={href.about(locale)}>{t.nav.about}</Link></li>
            <li><Link href={href.privacy(locale)}>{t.footer.privacyLink}</Link></li>
            <li><Link href={href.terms(locale)}>{t.footer.termsLink}</Link></li>
            <li><Link href={`${href.about(locale)}#corrections`}>{locale === "pt" ? "Política de correções" : "Corrections policy"}</Link></li>
            <li><Link href={`${href.about(locale)}#sources`}>{locale === "pt" ? "Política de fontes" : "Sources policy"}</Link></li>
            <li><Link href={`${href.about(locale)}#ai`}>{locale === "pt" ? "Uso de inteligência artificial" : "Use of artificial intelligence"}</Link></li>
            <li><Link href={href.credits(locale)}>{t.portal.credits}</Link></li>
          </ul>
          <p className="site-footer__privacy">{t.footer.privacy}</p>
        </nav>
      </div>
      <div className="site-footer__base">
        <p>© MMXXVI High Luxury Journal. {t.footer.rights}</p>
      </div>
    </footer>
  );
}
