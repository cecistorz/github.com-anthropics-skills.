import Link from "next/link";
import { sectionBySlug, sections, type Locale } from "@hlj/content";
import type { Dictionary } from "@/lib/dictionary";
import { formatToday } from "@/lib/format";
import { GROUPS, NAV_SECTIONS } from "@/lib/portal";
import { href } from "@/lib/site";
import { LocaleSwitch } from "./LocaleSwitch";
import { MenuDrawer } from "./MenuDrawer";
import { ThemeToggle } from "./ThemeToggle";

/** Every section, in the order of the front page's families (markets first), then the rest. */
const MENU_ORDER = [...new Set([...GROUPS.flatMap((g) => g.sections), ...sections.map((s) => s.slug)])]
  .map((slug) => sectionBySlug.get(slug))
  .filter((s) => s !== undefined);

/** The house mark: the HL monogram in a small round dial, and the name set in the house Didone. */
export function Logo({ locale, size = "small" }: { locale: Locale; size?: "small" | "masthead" }) {
  return (
    <Link href={href.home(locale)} className={`logo logo--${size}`}>
      <span className="logo__mark" aria-hidden="true"><span>HL</span></span>
      <span className="logo__name">High Luxury Journal</span>
    </Link>
  );
}

function SearchForm({ id, label, placeholder, action, className }: { id: string; label: string; placeholder: string; action: string; className: string }) {
  return (
    <form role="search" action={action} method="get" className={className}>
      <label className="visually-hidden" htmlFor={id}>{label}</label>
      <svg viewBox="0 0 24 24" width="15" height="15" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.6"><circle cx="11" cy="11" r="6.5" /><path d="m16 16 4.5 4.5" /></svg>
      <input id={id} type="search" name="q" placeholder={placeholder} maxLength={120} />
    </form>
  );
}

/**
 * The railway minute track of a dial, run the width of the page under the nameplate, with the edition’s
 * day in a date window at three o’clock. Decorative: the full date is read from the utility line.
 */
function MinuteTrack({ day }: { day: string }) {
  return (
    <div className="minute-track" aria-hidden="true">
      <span className="minute-track__rail" />
      <span className="minute-track__window"><span>{day}</span></span>
    </div>
  );
}

/**
 * The masthead of an international daily: a utility line (sections menu, date, edition, search,
 * language), the name at full presence, a double rule, then the principal sections — wrapped onto
 * a second centred line when needed, never cut off.
 */
export function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  const today = formatToday(locale);
  return (
    <header className="masthead" data-chrome>
      <div className="masthead__utility">
        <div className="masthead__utility-start">
          <MenuDrawer label={t.portal.sectionsMenu} closeLabel={t.portal.closeMenu}>
            <SearchForm id="menu-q" label={t.portal.searchLabel} placeholder={t.portal.searchPlaceholder} action={href.search(locale)} className="search-field menu__search" />
            <nav aria-label={t.portal.allSections} className="menu__nav">
              <p className="menu__heading">{t.portal.allSections}</p>
              <ul className="menu__sections">
                {MENU_ORDER.map((s) => <li key={s.slug}><Link href={href.section(locale, s.slug)}>{s.name[locale]}</Link></li>)}
              </ul>
              <p className="menu__heading">{t.portal.house}</p>
              <ul className="menu__house">
                <li><Link href={href.latest(locale)}>{t.portal.latest}</Link></li>
                <li><Link href={href.edition(locale)}>{t.paper.title}</Link></li>
                <li><Link href={href.heritage(locale)}>{t.nav.heritage}</Link></li>
                <li><Link href={href.calendar(locale)}>{t.nav.calendar}</Link></li>
                <li><Link href={href.newsletter(locale)}>{t.newsletter.nav}</Link></li>
                <li><Link href={href.library(locale)}>{t.nav.library}</Link></li>
                <li><Link href={href.innerCircle(locale)}>{t.nav.innerCircle}</Link></li>
                <li><Link href={href.about(locale)}>{t.nav.about}</Link></li>
                <li><Link href={href.credits(locale)}>{t.portal.credits}</Link></li>
              </ul>
            </nav>
          </MenuDrawer>
          <p className="masthead__date"><time dateTime={today.iso}>{today.label}</time></p>
        </div>
        <div className="masthead__utility-end">
          <SearchForm id="header-q" label={t.portal.searchLabel} placeholder={t.portal.searchPlaceholder} action={href.search(locale)} className="search-field masthead__search" />
          <Link href={href.edition(locale)} className="masthead__link">{t.paper.nav}</Link>
          <Link href={href.newsletter(locale)} className="masthead__link">{t.newsletter.nav}</Link>
          <LocaleSwitch locale={locale} label={t.language.switchTo} short={t.language.short} />
          <ThemeToggle toDark={t.theme.toDark} toLight={t.theme.toLight} />
        </div>
      </div>

      <div className="masthead__brand">
        <Logo locale={locale} size="masthead" />
        <MinuteTrack day={today.iso.slice(8, 10)} />
        <p className="masthead__strap">
          <span>{t.portal.internationalEdition}</span>
          <span aria-hidden="true" className="masthead__dot">—</span>
          <span>{t.tagline}</span>
        </p>
      </div>

      <nav className="masthead__nav" aria-label={t.nav.label}>
        <ul>
          <li><Link href={href.latest(locale)}>{t.portal.latest}</Link></li>
          {NAV_SECTIONS.map((slug) => {
            const s = sectionBySlug.get(slug);
            return s ? <li key={slug}><Link href={href.section(locale, slug)}>{s.name[locale]}</Link></li> : null;
          })}
          <li><Link href={href.heritage(locale)}>{t.nav.heritage}</Link></li>
        </ul>
      </nav>
    </header>
  );
}
