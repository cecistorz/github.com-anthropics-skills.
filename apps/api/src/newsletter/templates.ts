import { parseBody } from "@hlj/content";
import type { StorySource } from "../database/schema.js";

type Locale = "pt" | "en";

/** Escape for HTML text and attribute contexts. Every dynamic value in an e-mail goes through this. */
export const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;").replace(/'/g, "&#39;");

/** Only http(s) links are ever placed in an href. */
const safeHref = (u: string) => (/^https?:\/\//i.test(u) ? esc(u) : "#");

// The website's own palette (apps/web/styles/tokens.css): paper, print ink, mineral grey, claret and a muted gold.
const C = { ivory: "#F6F2E9", obsidian: "#161514", ink: "#161514", muted: "#5F5B54", rule: "#9B7D4E", bordeaux: "#6A2232", hairline: "#D8D0C0" };
const SERIF = "Georgia, 'Times New Roman', serif";
const SANS = "'Helvetica Neue', Helvetica, Arial, sans-serif";

const copy = {
  pt: {
    masthead: "High Luxury Journal",
    strap: "A edição da manhã",
    read: "Ler no site",
    sourcesTitle: "Fontes",
    seasonTitle: "A temporada",
    seasonMore: "Ver a agenda completa",
    disclosure: "Esta matéria foi pesquisada e escrita pela redação automatizada do High Luxury Journal, com inteligência artificial, a partir das fontes públicas listadas, e conferida por uma checagem automática de fatos antes da publicação. Encontrou um erro? Responda a este e-mail.",
    why: "Você recebe este e-mail porque confirmou a sua inscrição na edição da manhã do High Luxury Journal.",
    unsubscribe: "Cancelar inscrição",
    confirmSubject: "Confirme a sua inscrição — High Luxury Journal",
    confirmTitle: "Confirme a sua inscrição",
    confirmBody: "Recebemos um pedido para enviar a edição da manhã do High Luxury Journal a este endereço: uma matéria original por dia, às 7h (horário de Brasília). Para confirmar, use o botão abaixo. O link vale por 48 horas.",
    confirmCta: "Confirmar inscrição",
    confirmIgnore: "Se não foi você, ignore esta mensagem: sem confirmação, o endereço é apagado em poucos dias.",
    alertSubject: "Redação automatizada: a edição de hoje não foi publicada",
  },
  en: {
    masthead: "High Luxury Journal",
    strap: "The morning edition",
    read: "Read on the website",
    sourcesTitle: "Sources",
    seasonTitle: "The season ahead",
    seasonMore: "See the full calendar",
    disclosure: "This story was researched and written by the High Luxury Journal’s automated newsroom, using artificial intelligence, from the public sources listed, and passed an automated fact check before publication. Found an error? Reply to this e-mail.",
    why: "You are receiving this e-mail because you confirmed your subscription to the High Luxury Journal’s morning edition.",
    unsubscribe: "Unsubscribe",
    confirmSubject: "Confirm your subscription — High Luxury Journal",
    confirmTitle: "Confirm your subscription",
    confirmBody: "We received a request to send the High Luxury Journal’s morning edition to this address: one original story a day, at 7 a.m. (Brasília time). To confirm, use the button below. The link is valid for 48 hours.",
    confirmCta: "Confirm subscription",
    confirmIgnore: "If this was not you, ignore this message: without confirmation the address is deleted within a few days.",
    alertSubject: "Automated newsroom: today’s edition was not published",
  },
} as const;

export const newsletterCopy = copy;

/**
 * A button that survives every client: the colour sits on a table cell (Outlook ignores padding on links),
 * and the link inside fills it.
 */
function button(href: string, label: string) {
  return `<table role="presentation" cellpadding="0" cellspacing="0" border="0"><tr><td bgcolor="${C.obsidian}" style="background:${C.obsidian};border-radius:2px;"><a href="${safeHref(href)}" style="display:inline-block;font-family:${SANS};font-size:12px;font-weight:bold;letter-spacing:3px;text-transform:uppercase;color:${C.ivory};padding:14px 24px;text-decoration:none;">${esc(label)}</a></td></tr></table>`;
}

/**
 * The shell of every message. `preheader` is the line inboxes show beside the subject; it is hidden in the body.
 * Outlook for Windows ignores max-width, so a fixed 640px table is added for it alone (MSO conditional comments).
 */
function frame(locale: Locale, inner: string, footer: string, preheader = "") {
  const t = copy[locale];
  return `<!doctype html>
<html lang="${locale === "pt" ? "pt-BR" : "en"}"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><meta name="x-apple-disable-message-reformatting"><meta name="color-scheme" content="light"><meta name="supported-color-schemes" content="light"><title>${esc(t.masthead)}</title></head>
<body style="margin:0;padding:0;background:${C.ivory};color:${C.ink};-webkit-text-size-adjust:100%;">
${preheader ? `<div style="display:none;max-height:0;overflow:hidden;mso-hide:all;font-size:1px;line-height:1px;color:${C.ivory};opacity:0;">${esc(preheader)}${"&#8204;&nbsp;".repeat(40)}</div>` : ""}
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" bgcolor="${C.ivory}" style="background:${C.ivory};"><tr><td align="center" style="padding:28px 16px 36px;">
<!--[if mso]><table role="presentation" width="640" cellpadding="0" cellspacing="0" border="0"><tr><td><![endif]-->
<table role="presentation" width="100%" cellpadding="0" cellspacing="0" border="0" style="max-width:640px;">
<tr><td align="center" style="padding-bottom:10px;font-family:${SERIF};font-size:12px;letter-spacing:2px;color:${C.rule};">&#9671;&nbsp;HL&nbsp;&#9671;</td></tr>
<tr><td align="center" style="font-family:${SERIF};font-size:36px;line-height:1.1;letter-spacing:-0.5px;color:${C.obsidian};padding-bottom:8px;">High Luxury Journal</td></tr>
<tr><td align="center" style="padding-bottom:14px;font-family:${SANS};font-size:11px;letter-spacing:3px;text-transform:uppercase;color:${C.muted};">${esc(t.strap)}</td></tr>
<tr><td style="border-top:1px solid ${C.obsidian};border-bottom:1px solid ${C.obsidian};height:3px;line-height:3px;font-size:0;">&nbsp;</td></tr>
${inner}
<tr><td style="padding-top:24px;border-top:1px solid ${C.hairline};font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted};">${footer}</td></tr>
</table>
<!--[if mso]></td></tr></table><![endif]-->
</td></tr></table></body></html>`;
}

export type EditionMail = {
  locale: Locale;
  sectionLabel: string;
  editionDateLabel: string;
  title: string;
  dek: string;
  body: string;
  url: string;
  sources: StorySource[];
  unsubscribeUrl: string;
  /** Lead picture, already resolved to an absolute, email-sized URL, with its credit line. */
  image?: { url: string; alt: string; credit: string };
  /** The next society-calendar events with announced dates, and the link to the full calendar. */
  season?: { url: string; items: { date: string; name: string; place: string }[] };
};

export function renderEditionEmail(m: EditionMail): { subject: string; html: string; text: string } {
  const t = copy[m.locale];
  const blocks = parseBody(m.body);
  const bodyHtml = blocks
    .map((b) =>
      b.type === "heading"
        ? `<h2 style="font-family:${SERIF};font-weight:normal;font-size:22px;line-height:1.3;color:${C.obsidian};margin:28px 0 8px;">${esc(b.text)}</h2>`
        : `<p style="font-family:${SERIF};font-size:18px;line-height:1.65;color:${C.ink};margin:0 0 18px;">${esc(b.text)}</p>`,
    )
    .join("\n");
  const sourcesHtml = m.sources
    .map((s) => `<li style="margin:0 0 6px;"><a href="${safeHref(s.url)}" style="color:${C.bordeaux};">${esc(s.publisher)} — ${esc(s.title)}</a></li>`)
    .join("");
  const inner = `
<tr><td style="padding:28px 0 6px;font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.bordeaux};">${esc(m.sectionLabel)} &middot; ${esc(m.editionDateLabel)}</td></tr>
<tr><td style="font-family:${SERIF};font-size:34px;line-height:1.15;color:${C.obsidian};padding-bottom:12px;">${esc(m.title)}</td></tr>
<tr><td style="font-family:${SERIF};font-style:italic;font-size:20px;line-height:1.5;color:${C.muted};padding-bottom:24px;">${esc(m.dek)}</td></tr>
${m.image ? `<tr><td style="padding-bottom:22px;"><img src="${safeHref(m.image.url)}" alt="${esc(m.image.alt)}" width="640" style="display:block;width:100%;max-width:640px;height:auto;border:0;"><div style="font-family:${SANS};font-size:11px;line-height:1.5;color:${C.muted};padding-top:6px;">${esc(m.image.credit)}</div></td></tr>` : ""}
<tr><td>${bodyHtml}</td></tr>
<tr><td style="padding:8px 0 28px;">${button(m.url, t.read)}</td></tr>
${m.season?.items.length ? `<tr><td style="padding:18px 0 22px;border-top:1px solid ${C.hairline};">
<div style="font-family:${SANS};font-size:11px;letter-spacing:2px;text-transform:uppercase;color:${C.bordeaux};padding-bottom:10px;">${esc(t.seasonTitle)}</div>
${m.season.items.map((i) => `<div style="padding:8px 0;border-bottom:1px solid ${C.hairline};"><div style="font-family:${SERIF};font-size:18px;line-height:1.3;color:${C.obsidian};">${esc(i.name)}</div><div style="font-family:${SANS};font-size:12px;line-height:1.5;color:${C.muted};">${esc(i.date)} &middot; ${esc(i.place)}</div></div>`).join("")}
<div style="padding-top:12px;"><a href="${safeHref(m.season.url)}" style="font-family:${SANS};font-size:12px;color:${C.bordeaux};">${esc(t.seasonMore)}</a></div>
</td></tr>` : ""}
<tr><td style="font-family:${SANS};font-size:12px;line-height:1.6;color:${C.muted};padding:16px 0 20px;border-top:1px solid ${C.hairline};"><strong style="letter-spacing:2px;text-transform:uppercase;">${esc(t.sourcesTitle)}</strong><ul style="padding-left:18px;margin:8px 0 16px;">${sourcesHtml}</ul>${esc(t.disclosure)}</td></tr>`;
  const footer = `${esc(t.why)}<br><a href="${safeHref(m.unsubscribeUrl)}" style="color:${C.muted};">${esc(t.unsubscribe)}</a>`;
  const text = [
    `${t.masthead} — ${t.strap}`,
    `${m.sectionLabel} · ${m.editionDateLabel}`,
    "",
    m.title.toUpperCase(),
    m.dek,
    "",
    ...blocks.map((b) => (b.type === "heading" ? `\n${b.text}\n` : `${b.text}\n`)),
    `${t.read}: ${m.url}`,
    "",
    ...(m.season?.items.length ? [t.seasonTitle.toUpperCase(), ...m.season.items.map((i) => `- ${i.name} — ${i.date}, ${i.place}`), `${t.seasonMore}: ${m.season.url}`, ""] : []),
    `${t.sourcesTitle}:`,
    ...m.sources.map((s) => `- ${s.publisher} — ${s.title}: ${s.url}`),
    "",
    t.disclosure,
    "",
    t.why,
    `${t.unsubscribe}: ${m.unsubscribeUrl}`,
  ].join("\n");
  return { subject: m.title, html: frame(m.locale, inner, footer, m.dek), text };
}

export function renderConfirmEmail(locale: Locale, confirmUrl: string): { subject: string; html: string; text: string } {
  const t = copy[locale];
  const inner = `
<tr><td style="padding:32px 0 12px;font-family:${SERIF};font-size:28px;color:${C.obsidian};">${esc(t.confirmTitle)}</td></tr>
<tr><td style="font-family:${SERIF};font-size:18px;line-height:1.65;color:${C.ink};padding-bottom:24px;">${esc(t.confirmBody)}</td></tr>
<tr><td style="padding-bottom:28px;">${button(confirmUrl, t.confirmCta)}</td></tr>`;
  const text = [t.confirmTitle, "", t.confirmBody, "", `${t.confirmCta}: ${confirmUrl}`, "", t.confirmIgnore].join("\n");
  return { subject: t.confirmSubject, html: frame(locale, inner, esc(t.confirmIgnore), t.confirmBody), text };
}
