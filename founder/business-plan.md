# High Luxury Journal · Business plan

**Verdict: Not yet**

- ✓ Each member-month earns $36.55 before fixed costs (94% contribution).
- ✗ Year 1 operating LOSS: $218,256.
- ✗ 0 of 30 simulated buyers buy (0%, the bar is 25%).

| key number | |
| --- | ---: |
| Price | $39.00 a member-month |
| Profit margin at plan | 25% per member-month |
| Break-even | 738 member-months a day |
| Year 1 operating profit | $-218,256 |
| Startup spend | $17,000 |
| Cash needed before it pays for itself | $235,256 |
| Startup money earned back | not in year 1 |
| Buyer panel | 0 buy · 30 pass |

## The idea

- What it is: a bilingual (Portuguese and English) daily digital newspaper of the high-luxury world, with a paid membership layer, The Inner Circle.
- Who it is for: readers of high-luxury culture (fine watchmaking, high jewellery, haute couture, art, residences, yachting, aviation, cars, gastronomy, travel, heritage, society). The repository's threat model describes members as "a high-net-worth, highly exposed audience". No narrower segment, geography or reader research is defined yet (open question).
- What it sells, at what price: free public journalism; The Inner Circle membership unlocks full text of members-only stories. Membership is not open. Proposed by the pack (founder to confirm): R$ 39/month or R$ 390/year, founding R$ 290 for year 1 ([pricing.md](pricing.md)); The Morning Brief free for everyone ([offer.md](offer.md)). Advertising and events are not decided.
- Where and how: online at a domain not yet chosen; found through search (NewsArticle structured data, sitemap, RSS) and shareable social cards; delivered as a static/ISR web site in pt and en.
- Budget and constraints: no budget stated (open question). Already built: public site, API, newsroom Studio with MFA, RBAC and audit, launch edition of 15 stories and a 78-entry Heritage Archive. Editorial rule: never invent facts, quotes, sources, people or news; bylines are institutional until real journalists exist. Pending decisions: hosting, CDN, email provider, payment provider (Stripe recommended), media storage and photography licensing, final domain.

## Summary

**Verdict: Not yet.** Two checks fail: year 1 makes an operating loss, and no simulated buyer pays. What has to change comes first, below.

### What has to change, and which skill changes it

1. **Named contributors.** In all three panels (50 simulated buyers, 0 paid), the deciding objection was "no named writers". The founder has to recruit 2 to 4 specialists in watches, jewellery and art before The Inner Circle opens. No skill can do this: it is the founder's decision (see [launch.md](launch.md), week of 11 Jan).
2. **Costs.** The base plan loses R$ 218,256 in year 1. The lean plan (no employed editor, 8 freelance stories a month) needs 295 members to break even, against 738, and needs R$ 67,466 of cash, against R$ 235,256. Re-run `/founder-cfo` once there are real quotes.
3. **Real evidence.** Run Test 1 (the free Morning Brief, from 1 March 2027) and then Test 2 (a paid founding-member pre-sale). They replace the simulated results.

### The business

A bilingual (pt/en) digital newspaper of the high-luxury world, Brazil first, for professionals and collectors in watches, jewellery and art. The free site and the free Morning Brief build the audience. The Inner Circle (R$ 39 a month or R$ 390 a year) sells signed, members-only reporting.

### The three numbers (estimates; see [cfo-sources.md](cfo-sources.md))

- **Margin:** each member-month leaves R$ 36.55 of R$ 39 (94%). At 1,000 members, the profit margin is 25%.
- **Break-even:** 738 paying members on the base plan, 295 on the lean plan.
- **Year 1:** -R$ 218,256 operating (base plan), -R$ 23,856 (lean plan).

### What the board and the panel agreed on, and where they disagreed

- **Both:** the product is well built. The paid offer is undefined, unproven and has no named people. Start narrow, free first, and sell the membership later.
- **Where they disagreed:** the board's Offers lens saw the audience's money as a strength. The panel agrees money isn't the problem (many said R$ 39 is small), but money alone did not buy anything. The board's Monopoly lens doubted a defensible market; the panel did not test that.

### The biggest risk

The contributors are never recruited, so The Inner Circle never opens and the costs keep running. **Plan:** stay on the lean cost plan, launch the free Brief with the editor alone if needed, and do not hire the employed editor until Test 2 works.

### What the founder needs to start

- About **R$ 67,466** for the lean plan in year 1, or R$ 235,256 for the base plan (CFO tool, estimates).
- The first test: the free Morning Brief, 1,000 subscribers by 31 March 2027.

### The one thing to do this week

Pick the 2 to 3 specialists you want as the first contributors, and offer each a paid trial story.

---
The panel is simulated buyers and the numbers are projections built mostly on estimates: real readers and real quotes confirm them. This is not financial, legal or tax advice.

## What the board said

**Vote: 3 fund if, 0 fund, 0 pass. Average score 4.3/10** (Offers 4, Monopoly 4, Product 5).

The board funds the craft and the editorial standard, not yet the business. All three conditions sets point at the same gaps: who pays, for what, and how they arrive.

### Risks raised by more than one member

1. **The Inner Circle is not a defined product** (Offers, Product). "Members-only stories" is something to read, not something a buyer can picture paying for monthly. Without a concrete promise it competes as a commodity against free luxury coverage.
2. **No proof and no named people** (Offers, Monopoly, Product). No named journalists, no readers, no track record, 15 launch stories. Nothing yet tells a stranger it is worth paying for, and nothing stops a funded copycat by month six.
3. **No identified buyer or market** (Offers, Monopoly). "Readers interested in high-luxury culture" is an interest, not a pain, and not a market that can be sized or owned.
4. **No distribution** (Monopoly, Offers). How the first 100 readers and first members arrive, and at what cost, is unknown.
5. **Scope beyond capacity** (Product, implied by Monopoly). A daily paper in 17 sections and two languages with no stated staff or budget risks proving itself thin in the first week.

### Where they disagree

- The Offers lens sees the audience's money as a strength already ("can they pay" likely passes); the Monopoly lens says the audience is unproven and possibly a crowded general market.
- The Product lens scores the engineering craft as a real signal of quality; the Monopoly lens counts it as execution anyone can copy, not a moat.
- The Monopoly lens sees the bilingual Portuguese/English pairing as a possible small market to own; neither other lens relies on it.

### Conditions checklist

- [ ] Name one narrow buyer segment and geography, with an audience size backed by evidence (`/founder-competitors`, `/founder-consumer`).
- [ ] State the specific problem The Inner Circle solves for that buyer, in one sentence (`/founder-offer`).
- [ ] Define The Inner Circle as a concrete stack: what a member receives, how often, and its name (`/founder-offer`).
- [ ] Set a price and a real guarantee, e.g. a refund window (`/founder-pricing`, `/founder-cfo`).
- [ ] Cut launch scope to the sections and rhythm the team can actually keep, and say so to readers (`/founder-ops`).
- [ ] A named plan, with owners, for producing and licensing the content of the first 90 days (`/founder-ops`).
- [ ] State the secret: the reporting, access or point of view only this journal will have, and who delivers it.
- [ ] A distribution plan for the first 100 readers and first members, with cost per reader measured in a real test (`/founder-marketing`, `/founder-launch`).
- [ ] Bring the monthly cost of producing journalism and the cost to acquire a member (`/founder-cfo`).
- [ ] Design and test the whole member journey (first touch, sign-up, payment, welcome, first Morning Brief) before opening membership (`/founder-launch`).
- [ ] Real proof before charging: a free newsletter list with measured open rates, then a paid pre-sale (`/founder-launch`).

### The strongest version the board can see

Not a daily paper of everything luxury, at first. A focused bilingual title that owns one narrow beachhead (a defined Portuguese- and English-speaking readership, sized with evidence), publishing at a rhythm it can keep in the few sections where it has real access, with the Heritage Archive and the Legacy Series as its evergreen, compounding asset. The Morning Brief comes first, free, to build a measured audience; The Inner Circle opens later as a named, concrete membership with a price, a guarantee and a designed journey, sold first in a paid pre-sale to that list. This is narrower than what was pitched, on purpose: the board would fund focus and proof, then expansion.

_The lenses are summaries of published frameworks, not the views of their authors. No market size, competitor or price here is a fact; each is an open question for the skill named._

## The competition

Researched 2026-12-25 from public web search only. **Read this first: no competitor page could be opened in this session.** The network blocked monocle.com, forbes.com.br, eco.sapo.pt, businessoffashion.com and robbreport.com, and the fetch tool refused ft.com and hodinkee.com. Every fact below comes from search-result snippets, with the link to the page the snippet came from. Prices may be out of date. Verify each one on the page before quoting or using it. No competitor, price, rating or review was invented. Where nothing was found, it says "not found".

Raw data: [competitors.csv](competitors.csv).

### 1. Who is there, most direct first

| Name | Type | Channel | Comparable price | What it sells |
| --- | --- | --- | --- | --- |
| [F Luxury magazine](https://www.fluxurymagazine.com/?p=69015) | direct | Portugal, online, **Portuguese with an English version** | not found | luxury magazine site |
| [Fora de Série (ECO)](https://eco.sapo.pt/fora-de-serie/) | direct | Portugal, online, PT | not found | "uma nova casa digital para o luxo e o lifestyle" |
| [Robb Report Brasil](https://www.meioemensagem.com.br/ultimas-noticias/robb-report-volta-a-circular-e-traz-car-of-the-year) | direct | Brazil, print, PT | not found | luxury lifestyle; off newsstands from Jan 2016, then relaunched (article undated) |
| [Robb Report AU/NZ](https://robbreport.com.au/?p=12515) | direct | AU/NZ, EN | A$95/year | luxury lifestyle magazine |
| [Monocle](https://monocle.com/subscribe) | direct | global, EN | US$140/year digital; US$260 premium | affairs, business, culture, design |
| [HTSI (FT)](https://www.businessoffashion.com/articles/media/the-financial-times-how-to-spend-it-gets-a-rebrand/) | direct | global, EN, inside the FT | not sold alone; FT digital £159–319/year ([Press Gazette, Jan 2023](https://pressgazette.co.uk/media-audience-and-business-data/media-business-data/most-expensive-digital-news-subscription/)) | FT's luxury weekend magazine |
| [Hodinkee](https://www.watchesofswitzerland.com/collections/hodinkee) | direct (watches) | global, EN | US$38 per print issue | watch journalism |
| [Turbilhão](https://boutiquedosrelogios.pt/repository/catalogs/pdf/turbilhao_10.pdf) | direct (watches) | Portugal, print, PT | €16 for two issues (2016) | semiannual fine-watchmaking magazine from a watch retailer |
| [Forbes Brasil](https://forbes.com.br/assine/) | indirect | Brazil, PT | R$489,90/year digital | business, with Life/luxury/watch sections |
| [Exame (Luxo)](https://exame.com/noticias-sobre/luxo/53/) | indirect | Brazil, PT | not found | business site, luxury section |
| [NeoFeed](https://neofeed.com.br/noticias-sobre/alta-relojoaria) | indirect | Brazil, PT | not found | business site, fine-watchmaking section |
| [Valor (Eu& Fim de Semana)](https://apps.apple.com/BR/app/id566450663) | indirect | Brazil, PT | R$79,90/month after a R$29,90 3-month promo | business daily + weekend lifestyle magazine |
| [BoF Professional](https://businessoffashion.com/memberships) | indirect | global, EN | shown by location only; 30-day trial | fashion/luxury business membership |
| [Wallpaper*](https://www.isubscribe.co.uk/Wallpaper-Magazine-Subscription.cfm) | indirect | global, EN | £48.49 digital (RRP £65.94) | design and lifestyle |
| [Vogue Brasil via Globo Mais](https://itunes.apple.com/app/id943871531) | indirect | Brazil, PT | not found | bundle of Globo titles |
| [PressReader](https://www.pressreader.com/magazines/m/wallpaper) | substitute | app | US$11.99/month | many magazines in one plan |
| [Free luxury coverage](https://pressgazette.co.uk/media_business/times-may-be-tough-but-luxury-sector-publishing-is-booming/) | substitute | online | free | e.g. The Times moved its luxury section outside the paywall |

Taglines were not copied, because the pages could not be read. Most positioning lines are therefore missing in the CSV.

### 2. Price range for the comparable item (one year of digital access)

Prices are in different currencies, and no exchange rate was applied (none was sourced).

- **Brazil (R$):** lowest R$489,90/year (Forbes Brasil); highest about R$958,80/year (Valor at R$79,90 × 12, computed here, not quoted).
- **International (English):** lowest £48.49 (Wallpaper* via a reseller) and A$95 (Robb Report AU); middle US$140 (Monocle); highest £319 full price (FT, which carries HTSI).
- **Portugal:** no current digital price found for any luxury title.
- **Substitute floor:** US$11.99/month for a multi-title newsstand (PressReader), and free sections.

There are too few points for a real median. `/founder-pricing` should check these on the live pages.

### 3. Positioning map (text)

Axes: **how focused on luxury culture** (a section inside a business title → a dedicated luxury title), and **language reach** (Portuguese only → English only, with bilingual in between).

```
                    dedicated luxury title
                            |
   Turbilhão, Fora de Série |  F Luxury (PT+EN)  |  Robb Report, HTSI, Hodinkee,
   Robb Report Brasil       |                    |  Monocle (broader), Wallpaper*
PT only --------------------+--------------------+-------------------- EN only
   Forbes Brasil, Exame,    |                    |  BoF (business of fashion)
   NeoFeed, Valor Eu&,      |                    |
   Vogue Brasil             |                    |
                            |
                 luxury as a section of a business title
```

The bilingual column is almost empty. F Luxury is the only bilingual title found, and its scope and current status could not be confirmed.

### 4. What their customers complain about

The evidence here is **thin throughout**. No theme reaches three reviews of a single competitor's journalism.

1. **Subscription billing and cancellation friction at Brazilian publishers (thin).** Three Reclame Aqui complaint titles against Editora Globo (Vogue Brasil's publisher):
   - "[Cancelamento de Assinatura e Estorno - Propaganda Enganosa e Dificuldade de Atendimento](https://www.reclameaqui.com.br/editora-globo/cancelamento-de-assinatura-e-estorno-propaganda-enganosa-e-dificuldade-de-atendimento_30aVVUYb89TnmAFn/)"
   - "[Ligações incessantes e preço divergente do site](https://www.reclameaqui.com.br/editora-globo/ligacoes-incessantes-e-preco-divergente-do-site_V_KXUKh194ndaTDO/)"
   - "[Cobrança indevida](https://www.reclameaqui.com.br/editora-globo/cobranca-indevida_ltbCPYbRcebsSnhd/)"

   Forbes Brasil had [8 complaints from 01/06/2026 to 30/11/2026, all answered](https://www.reclameaqui.com.br/compare/forbes-brasil). Their subjects were not visible.
2. **Delivery and service at Monocle (thin).** Its [Trustpilot page](https://nz.trustpilot.com/review/www.monocle.com) shows 3.5/5 from 13 reviews: lost post abroad (resolved), a disputed city ranking and a bag repair. None of these is about the journalism.
3. **Advertorial character (not a review).** Wikipedia's summary says Robb Report "matured into an advertorial" ([Wikiwand](https://wikiwand.com/en/articles/Robb_Report)). This is a description, not a reader complaint, but it bears on trust.

There is no evidence yet on what readers dislike about the content of luxury journalism. That needs reviews and comments that could not be read here, or `/founder-consumer` with real follow-up.

### 5. The gap

There is **a plausible gap, but it is not proven**:

- **What was found:** Portuguese-language luxury coverage is either a section inside a business title (Forbes Brasil, Exame, NeoFeed, Valor), a single-category niche title (Turbilhão, from a watch retailer), or a Portugal-only site (Fora de Série). No stand-alone, multi-category, daily luxury-culture title in Portuguese turned up in these searches, and only one bilingual pt/en title did (F Luxury).
- **Where HLJ could fit:** a dedicated, bilingual pt/en luxury-culture title with visible editorial standards. Those standards are corrections, retractions, no invented facts and institutional bylines, and they contrast with the advertorial reputation noted above. The Heritage Archive and an easy, transparent subscription would sit on top, the second because of the Brazilian billing complaints (thin).
- **What would disprove it:** if F Luxury, Robb Report Brasil or Fora de Série already deliver this well, the gap shrinks to execution. Their current pages must be read before relying on it.

### 6. The threat

- **Fastest to copy:** Forbes Brasil, Exame and NeoFeed. They already run luxury and watch sections and have subscribers, payment systems and an ad sales team. A dedicated vertical or a newsletter would be a small step for them.
- **In Portugal:** ECO's Fora de Série already calls itself a digital home for luxury and sits inside a news group with a premium subscription.
- **On the bilingual angle:** F Luxury already has an English version, so being bilingual alone is not a moat.
- **International:** Robb Report runs local editions under licence (Brazil, Australia, Singapore). A stronger Brazilian or Portuguese relaunch would compete head on.

### Open questions for the next skills

- The live prices, taglines and paywall terms of every row (`/founder-pricing`).
- What readers dislike about current luxury coverage, in their own words (`/founder-consumer`, then real interviews).
- The audience sizes of these titles (not public in these searches).

## The buyer panel

**0 buy · 30 pass** (0% buy) out of 30 simulated buyers. Seed 645916, so the same cards can be dealt again.

70 of 100 buyers have no valid answer and are left out: P031 (missing), P032 (missing), P033 (missing), P034 (missing), P035 (missing), P036 (missing), P037 (missing), P038 (missing), P039 (missing), P040 (missing).

These are simulated buyers, not customers. Use this to find objections and weak spots, then confirm the big ones with real people before you spend.

### By segment

| group | buyers | buy rate |
| --- | ---: | ---: |
| Affluent professional (income in R$) | 14 | 0% |
| High-net-worth executive or business owner (income in R$) | 9 | 0% |
| Luxury-industry professional: brand, retail, PR, design (income in R$) | 5 | 0%  (thin) |
| Aspirational enthusiast (income in R$) | 2 | 0%  (thin) |

### By buying behaviour

| group | buyers | buy rate |
| --- | ---: | ---: |
| Free-content reader | 8 | 0% |
| Professional need | 5 | 0%  (thin) |
| Already pays for a business title | 7 | 0%  (thin) |
| Cautious with subscriptions | 3 | 0%  (thin) |
| Print and magazine loyalist | 4 | 0%  (thin) |
| Collector or specialist | 3 | 0%  (thin) |

### By income

| group | buyers | buy rate |
| --- | ---: | ---: |
| $770,000 and up | 10 | 0% |
| under $494,000 | 10 | 0% |
| $494,000 to $770,000 | 10 | 0% |

### Why they pass

| reason | buyers | in their words |
| --- | ---: | --- |
| habit | 17 | "I already get luxury news for free on Instagram and brand sites, and I skim it on my phone before work. R$ 39 wouldn't hurt, but I've never paid for this kind of reading and I don't see yet what I'd be missing." (P001) · "I already pay for a business title and read its luxury section, and most of your stories are free anyway. I won't add a second subscription for members-only pieces with no named writers from a journal I've never seen." (P005) |
| trust | 10 | "R$ 39 is nothing to me, but I don't pay for a new title with no named writers. Most stories are free, so I'd read those on a Saturday and see whether it earns more." (P002) · "I read this for work, so I need to know who is reporting and that there is something new every week. A new title with no named writers hasn't shown me either yet, and I'd read the free stories first." (P004) |
| need | 2 | "R$ 39 is nothing for me, but I need launches, people moves and market news before the meeting, and nothing here shows me I'd get that sooner or better than what I already read. Most stories are free, so I'd skim those on my phone first and see." (P003) · "I already pay for a business magazine that covers luxury, and most of this is free anyway. I'd read the free stories and the Heritage Archive before paying for members-only texts I haven't seen." (P010) |
| quality | 1 | "R$ 39 is nothing to me, but I already go deep with specialist titles in English and forums, and a broad journal with no named writers doesn't show me it knows my subject better than they do. I'd read the free stories and see." (P021) |

### Why they buy

| reason | buyers | in their words |
| --- | ---: | --- |

### What would flip a no

- Reading a few free stories over some weeks and finding reporting and analysis, signed by people with real standing in watches, jewellery and art, that I can't get from brands or Instagram.
- Named journalists with a track record, plus a clear public policy that labels anything brands pay for, including trips and gifts.
- A few weeks of seeing a steady flow of timely launches, appointments and market moves, especially on Brazil, with members-only analysis I can't find elsewhere.
- A month or two of free reading showing several new stories every week, with exclusive reporting on launches, people and market moves signed by named journalists.
- Named, respected writers with original reporting and access in the members-only stories, which I could judge from a few free samples over some weeks.
- A few weeks of free reading showing a steady flow of new, original members-only stories every week, signed by writers who clearly know watches and jewellery and have access I can't get elsewhere.
- Named editors and writers with a track record I can check in the luxury world, signing the members-only stories.
- Respected, named journalists and editors publishing members-only reporting and access that I couldn't find in my magazines or on Instagram.
- Seeing several exclusive, deeply reported stories signed by writers who are recognised authorities in watchmaking and art, with access and information I can't find in my current publication or from the brands.
- Named journalists with real credentials publishing exclusive, in-depth watch and fashion reporting that my business magazine doesn't have, proven over some weeks of reading for free.
- Signed, exclusive reporting from recognised writers with real access to the maisons, collectors and auctions, especially on the Brazilian scene, that I can't find in the English titles.
- A few months of reading members-only pieces by named, recognised journalists that openly disclose brand relationships and give me real reporting I can't find on Instagram or free sites.

30 buyers gave all four price answers. Run founder-pricing's van_westendorp.py on the answers folder.

## Pricing

All prices in R$. The price answers come from **simulated buyers**: they choose what to test and prove nothing. Real buyers decide.

### 1. The price: R$ 39 a month or R$ 390 a year

- **Buyers' range:** on the v1 panel (30 answers, [pricing-curve.md](pricing-curve.md)) the acceptable range is R$ 15 to R$ 70. The point of balance (IPP) is about R$ 29. R$ 39 sits inside the range, above the balance point. The v2 panel (10 answers) gives almost the same range, R$ 12 to R$ 69.
- **Competitors** ([competitors.md](competitors.md), search snippets still to be verified): Forbes Brasil digital costs R$ 489.90 a year. Valor costs R$ 79.90 a month after its promotion. International titles run from about £48 to £319 a year. At R$ 390 a year, The Inner Circle costs a little less than Forbes Brasil digital and far less than Valor.
- **Margin (CFO tool):** at R$ 39, each member-month leaves R$ 36.55 and break-even is 738 members on the base cost plan, or 295 on the lean plan. At R$ 29, break-even rises to 1,015 members and the margin at plan goes negative. **Do not go below R$ 39.** R$ 49 lowers break-even to 579 and is still inside the range.
- **Price is not what blocks sales.** In all three panels, many buyers called R$ 39 small. Changing the price will not fix a 0% buy rate. What will is in [offer.md](offer.md).

### 2. The ladder

| Rung | Price | What it includes | Reason to step up |
| --- | --- | --- | --- |
| Free | R$ 0 | the site, the free stories, the Heritage Archive and The Morning Brief (weekday email) | builds the habit and the audience; 8 of 10 v3 buyers would take it |
| The Inner Circle | R$ 39/month or R$ 390/year (two months free) | members-only reporting signed by named specialists, at least three new stories a week | the reporting nobody else has |
| Inner Circle for teams | **to be priced after the first sales**, for 5 seats or more | the same, for brands, retailers, PR firms and family offices | the "professional need" buyers said "ask my company to pay"; no number until real demand is seen |

### 3. The opening offer

**Founding members: R$ 290 for the first year**, during the first 30 days after The Inner Circle opens. After that the annual price is R$ 390. The date is real and announced in advance, and the offer is not repeated, so buyers are not trained to wait for discounts. No "was R$ X" anchor: R$ 390 is the real price from day one.

### 4. What to test with real buyers

Run it as a paid pre-sale to the Morning Brief list once the contributors are named (see [launch.md](launch.md)):

- **A:** R$ 39/month, R$ 390/year, founding R$ 290.
- **B:** R$ 49/month, R$ 490/year, founding R$ 390.

Split the list at random and send each half one version. Measure the share of the list that pays and the revenue per 1,000 subscribers. Keep B if its revenue per 1,000 is higher, even with fewer sign-ups.

### 5. The panel's price objections, verbatim (research, not quotes for ads)

- "R$ 39 wouldn't hurt, but I've never paid for this kind of reading and I don't see yet what I'd be missing." (v1 P001)
- "R$ 39 is nothing to me, but I don't pay for a new title with no named writers." (v1 P002)
- "R$39 is not the problem; finding time to read it and knowing it is worth it are." (v3 P003)

The message for marketing: answer "what would I miss" and "who writes it", not the price.

## The offer

Method: the Offers lens ([lenses.md](../.claude/skills/founder-board/lenses.md)), a summary of a published framework, not its author's words.

### 1. The problem list (in the buyers' words where possible; sources: panels v1 to v3 and competitors)

Before buying:
1. "Who writes this? I don't see any names I know."
2. Is it independent journalism or paid brand content?
3. I already get luxury news free on Instagram and brand sites.
4. I already pay for a business title with a luxury section.
5. I read the best coverage in English anyway.
6. A new title: will there be enough new material every week?
7. I can't judge members-only stories I have never read.
8. Brazilian subscriptions are hard to cancel and bill without warning (Reclame Aqui complaints against Editora Globo, thin evidence).
9. I don't want to hand my card over for a trial.
10. I need launches, appointments and market moves before my meeting.
11. My company should pay, not me.
12. The membership isn't even open yet.

During:
13. I don't have time to read long pieces.
14. I want my category (watches, art), not all of luxury.
15. I like print, the object and the name on the cover.

After:
16. Will it still be publishing in six months?
17. What if the quality drops?
18. Will they sell my data? (A high-net-worth audience: the threat model calls member data "very high" sensitivity.)

### 2. Solutions, scored (value to the buyer 1-5, cost to deliver 1-5; costs from [numbers.json](numbers.json))

| # | Solution | Answers | Value | Cost | Keep |
| --- | --- | --- | ---: | ---: | --- |
| a | **Named specialist contributors**, announced before membership opens | 1, 2, 16 | 5 | 4 (freelance budget R$ 6,400 to 9,600 a month) | yes: nothing sells without it |
| b | **The Morning Brief, free**: a weekday email of launches, appointments and market moves, Brazil first | 3, 6, 7, 10, 13 | 5 | 2 (one editor's hour a day plus about US$ 20 a month for the email service) | yes |
| c | Members-only stories shown in full in the Brief for the first weeks | 7 | 4 | 1 | yes |
| d | At least three new members-only stories a week, stated and kept | 6, 17 | 4 | inside a | yes |
| e | Published policy: no paid brand content, disclosure of trips, loans and gifts, public corrections | 2 | 4 | 1 | yes |
| f | 30 days free without a card | 9, 7 | 3 | 1 | yes |
| g | Full refund within 30 days of paying, and one-click online cancellation | 8, 17 | 4 | 1 (at a 5% claim rate on R$ 390, about R$ 20 per 1,000 R$ of sales; estimate) | yes |
| h | Category focus: watches, jewellery, art and the business of the maisons at launch, not 17 sections | 14, 6 | 4 | lowers cost | yes |
| i | Team plan for companies | 11 | 3 | 1 | later, priced after the first real demand |
| j | Data promise: no sale or sharing of member data, minimal data collected | 18 | 3 | 1 | yes |
| k | Print edition | 15 | 2 | 5 | no: too expensive now |
| l | English-language exclusives | 5 | 2 | 3 | no: the Brazil angle is the gap, English is the substitute |

### 3. The stack

- **Name:** "The Inner Circle, by High Luxury Journal".
- **The core** (as an outcome): know first, and in depth, what is happening in Brazil's watch, jewellery and art world, reported and signed by specialists with access.
- **Bonuses:** (1) The Morning Brief, free for everyone and a members' edition with more; (2) the Heritage Archive; (3) the published independence policy.
- **The guarantee:** 30 days free with no card; after paying, a full refund within 30 days; one-click online cancellation.
- **Urgency:** the founding-member price of R$ 290 for the first year, for 30 days after opening. It is real, dated and announced in advance. There is no scarcity claim.
- **A decision for the founder:** the current Inner Circle page lists "The Morning Brief" as a members' benefit (`apps/web/lib/pages.ts`). This offer makes the Brief free. I did not change the site: the founder chooses.

### 4. The value equation (1 to 10, before → after)

| Element | Before (pitch v1) | After (this stack) | Moved by |
| --- | ---: | ---: | --- |
| Dream outcome | 4 | 7 | a clear outcome (first, in depth, Brazil) instead of "full text of members-only stories" |
| Perceived likelihood | 2 | 6 **only once contributors are named** (3 until then) | named specialists (a), the independence policy (e), samples (c), three stories a week (d) |
| Time to value | 5 | 8 | the Morning Brief every weekday (b) |
| Effort and sacrifice | 5 | 8 | no card for the trial (f), refund and easy cancellation (g) |

### 5. Re-test (panel v3, 10 simulated buyers, same seed)

| Pitch | Buy | Would take the free Morning Brief |
| --- | ---: | ---: |
| v1 ([pitch-v1.md](pitch-v1.md)) | 0 of 30 | not offered |
| v2 ([pitch-v2.md](pitch-v2.md)) | 0 of 10 | not offered |
| v3 ([pitch.md](pitch.md)) | 0 of 10 | **8 of 10** say they would sign up |

**What moved:** the free Morning Brief turns a flat no into a first step. 8 of 10 would sign up, for example: "I'd sign up for the free Morning Brief, because launches, appointments and market moves are what I need for work" (v3 P001, research, not a quote). **What did not move:** paying. The objection is the same in all three panels: no named writers and nothing to read yet. The offer cannot fix this alone. The founder has to recruit the contributors. Until then, the business is the free Brief and the site, and the paid membership waits.

## The numbers

**Read first:** almost every input is an estimate (see [cfo-sources.md](cfo-sources.md)). In this model, the tool's "a day" means **paying members** (`days_per_month` = 1). This is not financial, tax or legal advice: an accountant should check the company structure, payroll costs and tax (Brazilian service taxes apply on top of these prices) before money moves.

- **The margin:** each member-month leaves R$ 36.55 of R$ 39 (94%). With 1,000 members the margin is 25%. Break-even is **738 paying members**.
- **The line to watch: fixed costs, mainly the newsroom.** The volume ramp matters too: at 80% volume the margin at plan falls from 25% to 7%. But cost is the line the founder controls. A lean version (no employed editor: the founder edits, 8 freelance stories a month, R$ 1,000 photography, R$ 2,000 marketing) cuts fixed costs from R$ 26,960 to R$ 10,760 a month. That lowers break-even from 738 to **295 members**, and year 1 goes from -R$ 218,256 to -R$ 23,856 (what-if run on a copy of the file).
- **Cash:** the base plan needs **R$ 235,256** before it pays for itself; it does not earn back the startup spend in year 1. The lean version needs **R$ 67,466**.
- **Three ways to improve the margin (tool what-ifs):**
  1. Price R$ 49 instead of R$ 39: break-even drops from 738 to 579 members and year 1 improves by R$ 28,800 (-R$ 189,456). Still inside the simulated acceptable range.
  2. Lean newsroom (above): break-even 295 members.
  3. Annual plan (R$ 390 a year, paid up front): it brings cash forward and lowers card fees per month. It is not modelled separately here.
  Going down to R$ 29 makes things worse: break-even rises to 1,015 members and the margin at plan turns negative (-1%).
- **The board's money conditions** ([board.md](board.md)): price set (R$ 39 test): partly. Cost of journalism stated: as an estimate only. Cost to acquire a member: unknown until the newsletter test runs (see [marketing.md](marketing.md)). **Not met yet.**

## Unit economics: High Luxury Journal: The Inner Circle membership (all values in R$; most are estimates, see cfo-sources.md)

Every number below comes from the input file. Nothing is looked up or guessed.

### One member-month

| line | per member-month |
| --- | ---: |
| Price | $39.00 |
| Card processing (3.99% + R$ 0.39, third-party reading of Stripe Brazil, unverified) | -$1.95 |
| Email, hosting and database usage per member (estimate) | -$0.50 |
| **Contribution** (what each member-month leaves to pay the fixed costs) | **$36.55** (94%) |

### The margin that matters

Fixed costs: $26,960 a month (Editor, employed, salary plus payroll charges (estimate) $11,000, Freelance contributors: 12 signed stories a month at R$ 800 (estimate) $9,600, Photography licensing (estimate) $2,000, Hosting, email and database (about US$ 65 a month, estimate in R$) $360, Accountant (estimate) $800, Software and domain (estimate) $200, Ongoing marketing (estimate) $3,000).

- **Break-even: 738 member-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (1,000 a day): **25%** of every sale, after every cost.

### Year 1, month by month

| month | member-months a day | revenue | profit | cumulative (after $17,000 startup) |
| ---: | ---: | ---: | ---: | ---: |
| 1 | 0 | $0 | -$26,960 | -$43,960 |
| 2 | 0 | $0 | -$26,960 | -$70,920 |
| 3 | 0 | $0 | -$26,960 | -$97,880 |
| 4 | 80 | $3,120 | -$24,036 | -$121,916 |
| 5 | 140 | $5,460 | -$21,843 | -$143,759 |
| 6 | 200 | $7,800 | -$19,650 | -$163,409 |
| 7 | 260 | $10,140 | -$17,457 | -$180,866 |
| 8 | 320 | $12,480 | -$15,264 | -$196,130 |
| 9 | 380 | $14,820 | -$13,071 | -$209,201 |
| 10 | 440 | $17,160 | -$10,878 | -$220,079 |
| 11 | 500 | $19,500 | -$8,685 | -$228,764 |
| 12 | 560 | $21,840 | -$6,492 | -$235,256 |

- **Year 1 operating profit: -$218,256** on $112,320 of revenue.
- After the $17,000 startup spend: -$235,256.
- Startup money earned back: not within year 1.
- Cash you need before it pays for itself: **$235,256**.

### What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 25% | 738 | -$218,256 |
| Price -10% | 16% | 826 | -$229,488 |
| Volume -20% | 7% | 738 | -$239,309 |
| Unit costs +15% | 24% | 746 | -$219,314 |

### Red flags

- Year 1 loses money on operations (-$218,256).
- The startup spend is not earned back within year 1.

## Marketing

Built from the panels (simulated buyers: research, not customer quotes), [competitors.md](competitors.md), [offer.md](offer.md), [pricing.md](pricing.md) and [numbers.json](numbers.json). **No panel quote may appear in an ad or on the site.**

### 1. The first audience

No segment bought in any panel (0 of 50), so nobody is a proven paying audience yet. The free-Brief signal is the best guide. In panel v3, 8 of 10 would sign up for the Morning Brief, and the most specific reasons came from buyers who read **for work** (launches, appointments, market moves) and from **collectors and specialists**. First audience: Brazilian professionals and collectors in watches, jewellery and art who need to know first.

### 2. Positioning

1. For Brazilian professionals and collectors in watches, jewellery and art, who need launches, people and market moves before their meeting, High Luxury Journal is the bilingual daily briefing that reports the Brazilian side of the luxury world first, unlike business titles where luxury is a side section.
2. For readers who already follow luxury on Instagram and brand sites, who can't tell news from promotion, High Luxury Journal is the independent luxury newspaper that discloses every brand trip, loan and gift, unlike brand-led coverage.
3. For Portuguese-speaking readers of English luxury titles, High Luxury Journal is the one that covers their own market, in their language and in English.

**Recommended: 1.** Evidence: the "need it for work" reason recurs in v3 (P001, P003), the competitor map shows luxury in Portuguese mostly as a section inside business titles, and the Brazil angle is what buyers asked for in "what would flip a no". Version 2 becomes the proof point (the policy), not the headline.

### 3. Channels

| Channel | Why it fits | Rough cost | How we will know |
| --- | --- | --- | --- |
| **The Morning Brief sign-up on the site** (every story ends with it) | the site already has SEO for news, RSS and share cards | R$ 0 plus the email service, about US$ 20 a month | sign-ups per 1,000 visits |
| **LinkedIn**: the editor and contributors post one finding a day | professionals read it at work; named people are the product | R$ 0, time only | profile visits and Brief sign-ups from LinkedIn (UTM links) |
| **Partnerships with watch, jewellery and art events and associations in Brazil** (collector clubs, fairs, auction previews) | collectors gather there | R$ 0 to 1,500 a month (estimate) | sign-ups by partner code |

**Not now:** paid social (no proof yet of what converts, and the budget is R$ 3,000 a month), influencers (they clash with the independence promise), print (cost) and TikTok (wrong audience for this offer).

### 4. The 30-day campaign (launch of the free Morning Brief, **Monday 1 March 2027**, a target date to confirm)

The Inner Circle does **not** open in this campaign. It opens only when its contributors are named (see [launch.md](launch.md)).

| Dates | Channel | What goes out |
| --- | --- | --- |
| 15–19 Feb | LinkedIn, site | Announce the contributors by name (only once contracts are signed), one a day, each with what they will cover |
| 22–26 Feb | LinkedIn, partners | One sample Brief a day, shared publicly; open the sign-up |
| 27–28 Feb | site | The independence policy published as a page |
| 1 Mar (launch) | email, LinkedIn, partners | Brief no. 1; "the first issue is out" post by each contributor |
| 2–6 Mar | email | One Brief every weekday; each ends with "forward to a colleague" |
| 7 Mar | LinkedIn | Week-one recap: the three stories readers opened most (real numbers only) |
| 8–13 Mar | email, partners | Brief daily; partner newsletters carry a sign-up link |
| 14 Mar | LinkedIn | A behind-the-scenes post: how a story was checked before publication |
| 15–17 Mar | email | Brief daily; survey: "what would you pay for?" (real answers for pricing) |

When there is nothing new: the making of a story, a Heritage Archive milestone of the week, a correction explained.

#### Ten hooks (each answers a panel objection)

1. "Who writes this?" → "Signed by [name], [what they cover]." (only with real names)
2. "Paid content?" → "No brand pays for a story here. Every trip, loan or gift is disclosed."
3. "I get it free on Instagram" → "What the brands don't post: the market, the people, the numbers."
4. "I already pay for a business title" → "The luxury desk your business magazine doesn't have."
5. "Will there be enough?" → "Every weekday at 7am. Five minutes."
6. "I read it in English" → "Brazil first. Also in English."
7. "Hard to cancel" → "No card to start. One click to leave."
8. "I need it for my meeting" → "Launches, appointments and market moves before 8am."
9. "I can't judge it" → "Read the first month of the Brief. Then decide."
10. "Will it last?" → "Corrections in public. Since day one."

### 5. Budget and numbers

- **Budget:** R$ 3,000 a month (CFO estimate). Split: R$ 1,500 partnerships, R$ 1,000 design and production of share assets, R$ 500 tools and tests.
- **The most to pay for one paying member:** contribution R$ 36.55 a month (CFO). If a member stays 12 months (an **assumption**: there is no retention data), that is R$ 438.60. To keep a 3:1 return, spend at most **about R$ 146 per paying member**. Per free subscriber, the cap depends on the share who later pay. That is unknown until the pre-sale; at an assumed 3%, it is about R$ 4.40 per subscriber.
- **Three numbers to watch weekly:**
  1. New Brief subscribers. Change something if fewer than 100 a week after week 2 (an assumption to revisit).
  2. Open rate. Look at subject lines and timing if it is under 40%.
  3. Sign-ups per 1,000 site visits. Move the sign-up box if it is under 10.

## Brand

**The name already exists and is in use** on the site, the API and the docs. The positioning (marketing.md, version 1) fits it, so this skill does **not** propose a rename. Swapping the name would be an unrequested change to the founder's work. The ten-name exercise is skipped for that reason. Only the checks below apply.

### 1. Name checks (the founder must complete them; I can only point to public registers)

- **Trademark, Brazil:** search INPI ([busca.inpi.gov.br](https://busca.inpi.gov.br/pePI/)) for "High Luxury Journal" and "Inner Circle" in Nice **class 41** (publishing, online journals, education/entertainment), **class 16** (printed publications) and **class 35** (advertising, subscription services). "Inner Circle" is a common phrase and may already be registered by others.
- **Trademark, Portugal/EU:** [INPI Portugal](https://inpi.justica.gov.pt/) and [EUIPO](https://euipo.europa.eu/eSearch/), same classes.
- **Domains:** `highluxuryjournal.com` and `.com.br` **could not be checked**, because this session cannot reach the registries. Check at [registro.br](https://registro.br/) and any .com registrar. The site expects the final domain in `NEXT_PUBLIC_SITE_URL`.
- **Handles:** Instagram, LinkedIn (a company page matters most for marketing.md), X and YouTube. These were not checked.
- **Confusion:** no competitor in [competitors.md](competitors.md) uses a close name. "F Luxury" and "Robb Report" are distinct.

A trademark lawyer confirms any of this. Nothing is registered until the founder files it. This is not legal advice.

### 2. Voice and promise

- **The promise:** "Reported, signed and disclosed, every time."
- **The existing tagline stays:** "Uma crônica diária do extraordinário / A daily chronicle of the extraordinary" (`apps/web/lib/dictionary.ts`). Two options for the Morning Brief:
  - "O luxo, antes das 8h. / Luxury, before 8am."
  - "O mercado do luxo, assinado. / The luxury market, signed."
- **The voice: precise, discreet, independent.**
  - Precise: do give figures, names and dates; don't use superlatives.
  - Discreet: do let the object speak; don't flaunt wealth or prices.
  - Independent: do disclose every brand relationship; don't echo press-release phrasing.
- **Before/after (pitch line 1):**
  - Before: "a digital newspaper of the high-luxury world in Portuguese and English, with a focus on Brazil"
  - After: "What is happening in Brazil's watch, jewellery and art world, reported first and signed, in Portuguese and English."

### 3. The look (already built; kept)

The design system already exists in `apps/web/styles/tokens.css`, and the brief keeps it. Contrast ratios were computed here:

| Colour | Hex | Job | Contrast |
| --- | --- | --- | --- |
| Obsidian | #0c0c0d | text on light; dark surfaces | 17.6:1 on ivory (AAA) |
| Ivory | #f6f3eb | light surface | n/a |
| Champagne | #bca478 | accent on dark | 8.1:1 on obsidian (AA); **2.2:1 on ivory: never use for text on ivory** |
| Champagne deep | #6b5630 | accent text on ivory | 6.3:1 on ivory (AA) |

- **Type (already in the code, open licences, from Fontsource):** Cormorant Garamond (display), Newsreader (text), Inter (UI).
- **Logo brief:** a wordmark in Cormorant Garamond, with a monogram "HLJ" for the 32 px icon (`apps/web/app/icon.svg` exists). It must read in one colour on obsidian and on ivory, and at email-header size. Avoid crowns, diamonds and gold gradients: they are clichés, and too close to brand advertising. Any image-tool concepts are concepts only.
- **The first five touchpoints:**
  1. The front page: the Brief sign-up above the fold on mobile.
  2. The Morning Brief header: the wordmark, the date and "5 minutes".
  3. The sign-up confirmation: double opt-in, as already decided in `docs/architecture.md`, with a line on what we never do with data.
  4. The first LinkedIn post: a contributor's name and their first finding.
  5. The reply to the first complaint: within 24 hours, signed, and linked to the corrections page if it is a factual error.

## Operations

The product is a newsroom, so the daily cycle is editorial. Prices are from [cfo-sources.md](cfo-sources.md). Anything marked "quote" must be asked for.

### 1. The daily cycle (weekdays; ★ = the reader sees it)

1. 06:00 Editor scans overnight wires, brand releases, auction results and contributors' notes.
2. 06:30 Writes and checks The Morning Brief: sources, figures, disclosure lines.
3. ★ 07:00 The Brief goes out. Double opt-in list only.
4. 08:00 to 12:00 Edits contributors' stories in the Studio (draft → review → approval; MFA is required to publish).
5. ★ 12:00 to 18:00 Scheduled publications. Each one triggers the signed revalidation webhook, and the site updates without a rebuild.
6. ★ Any time: corrections and retractions via the Studio's workflow (audited).
7. 17:00 Replies to reader email (target: 24 hours).
8. 18:00 Plans tomorrow's Brief; checks the audit log weekly.

### 2. Suppliers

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

### 3. People

| Role | Phase 1 (free Brief, months 1–3) | Phase 2 (Inner Circle open) |
| --- | --- | --- |
| Editor (the founder, or an employed editor) | Mon–Fri 06:00–15:00: Brief, editing, publishing | same, plus member email |
| Contributors | 2 to 3 specialists, 1 story a week each | 3 to 4 specialists, at least 3 members-only stories a week in total |
| Photo editor / licensing | the editor, part-time | freelance as needed |
| Developer | on call for the existing stack | on call; adds payments and member accounts |

Wage assumption: the CFO model's R$ 11,000/month for an employed editor including charges is an **estimate**. Payroll charges in Brazil vary with the regime, so confirm with the accountant. The journalists' union agreement sets the floor ([SJSP CCT 2026](https://sjsp.org.br/wp-content/uploads/2026/03/02.03.2026_-_CCT-2026_-_assinada_Jornalistas-v2.pdf)).

### 4. Routines (one page each)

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

### 5. Tools (the stack is already built)

- **Already built:** the site (Next.js), the API and database, and the Studio with RBAC, MFA and audit.
- **To add:** an email service (Resend or SES), a payments provider (only for Phase 2) and bookkeeping software (the accountant's choice).
- **Analytics:** privacy-respecting, with no personal data. The threat model treats member data as very high sensitivity.

### 6. Licences, registration and rules (confirm each with an accountant or lawyer; not legal advice)

- **Company registration (CNPJ)** and the tax regime, through the accountant.
- **Consumer protection:** the CDC gives buyers 7 days to withdraw from online purchases ([CDC, art. 49](https://www.planalto.gov.br/ccivil_03/leis/l8078compilado.htm)). The 30-day refund offered here goes beyond that.
- **Data protection:** comply with the LGPD ([ANPD](https://www.gov.br/anpd/)) for subscriber and member data, including consent for the Brief and a privacy notice.
- **Email marketing:** double opt-in, an unsubscribe link in every email and an identified sender.
- **Trademark:** see [brand.md](brand.md).

### 7. Risk register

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

## Launch plan

Target dates are defaults chosen here (today is 26 Dec 2026). Move them if the founder's calendar differs. **Owner:** "Founder" means the founder or whoever they assign.

### 1. Test before spending: two real tests, in order

**Test 1 — the free Morning Brief (no money asked).**
- **Success line:** 1,000 confirmed subscribers and an open rate of 40% or more by 31 March 2027, four weeks after launch. These are assumptions to revisit, not benchmarks.
- **Compare:** 8 of 10 simulated buyers said they would sign up. If the real share of visitors who sign up is far lower, go back to `/founder-offer` and `/founder-marketing` before Test 2.

**Test 2 — the founding-member pre-sale (real money).**
- **When:** 30 days after the contributors are named and the Brief has run for at least 8 weeks (from May 2027).
- **What:** R$ 290 for the first year, paid up front, with prices A/B as in [pricing.md](pricing.md). Refund within 30 days.
- **Success line:** 3% of the list pays within 30 days (30 members per 1,000 subscribers). This is an assumption.
- **Compare:** the panel's 0% on paid membership. If real buyers beat it, good. If the result falls well short of 3%, **do not hire the employed editor** and keep the lean cost plan.

### 2. The countdown (from 4 January 2027)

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

### 3. Launch day run sheet (Monday 1 March 2027)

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

### 4. The first 30 days

- **Weekly numbers:** the three in [marketing.md](marketing.md) (new subscribers, open rate, sign-ups per 1,000 visits) and the fixed-cost burn against the lean plan (R$ 10,760 a month, [cfo.md](cfo.md)).
- **Day 7:** Are people opening it? Which items get clicks? Is the pt/en workload sustainable?
- **Day 14:** Is the weekly subscriber growth on track for 1,000 by 31 March? Which channel brings the most?
- **Day 30:** Test 1 against its success line. Run the reader survey ("what would you pay for?") and feed the answers into `/founder-pricing`. Then go or no-go for recruiting the Inner Circle contributors.

_The panel is simulated buyers and the numbers are projections from your inputs. Confirm demand with real customers and costs with real quotes before you spend. Not financial, legal or tax advice._
