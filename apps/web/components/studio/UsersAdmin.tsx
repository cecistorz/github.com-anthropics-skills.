"use client";

import { useCallback, useEffect, useState, type FormEvent } from "react";
import { api, type Role } from "@/lib/studio/api";
import { useStudio } from "./StudioShell";
import { formatWhen } from "./ui";

type User = { id: string; email: string; displayName: string; roles: Role[]; mfa: boolean; disabledAt: string | null; lastLoginAt: string | null; locked: boolean };
const ROLES: Role[] = ["contributor", "editor", "chief_editor", "admin"];

export function UsersAdmin() {
  const { me, t, lang, explain } = useStudio();
  const [users, setUsers] = useState<User[] | null>(null);
  const [message, setMessage] = useState<{ kind: "ok" | "error"; text: string } | null>(null);
  const [form, setForm] = useState({ displayName: "", email: "", password: "", roles: ["contributor"] as Role[] });
  const [busy, setBusy] = useState(false);

  const load = useCallback(async () => {
    try { setUsers(await api<User[]>("/users")); } catch (e) { setMessage({ kind: "error", text: explain(e) }); }
  }, [explain]);
  useEffect(() => { void load(); }, [load]);

  async function run(fn: () => Promise<unknown>, ok?: string) {
    setBusy(true);
    setMessage(null);
    try {
      await fn();
      if (ok) setMessage({ kind: "ok", text: ok });
      await load();
    } catch (err) {
      setMessage({ kind: "error", text: explain(err) });
    } finally {
      setBusy(false);
    }
  }

  const create = (e: FormEvent) => {
    e.preventDefault();
    void run(async () => {
      await api("/users", { method: "POST", body: form });
      setForm({ displayName: "", email: "", password: "", roles: ["contributor"] });
    }, t.users.created);
  };
  const patch = (id: string, body: Record<string, unknown>) => run(() => api(`/users/${id}`, { method: "PATCH", body }), t.common.saved);
  const toggleRole = (roles: Role[], r: Role) => (roles.includes(r) ? roles.filter((x) => x !== r) : [...roles, r]);

  return (
    <div className="studio-page studio-page--wide">
      <header className="studio-head"><h1 className="studio-h1">{t.users.heading}</h1></header>
      {message ? <p className={message.kind === "ok" ? "studio-alert studio-alert--ok" : "studio-alert"} role={message.kind === "ok" ? "status" : "alert"}>{message.text}</p> : null}
      {users === null ? <p className="studio-muted">{t.common.loading}</p> : (
        <table className="studio-table">
          <caption className="visually-hidden">{t.users.heading}</caption>
          <thead><tr><th scope="col">{t.users.name}</th><th scope="col">{t.users.roles}</th><th scope="col">{t.users.mfa}</th><th scope="col">{t.users.lastLogin}</th><th scope="col"><span className="visually-hidden">{t.users.heading}</span></th></tr></thead>
          <tbody>
            {users.map((u) => (
              <tr key={u.id} className={u.disabledAt ? "studio-table__row--off" : undefined}>
                <td><strong>{u.displayName}</strong><span className="studio-table__slug">{u.email}</span>{u.disabledAt ? <span className="studio-badge">{t.users.disabled}</span> : null}{u.locked ? <span className="studio-badge studio-badge--retracted">{t.users.locked}</span> : null}</td>
                <td>
                  <div className="studio-roles" role="group" aria-label={`${t.users.roles}: ${u.displayName}`}>
                    {ROLES.map((r) => (
                      <label key={r} className="studio-check">
                        <input type="checkbox" checked={u.roles.includes(r)} disabled={busy || (u.id === me.id && r === "admin")} onChange={() => { const roles = toggleRole(u.roles, r); if (roles.length) void patch(u.id, { roles }); }} />
                        {t.roles[r]}
                      </label>
                    ))}
                  </div>
                </td>
                <td>{u.mfa ? "✓" : t.common.none}</td>
                <td className="studio-nowrap">{u.lastLoginAt ? formatWhen(u.lastLoginAt, lang) : t.common.none}</td>
                <td>
                  <div className="studio-row">
                    {u.id !== me.id ? <button type="button" className="studio-btn studio-btn--small" disabled={busy} onClick={() => void patch(u.id, { disabled: !u.disabledAt })}>{u.disabledAt ? t.users.enable : t.users.disable}</button> : null}
                    {u.locked ? <button type="button" className="studio-btn studio-btn--small" disabled={busy} onClick={() => void patch(u.id, { unlock: true })}>{t.users.unlock}</button> : null}
                    {u.mfa && u.id !== me.id ? <button type="button" className="studio-btn studio-btn--small" disabled={busy} onClick={() => void patch(u.id, { resetMfa: true })}>{t.users.resetMfa}</button> : null}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}

      <form className="studio-card studio-section" onSubmit={create}>
        <h2 className="studio-h2">{t.users.create}</h2>
        <fieldset className="studio-grid-2" disabled={busy}>
          <legend className="visually-hidden">{t.users.create}</legend>
          <label className="studio-field"><span>{t.users.name}</span><input required minLength={2} maxLength={80} value={form.displayName} onChange={(e) => setForm({ ...form, displayName: e.target.value })} /></label>
          <label className="studio-field"><span>{t.users.email}</span><input type="email" required autoComplete="off" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} /></label>
          <label className="studio-field"><span>{t.users.password}</span><input type="password" required minLength={12} autoComplete="new-password" value={form.password} onChange={(e) => setForm({ ...form, password: e.target.value })} /></label>
          <div className="studio-field">
            <span>{t.users.roles}</span>
            <div className="studio-roles" role="group" aria-label={t.users.roles}>
              {ROLES.map((r) => (
                <label key={r} className="studio-check"><input type="checkbox" checked={form.roles.includes(r)} onChange={() => { const roles = toggleRole(form.roles, r); if (roles.length) setForm({ ...form, roles }); }} />{t.roles[r]}</label>
              ))}
            </div>
          </div>
        </fieldset>
        <button type="submit" className="studio-btn studio-btn--primary" disabled={busy}>{t.users.create}</button>
      </form>
    </div>
  );
}
