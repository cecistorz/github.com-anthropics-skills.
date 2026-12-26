# Operations

The product is a newsroom, so the daily cycle is editorial. Prices are from [cfo-sources.md](cfo-sources.md). Anything marked "quote" must be asked for.

## 1. The daily cycle (weekdays; ★ = the reader sees it)

1. 06:00 Editor scans overnight wires, brand releases, auction results and contributors' notes.
2. 06:30 Writes and checks The Morning Brief: sources, figures, disclosure lines.
3. ★ 07:00 The Brief goes out. Double opt-in list only.
4. 08:00 to 12:00 Edits contributors' stories in the Studio (draft → review → approval; MFA is required to publish).
5. ★ 12:00 to 18:00 Scheduled publications. Each one triggers the signed revalidation webhook, and the site updates without a rebuild.
6. ★ Any time: corrections and retractions via the Studio's workflow (audited).
7. 17:00 Replies to reader email (target: 24 hours).
8. 18:00 Plans tomorrow's Brief; checks the audit log weekly.

## 2. Suppliers

| Need | Options | Public price | Notes |
| --- | --- | --- | --- |
| Web hosting | Vercel Pro; Cloudflare; own container | Vercel Pro US$ 20/month + usage ([docs](https://vercel.com/docs/plans/pro-plan)) | still pending in `docs/architecture.md` |
| API + PostgreSQL | managed PostgreSQL (e.g. Neon, Supabase, AWS RDS) | quote / published plans not checked | the API needs `DATABASE_URL` |
| Email for The Morning Brief | Resend; Amazon SES | Resend Pro US$ 20/month for 50,000 emails ([Orb capture](https://www.withorb.com/pricing-atlas/resend)); SES not checked | needs double opt-in and an unsubscribe link |
| Payments (only when The Inner Circle opens) | Stripe (recommended in the architecture doc); Mercado Pago; Pagar.me | Stripe Brazil 3.99% + R$ 0.39 per domestic card, **third-party reading, verify** ([Sellfy](https://sellfy.com/pt/ferramentas/calculadora-de-taxas-do-stripe/)) | signed webhooks; Pix support is worth checking with each provider |
| Photography | licensed agencies; commissioned photographers; brand press images with credit | quote | licensing terms per image; press images must be credited and can't be implied as editorial endorsement |
| Contributors | freelance specialists in watches, jewellery and art | R$ 800 per story is an **estimate**; ask the [SJSP](https://sjsp.org.br/) union or the contributors | written contract with rights, deadlines and disclosure duties |
| Accountant | local firm | quote | Brazilian service tax on subscriptions |

No real quote differs from `numbers.json` yet, so the CFO model is unchanged.

## 3. People

| Role | Phase 1 (free Brief, months 1–3) | Phase 2 (Inner Circle open) |
| --- | --- | --- |
| Editor (the founder, or an employed editor) | Mon–Fri 06:00–15:00: Brief, editing, publishing | same, plus member email |
| Contributors | 2 to 3 specialists, 1 story a week each | 3 to 4 specialists, at least 3 members-only stories a week in total |
| Photo editor / licensing | the editor, part-time | freelance as needed |
| Developer | on call for the existing stack | on call; adds payments and member accounts |

Wage assumption: the CFO model's R$ 11,000/month for an employed editor including charges is an **estimate**. Payroll charges in Brazil vary with the regime, so confirm with the accountant. The journalists' union agreement sets the floor ([SJSP CCT 2026](https://sjsp.org.br/wp-content/uploads/2026/03/02.03.2026_-_CCT-2026_-_assinada_Jornalistas-v2.pdf)).

## 4. Routines (one page each)

**A. The Morning Brief**
1. Pick 5 to 7 items: launches, appointments, sales and auction results, market figures.
2. Each item has a source link and a date. No unsourced number.
3. Mark any brand-supplied trip, loan or gift on the item.
4. Write the Portuguese version, then the English one; both are required before sending.
5. Send a test to yourself, check the links, then schedule for 07:00.

**B. Publishing a story**
1. The contributor files the story in the Studio as a draft.
2. Editor review: facts checked against sources, quotes confirmed with the person quoted, disclosure line, both locales present.
3. Approve, then publish or schedule. MFA is required.
4. Check the live page and the share card.

**C. A complaint or an error**
1. Reply within 24 hours, signed.
2. If it is a factual error, publish the correction through the Studio (it stays visible and audited) and link it in the reply.
3. If the request is to remove something, send it to the editor-in-chief. Retract only through the workflow.

**D. Weekly review (Friday)**
1. Brief subscribers, opens and sign-ups per 1,000 visits (marketing.md).
2. Next week's contributor assignments and photo rights.
3. Audit log check: who published what.

## 5. Tools (the stack is already built)

- **Already built:** the site (Next.js), the API and database, and the Studio with RBAC, MFA and audit.
- **To add:** an email service (Resend or SES), a payments provider (only for Phase 2) and bookkeeping software (the accountant's choice).
- **Analytics:** privacy-respecting, with no personal data. The threat model treats member data as very high sensitivity.

## 6. Licences, registration and rules (confirm each with an accountant or lawyer; not legal advice)

- **Company registration (CNPJ)** and the tax regime, through the accountant.
- **Consumer protection:** the CDC gives buyers 7 days to withdraw from online purchases ([CDC, art. 49](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)). The 30-day refund offered here goes beyond that.
- **Data protection:** comply with the LGPD ([ANPD](https://www.gov.br/anpd/)) for subscriber and member data, including consent for the Brief and a privacy notice.
- **Email marketing:** double opt-in, an unsubscribe link in every email and an identified sender.
- **Trademark:** see [brand.md](brand.md).

## 7. Risk register

| Risk | Likely | Impact | Plan |
| --- | --- | --- | --- |
| No contributor signs | medium | the Inner Circle can't open | start the free Brief with the editor alone; recruit with paid trial stories |
| A contributor leaves | medium | gap in a category | keep 2 per category once possible; contracts with notice periods |
| A factual error goes viral | low | trust, the core promise | the corrections workflow; reply within 24 hours |
| A brand pressures coverage | medium | independence | the published policy; the editor decides, logged |
| Emails go to spam | medium | Brief reach | authenticated sender (SPF, DKIM, DMARC); clean list |
| Hosting or API outage | low | site down | the site keeps serving the last good edition (architecture); health checks |
| Photo rights dispute | medium | takedown, cost | licence per image, recorded with the story |
| Member data breach | low | very high (high-net-worth audience) | minimal data; security controls in docs/threat-model.md |
| Slow subscriber growth | high | the membership never reaches break-even | weekly review; change channels at the thresholds in marketing.md |
| The founder runs out of cash | medium | stop | the lean plan (R$ 10,760 a month); no employed editor until the pre-sale works |
