"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { createContext, useCallback, useContext, useEffect, useMemo, useState, type FormEvent, type ReactNode } from "react";
import { StudioError, api, can, type Me } from "@/lib/studio/api";
import { studioDict, type StudioDict, type StudioLang } from "@/lib/studio/i18n";

type StudioState = {
  me: Me;
  t: StudioDict;
  lang: StudioLang;
  refreshMe: () => Promise<void>;
  /** Maps an API error to a sentence for the person, and signs out on an expired session. */
  explain: (err: unknown) => string;
};

const Ctx = createContext<StudioState | null>(null);
export function useStudio(): StudioState {
  const v = useContext(Ctx);
  if (!v) throw new Error("useStudio outside StudioShell");
  return v;
}

const LANG_KEY = "hlj-studio-lang";

type Phase = { kind: "loading" } | { kind: "unavailable" } | { kind: "signed-out" } | { kind: "ready"; me: Me };

export function StudioShell({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<StudioLang>("pt");
  const [phase, setPhase] = useState<Phase>({ kind: "loading" });
  const t = studioDict[lang];

  useEffect(() => {
    const saved = window.localStorage.getItem(LANG_KEY);
    if (saved === "pt" || saved === "en") setLang(saved);
    else if (!navigator.language.toLowerCase().startsWith("pt")) setLang("en");
  }, []);
  useEffect(() => {
    document.documentElement.lang = lang === "pt" ? "pt-BR" : "en";
  }, [lang]);

  const changeLang = (l: StudioLang) => {
    setLang(l);
    window.localStorage.setItem(LANG_KEY, l);
  };

  const refreshMe = useCallback(async () => {
    try {
      const { user } = await api<{ user: Me | null }>("/auth/session");
      setPhase(user ? { kind: "ready", me: user } : { kind: "signed-out" });
    } catch {
      setPhase({ kind: "unavailable" });
    }
  }, []);
  useEffect(() => {
    void refreshMe();
  }, [refreshMe]);

  const explain = useCallback(
    (err: unknown) => {
      if (!(err instanceof StudioError)) return t.common.error;
      if (err.code === "wrong_password") return t.common.wrongPassword;
      if (err.code === "invalid_mfa_code") return t.login.invalidMfa;
      if (err.status === 401) {
        setPhase({ kind: "signed-out" });
        return t.common.sessionExpired;
      }
      if (err.code === "version_conflict") return t.common.conflict;
      if (err.code === "mfa_enrolment_required") return t.common.mfaNeeded;
      if (err.code === "forbidden") return t.common.forbidden;
      if (err.code === "incomplete" && Array.isArray(err.body.fields)) return `${t.editor.incomplete} ${(err.body.fields as string[]).join(", ")}`;
      if (typeof err.body.message === "string") return err.body.message;
      if (err.code === "invalid_request" && Array.isArray(err.body.issues)) {
        return (err.body.issues as { path: string; message: string }[]).map((i) => `${i.path}: ${i.message}`).join(" · ");
      }
      return `${t.common.error} (${err.code})`;
    },
    [t],
  );

  const langSwitch = (
    <div className="studio-lang" role="group" aria-label={t.common.language}>
      {(["pt", "en"] as const).map((l) => (
        <button key={l} type="button" aria-pressed={lang === l} onClick={() => changeLang(l)}>{l.toUpperCase()}</button>
      ))}
    </div>
  );

  if (phase.kind === "loading") {
    return <div className="studio-center" aria-busy="true"><p className="studio-muted">{t.common.loading}</p></div>;
  }
  if (phase.kind === "unavailable") {
    return (
      <div className="studio-center">
        <div className="studio-card studio-card--narrow">
          <Brand t={t} />
          <h1 className="studio-h1">{t.unavailable.heading}</h1>
          <p className="studio-muted">{t.unavailable.text}</p>
          <div className="studio-row">
            <button type="button" className="studio-btn" onClick={() => { setPhase({ kind: "loading" }); void refreshMe(); }}>{t.common.retry}</button>
            {langSwitch}
          </div>
        </div>
      </div>
    );
  }
  if (phase.kind === "signed-out") {
    return <Login t={t} langSwitch={langSwitch} onSignedIn={(me) => setPhase({ kind: "ready", me })} />;
  }
  return (
    <Ctx.Provider value={{ me: phase.me, t, lang, refreshMe, explain }}>
      <Frame me={phase.me} t={t} langSwitch={langSwitch} onSignedOut={() => setPhase({ kind: "signed-out" })}>{children}</Frame>
    </Ctx.Provider>
  );
}

function Brand({ t }: { t: StudioDict }) {
  return (
    <p className="studio-brand">
      <span className="studio-brand__mark">High Luxury Journal</span>
      <span className="studio-brand__sub">{t.title} · {t.subtitle}</span>
    </p>
  );
}

function Login({ t, langSwitch, onSignedIn }: { t: StudioDict; langSwitch: ReactNode; onSignedIn: (me: Me) => void }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [totp, setTotp] = useState("");
  const [needsTotp, setNeedsTotp] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  async function submit(e: FormEvent) {
    e.preventDefault();
    setBusy(true);
    setError(null);
    try {
      const { user } = await api<{ user: Me }>("/auth/login", { method: "POST", body: { email, password, ...(needsTotp && totp ? { totp } : {}) } });
      onSignedIn(user);
    } catch (err) {
      const code = err instanceof StudioError ? err.code : "";
      if (code === "mfa_required") {
        setNeedsTotp(true);
        setError(t.login.mfaRequired);
      } else if (code === "invalid_mfa_code") setError(t.login.invalidMfa);
      else if (err instanceof StudioError && err.status === 429) setError(t.login.throttled);
      else if (err instanceof StudioError && err.status === 401) setError(t.login.invalid);
      else setError(t.common.error);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div className="studio-center">
      <form className="studio-card studio-card--narrow studio-login" onSubmit={submit} noValidate={false}>
        <Brand t={t} />
        <h1 className="studio-h1">{t.login.heading}</h1>
        <p className="studio-muted">{t.login.intro}</p>
        <label className="studio-field">
          <span>{t.login.email}</span>
          <input type="email" autoComplete="username" required value={email} onChange={(e) => setEmail(e.target.value)} />
        </label>
        <label className="studio-field">
          <span>{t.login.password}</span>
          <input type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
        </label>
        {needsTotp ? (
          <label className="studio-field">
            <span>{t.login.totp}</span>
            <input inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required autoFocus value={totp} onChange={(e) => setTotp(e.target.value.replace(/\D/g, ""))} />
          </label>
        ) : null}
        {error ? <p className="studio-alert" role="alert">{error}</p> : null}
        <div className="studio-row studio-row--between">
          <button type="submit" className="studio-btn studio-btn--primary" disabled={busy}>{busy ? t.common.loading : t.login.submit}</button>
          {langSwitch}
        </div>
      </form>
    </div>
  );
}

function Frame({ me, t, langSwitch, children, onSignedOut }: { me: Me; t: StudioDict; langSwitch: ReactNode; children: ReactNode; onSignedOut: () => void }) {
  const pathname = usePathname();
  const links = useMemo(
    () =>
      [
        { href: "/studio", label: t.nav.overview, show: true },
        { href: "/studio/articles", label: t.nav.articles, show: can(me, "article.create") },
        { href: "/studio/articles/new", label: t.nav.newArticle, show: can(me, "article.create") },
        { href: "/studio/front-page", label: t.nav.frontPage, show: can(me, "article.create") },
        { href: "/studio/users", label: t.nav.users, show: can(me, "users.manage") },
        { href: "/studio/audit", label: t.nav.audit, show: can(me, "audit.read") },
        { href: "/studio/account", label: t.nav.account, show: true },
      ].filter((l) => l.show),
    [me, t],
  );
  const active = (href: string) => (href === "/studio" ? pathname === "/studio" : href === "/studio/articles" ? pathname === href || (pathname.startsWith("/studio/articles/") && pathname !== "/studio/articles/new") : pathname.startsWith(href));

  async function logout() {
    try {
      await api("/auth/logout", { method: "POST" });
    } finally {
      onSignedOut();
    }
  }

  return (
    <div className="studio-frame">
      <aside className="studio-side">
        <Brand t={t} />
        <nav aria-label={t.title}>
          <ul className="studio-nav">
            {links.map((l) => (
              <li key={l.href}><Link href={l.href} aria-current={active(l.href) ? "page" : undefined}>{l.label}</Link></li>
            ))}
          </ul>
        </nav>
        <div className="studio-side__foot">
          <p className="studio-who">
            <span className="studio-who__name">{me.displayName}</span>
            <span className="studio-who__roles">{me.roles.map((r) => t.roles[r]).join(" · ")}</span>
          </p>
          {langSwitch}
          <a href="/" className="studio-link">{t.nav.site}</a>
          <button type="button" className="studio-link" onClick={logout}>{t.nav.logout}</button>
        </div>
      </aside>
      <main id="studio-main" className="studio-main" tabIndex={-1}>{children}</main>
    </div>
  );
}
