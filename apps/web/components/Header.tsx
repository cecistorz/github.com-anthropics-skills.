import Link from "next/link";
import { sections, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import { formatDate, roman } from "@/lib/format";
import { EDITION, href } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";
import { ThemeToggle } from "./ThemeToggle";

export function Header({ locale, t, variant = "full" }: { locale: Locale; t: Dictionary; variant?: "full" | "compact" }) {
  const nav = sections.filter((s) => s.inNavigation);
  return (
    <header className={`masthead masthead--${variant}`} data-chrome>
      <div className="topbar">
        <p className="topbar__edition">
          <time dateTime={EDITION.date}>{formatDate(EDITION.date, locale, "full")}</time>
          <span className="sep" aria-hidden="true">·</span>
          <span>{t.edition} Nº {roman(EDITION.number)}</span>
        </p>
        <div className="topbar__tools">
          <Link href={href.search(locale)} className="topbar__link topbar__link--search">{t.nav.search}</Link>
          <Link href={href.innerCircle(locale)} className="topbar__link">{t.nav.innerCircle}</Link>
          <LocaleSwitch locale={locale} label={t.language.switchTo} short={t.language.short} />
          <ThemeToggle toDark={t.theme.toDark} toLight={t.theme.toLight} />
        </div>
      </div>

      <div className="masthead__brand">
        {variant === "full" ? <p className="masthead__tagline">{t.tagline}</p> : null}
        <Link href={href.home(locale)} className="masthead__title">
          <span className="masthead__word masthead__word--high">High</span>
          <span className="masthead__lozenge" aria-hidden="true">◆</span>
          <span className="masthead__word">Luxury</span>
          <span className="masthead__word masthead__word--journal">Journal</span>
        </Link>
      </div>

      <nav className="primary-nav" aria-label={t.nav.label}>
        <ul>
          {nav.map((s) => (
            <li key={s.slug}><Link href={href.section(locale, s.slug)}>{s.name[locale]}</Link></li>
          ))}
          <li className="primary-nav__archive"><Link href={href.heritage(locale)}>{t.nav.heritage}</Link></li>
          <li><Link href={href.calendar(locale)}>{t.nav.calendar}</Link></li>
        </ul>
      </nav>
    </header>
  );
}
