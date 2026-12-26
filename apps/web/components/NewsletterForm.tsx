"use client";

import { useId, useState } from "react";
import type { Locale } from "@hlj/content";

type Labels = {
  email: string; language: string; consent: string; submit: string; sending: string;
  checkInbox: string; error: string; invalid: string; unavailable: string;
};

type State = "idle" | "sending" | "done" | "error" | "invalid" | "unavailable";

/**
 * Double opt-in sign-up. Posts same-origin to /api/newsletter (proxied to the API) with a custom
 * header that a cross-site form cannot send. The answer never reveals whether an address exists.
 */
export function NewsletterForm({ locale, labels, enabled, compact = false }: { locale: Locale; labels: Labels; enabled: boolean; compact?: boolean }) {
  const id = useId();
  const [state, setState] = useState<State>(enabled ? "idle" : "unavailable");

  async function onSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const email = String(form.get("email") ?? "").trim();
    const consent = form.get("consent") === "on";
    if (!email || !consent || !event.currentTarget.checkValidity()) return setState("invalid");
    setState("sending");
    try {
      const res = await fetch("/api/newsletter/subscribe", {
        method: "POST",
        headers: { "content-type": "application/json", "x-hlj-newsletter": "1" },
        body: JSON.stringify({ email, locale: String(form.get("locale") ?? locale), consent: true }),
      });
      if (res.status === 202) setState("done");
      else if (res.status === 400) setState("invalid");
      else if (res.status === 503 || res.status === 404) setState("unavailable");
      else setState("error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <p className="newsletter-form__status newsletter-form__status--done" role="status">{labels.checkInbox}</p>;
  }
  if (state === "unavailable") {
    return <p className="newsletter-form__status" role="status">{labels.unavailable}</p>;
  }

  return (
    <form className={`newsletter-form${compact ? " newsletter-form--compact" : ""}`} onSubmit={onSubmit} noValidate aria-describedby={`${id}-status`}>
      <div className="newsletter-form__row">
        <label className="newsletter-form__field">
          <span className="label">{labels.email}</span>
          <input type="email" name="email" required maxLength={254} autoComplete="email" inputMode="email" spellCheck={false} />
        </label>
        {compact ? <input type="hidden" name="locale" value={locale} /> : (
          <label className="newsletter-form__field newsletter-form__field--narrow">
            <span className="label">{labels.language}</span>
            <select name="locale" defaultValue={locale}>
              <option value="pt">Português</option>
              <option value="en">English</option>
            </select>
          </label>
        )}
      </div>
      <label className="newsletter-form__consent">
        <input type="checkbox" name="consent" required />
        <span>{labels.consent}</span>
      </label>
      <button type="submit" className="button-solid" disabled={state === "sending"}>
        {state === "sending" ? labels.sending : labels.submit}
      </button>
      <p id={`${id}-status`} className="newsletter-form__status" role="status" aria-live="polite">
        {state === "error" ? labels.error : state === "invalid" ? labels.invalid : ""}
      </p>
    </form>
  );
}
