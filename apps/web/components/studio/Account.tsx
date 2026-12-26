"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";
import { formatWhen } from "./ui";

type Session = { handle: string; current: boolean; userAgent: string | null; createdAt: string; lastSeenAt: string };

/** Reduces a user-agent string to a readable device label; the full string is never shown. */
function device(ua: string | null) {
  if (!ua) return "—";
  const browser = /Firefox\//.test(ua) ? "Firefox" : /Edg\//.test(ua) ? "Edge" : /Chrome\//.test(ua) ? "Chrome" : /Safari\//.test(ua) ? "Safari" : "Browser";
  const os = /Windows/.test(ua) ? "Windows" : /Mac OS X/.test(ua) ? (/(iPhone|iPad)/.test(ua) ? "iOS" : "macOS") : /Android/.test(ua) ? "Android" : /Linux/.test(ua) ? "Linux" : "";
  return os ? `${browser} · ${os}` : browser;
}

export function Account() {
  const { me, t, lang, explain, refreshMe } = useStudio();
  const [sessions, setSessions] = useState<Session[] | null>(null);
  const [setup, setSetup] = useState<{ secret: string; otpauthUri: string } | null>(null);
  const [code, setCode] = useState("");
  const [confirmPw, setConfirmPw] = useState("");
  const [pw, setPw] = useState({ current: "", next: "" });
  const [busy, setBusy] = useState(false);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);

  const load = useCallback(async () => {
    try { setSessions(await api<Session[]>("/auth/sessions")); } catch (e) { setMessage({ kind: "error", text: explain(e) }); }
  }, [explain]);
  useEffect(() => { void load(); }, [load]);

  async function run(fn: () => Promise<unknown>, ok: string) {
    setBusy(true);
    setMessage(null);
    try {
      await fn();
      setMessage({ kind: "ok", text: ok });
    } catch (err) {
      setMessage({ kind: "error", text: explain(err) });
    } finally {
      setBusy(false);
    }
  }

  const startSetup = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      setSetup(await api("/auth/totp/setup", { method: "POST", body: { password: confirmPw } }));
      setConfirmPw("");
    }, t.account.mfaSecret);
  };
  const enable = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await api("/auth/totp/enable", { method: "POST", body: { code } });
      setSetup(null);
      setCode("");
      await refreshMe();
    }, t.account.mfaDone);
  };
  const changePassword = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await api("/auth/password", { method: "POST", body: pw });
      setPw({ current: "", next: "" });
      await load();
    }, t.account.pwDone);
  };

  return (
    <div className="studio-page">
      <header className="studio-head">
        <h1 className="studio-h1">{t.account.heading}</h1>
        <p className="studio-muted">{me.displayName} · {me.email}</p>
      </header>
      {message ? <p className={message.kind === "ok" ? "studio-alert studio-alert--ok" : "studio-alert"} role={message.kind === "ok" ? "status" : "alert"}>{message.text}</p> : null}

      <section className="studio-card studio-section" aria-labelledby="mfa-h">
        <h2 id="mfa-h" className="studio-h2">{t.account.mfa}</h2>
        <p>{me.mfa ? t.account.mfaOn : t.account.mfaOff}</p>
        {!me.mfa && !setup ? (
          <form className="studio-stack" onSubmit={startSetup}>
            <input type="text" autoComplete="username" value={me.email} readOnly hidden />
            <label className="studio-field"><span>{t.account.current_pw}</span><input type="password" required autoComplete="current-password" value={confirmPw} onChange={(e) => setConfirmPw(e.target.value)} /></label>
            <button type="submit" className="studio-btn studio-btn--primary" disabled={busy}>{t.account.mfaStart}</button>
          </form>
        ) : null}
        {setup ? (
          <form className="studio-stack" onSubmit={enable}>
            <p className="studio-hint">{t.account.mfaSecret}</p>
            <p className="studio-secret"><code>{setup.secret.replace(/(.{4})/g, "$1 ").trim()}</code></p>
            <details><summary>{t.account.mfaUri}</summary><code className="studio-mono studio-break">{setup.otpauthUri}</code></details>
            <label className="studio-field">
              <span>{t.account.mfaConfirm}</span>
              <input inputMode="numeric" autoComplete="one-time-code" pattern="\d{6}" maxLength={6} required value={code} onChange={(e) => setCode(e.target.value.replace(/\D/g, ""))} />
            </label>
            <button type="submit" className="studio-btn studio-btn--primary" disabled={busy || code.length !== 6}>{t.account.mfaEnable}</button>
          </form>
        ) : null}
      </section>

      <section className="studio-card studio-section" aria-labelledby="sess-h">
        <div className="studio-row studio-row--between">
          <h2 id="sess-h" className="studio-h2">{t.account.sessions}</h2>
          <button type="button" className="studio-btn studio-btn--small" disabled={busy || (sessions?.length ?? 0) < 2} onClick={() => void run(async () => { await api("/auth/sessions/revoke-others", { method: "POST" }); await load(); }, t.common.saved)}>{t.account.revokeOthers}</button>
        </div>
        {sessions === null ? <p className="studio-muted">{t.common.loading}</p> : (
          <table className="studio-table studio-table--dense">
            <caption className="visually-hidden">{t.account.sessions}</caption>
            <thead><tr><th scope="col">{t.account.device}</th><th scope="col">{t.account.started}</th><th scope="col">{t.account.lastSeen}</th><th scope="col"><span className="visually-hidden">{t.account.revoke}</span></th></tr></thead>
            <tbody>
              {sessions.map((s) => (
                <tr key={s.handle}>
                  <td>{device(s.userAgent)}{s.current ? <span className="studio-badge studio-badge--published">{t.account.current}</span> : null}</td>
                  <td className="studio-nowrap">{formatWhen(s.createdAt, lang)}</td>
                  <td className="studio-nowrap">{formatWhen(s.lastSeenAt, lang)}</td>
                  <td>{!s.current ? <button type="button" className="studio-btn studio-btn--small" disabled={busy} onClick={() => void run(async () => { await api(`/auth/sessions/${s.handle}`, { method: "DELETE" }); await load(); }, t.common.saved)}>{t.account.revoke}</button> : null}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </section>

      <form className="studio-card studio-section" onSubmit={changePassword} aria-labelledby="pw-h">
        <h2 id="pw-h" className="studio-h2">{t.account.password}</h2>
        <fieldset className="studio-grid-2" disabled={busy}>
          <legend className="visually-hidden">{t.account.password}</legend>
          <input type="text" autoComplete="username" value={me.email} readOnly hidden />
          <label className="studio-field"><span>{t.account.current_pw}</span><input type="password" required autoComplete="current-password" value={pw.current} onChange={(e) => setPw({ ...pw, current: e.target.value })} /></label>
          <label className="studio-field"><span>{t.account.new_pw}</span><input type="password" required minLength={12} autoComplete="new-password" value={pw.next} onChange={(e) => setPw({ ...pw, next: e.target.value })} /></label>
        </fieldset>
        <button type="submit" className="studio-btn studio-btn--primary" disabled={busy}>{t.account.password}</button>
      </form>
    </div>
  );
}
