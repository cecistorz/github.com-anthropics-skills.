"use client";

import { useState } from "react";

type Labels = { cta: string; done: string; invalid: string; error: string; sending: string };

/**
 * Confirmation and unsubscribe need an explicit click (POST), so that link scanners and e-mail
 * security gateways that prefetch URLs cannot confirm or cancel a subscription on their own.
 */
export function NewsletterAction({ action, token, labels }: { action: "confirm" | "unsubscribe"; token: string; labels: Labels }) {
  const [state, setState] = useState<"idle" | "sending" | "done" | "invalid" | "error">("idle");

  async function run() {
    setState("sending");
    try {
      const res = await fetch(`/api/newsletter/${action}`, {
        method: "POST",
        headers: { "content-type": "application/json", "x-hlj-newsletter": "1" },
        body: JSON.stringify({ token }),
      });
      setState(res.ok ? "done" : res.status === 400 ? "invalid" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") return <p className="newsletter-form__status newsletter-form__status--done" role="status">{labels.done}</p>;
  return (
    <div className="newsletter-action">
      <button type="button" className="button-solid" onClick={run} disabled={state === "sending"}>
        {state === "sending" ? labels.sending : labels.cta}
      </button>
      <p className="newsletter-form__status" role="status" aria-live="polite">
        {state === "invalid" ? labels.invalid : state === "error" ? labels.error : ""}
      </p>
    </div>
  );
}
