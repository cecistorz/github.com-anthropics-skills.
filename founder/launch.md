# Launch plan

Target dates are defaults chosen here (today is 26 Dec 2026). Move them if the founder's calendar differs. **Owner:** "Founder" means the founder or whoever they assign.

## 1. Test before spending: two real tests, in order

**Test 1 — the free Morning Brief (no money asked).**
- **Success line:** 1,000 confirmed subscribers and an open rate of 40% or more by 31 March 2027, four weeks after launch. These are assumptions to revisit, not benchmarks.
- **Compare:** 8 of 10 simulated buyers said they would sign up. If the real share of visitors who sign up is far lower, go back to `/founder-offer` and `/founder-marketing` before Test 2.

**Test 2 — the founding-member pre-sale (real money).**
- **When:** 30 days after the contributors are named and the Brief has run for at least 8 weeks (from May 2027).
- **What:** R$ 290 for the first year, paid up front, with prices A/B as in [pricing.md](pricing.md). Refund within 30 days.
- **Success line:** 3% of the list pays within 30 days (30 members per 1,000 subscribers). This is an assumption.
- **Compare:** the panel's 0% on paid membership. If real buyers beat it, good. If the result falls well short of 3%, **do not hire the employed editor** and keep the lean cost plan.

## 2. The countdown (from 4 January 2027)

| Week of | Task | Owner | Critical path |
| --- | --- | --- | --- |
| 4 Jan | Accountant: company registration, tax regime | Founder | ★ |
| 4 Jan | Trademark and domain checks (brand.md); buy the domain | Founder | ★ |
| 11 Jan | Choose hosting, the database and the email provider (ops.md); set `HLJ_API_ORIGIN`, `NEXT_PUBLIC_SITE_URL`, `WEB_REVALIDATE_URL`, `REVALIDATE_SECRET` | Founder + developer | ★ |
| 11 Jan | Recruit 2 to 3 contributors: paid trial story each, written contract | Founder | ★ |
| 18 Jan | Build the Brief sign-up (double opt-in) and the email template, in pt and en | Developer | ★ |
| 18 Jan | Write the privacy notice (LGPD) and the independence policy page | Founder + lawyer | |
| 25 Jan | Decide whether The Morning Brief is free or a members' benefit; today the Inner Circle page lists it as a benefit (offer.md) | Founder | ★ |
| 1 Feb | Contributors file their first stories; the editor runs the Studio workflow | Editor | |
| 8 Feb | Deploy to production; verify health checks, revalidation and the share cards | Developer | ★ |
| 15 Feb | The marketing calendar starts (marketing.md): contributor announcements | Editor | |
| 22 Feb | Soft launch: send the Brief for one week to 20 to 50 friends and partners, fix what breaks | Editor | |
| **1 Mar** | **Public launch of the free Morning Brief** | Editor | |
| May | Test 2: founding-member pre-sale, once payments are integrated (Stripe or an alternative, signed webhooks) | Founder + developer | |

The critical path (★) runs through company and domain, hosting and environment variables, contributors, the sign-up build and deployment. A slip in any of them moves 1 March.

## 3. Launch day run sheet (Monday 1 March 2027)

| Time | What | Who |
| --- | --- | --- |
| 05:30 | Check the site, the API health (`/health/ready`) and the email service status | Developer |
| 06:00–06:50 | Write and check Brief no. 1 (routine A in ops.md) | Editor |
| 07:00 | Send Brief no. 1 | Editor |
| 07:30 | Contributors post on LinkedIn, each with their own first finding | Contributors |
| 09:00 | Partners send their newsletters with the sign-up link | Founder |
| 12:00 | First check: sign-ups, bounces, spam complaints | Editor |
| 18:00 | Day review; plan Brief no. 2 | Editor |

If something breaks:
- **The email service fails:** publish the Brief as a story on the site and send it when the service is back.
- **The site is down:** the last good edition keeps being served. Fix it, then revalidate.
- **Spam complaints over 0.3%:** pause sends and check the list source.

## 4. The first 30 days

- **Weekly numbers:** the three in [marketing.md](marketing.md) (new subscribers, open rate, sign-ups per 1,000 visits) and the fixed-cost burn against the lean plan (R$ 10,760 a month, [cfo.md](cfo.md)).
- **Day 7:** Are people opening it? Which items get clicks? Is the pt/en workload sustainable?
- **Day 14:** Is the weekly subscriber growth on track for 1,000 by 31 March? Which channel brings the most?
- **Day 30:** Test 1 against its success line. Run the reader survey ("what would you pay for?") and feed the answers into `/founder-pricing`. Then go or no-go for recruiting the Inner Circle contributors.
