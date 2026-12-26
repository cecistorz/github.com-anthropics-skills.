# Sources for numbers.json

All values are in R$. **Almost every number is an estimate** because the project has no quotes, payroll decisions or budget yet. Replace each one with a real quote before money moves.

| Input | Value | Source or reasoning |
| --- | ---: | --- |
| Price | 39/month | Test price from the consumer panel, inside the simulated acceptable range of R$ 15 to 70 ([pricing-curve.md](pricing-curve.md)) |
| Card processing | 1.95 per member-month | 3.99% + R$ 0.39 per domestic card, as read by a third party ([Sellfy calculator](https://sellfy.com/pt/ferramentas/calculadora-de-taxas-do-stripe/)). Not verified on [Stripe's Brazil pricing page](https://stripe.com/br/payments/pricing), which could not be opened |
| Email, hosting and DB per member | 0.50 | Estimate |
| Editor, employed | 11,000/month | Estimate. A market salary survey puts the average journalist floor at about R$ 6,220 ([Salário Brasil](https://www.salario.com.br/profissao/jornalista-cbo-261125)); the rest is an assumed allowance for payroll charges. The signed 2026 agreement of the São Paulo journalists' union ([SJSP CCT 2026](https://sjsp.org.br/wp-content/uploads/2026/03/02.03.2026_-_CCT-2026_-_assinada_Jornalistas-v2.pdf)) sets the legal floor; its value could not be read |
| Freelance contributors | 9,600/month | Estimate: 12 signed stories at R$ 800. No current freelance rate table was found; ask the union or the contributors themselves |
| Photography licensing | 2,000/month | Estimate |
| Hosting, email, database | 360/month | About US$ 65: Vercel Pro US$ 20 ([Vercel docs](https://vercel.com/docs/plans/pro-plan)), Resend Pro US$ 20 ([Orb capture](https://www.withorb.com/pricing-atlas/resend)), managed PostgreSQL about US$ 25 (estimate). The R$ conversion is an estimate |
| Accountant | 800/month | Estimate |
| Software and domain | 200/month | Estimate |
| Ongoing marketing | 3,000/month | Estimate |
| Startup items | 17,000 | Estimates: legal setup 3,000; trademark filing 1,000; brand identity 8,000; launch marketing 5,000. The site, API and Studio are already built and cost nothing here |
| Ramp | 0 members in months 1 to 3, then 80 to 560 | Estimate. Membership stays closed for three months while the free site and newsletter build an audience, as the board and the panel recommend. The panel's 0% buy rate on the current pitch means this ramp **depends on the changes in [offer.md](offer.md)**. It is not supported by any evidence yet |
| Plan | 1,000 paying members | Estimate, to show the margin at a mature size |

`days_per_month` is set to 1, so the tool's "a day" means **members** in this model.
