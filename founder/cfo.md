# CFO note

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

# Unit economics: High Luxury Journal: The Inner Circle membership (all values in R$; most are estimates, see cfo-sources.md)

Every number below comes from the input file. Nothing is looked up or guessed.

## One member-month

| line | per member-month |
| --- | ---: |
| Price | $39.00 |
| Card processing (3.99% + R$ 0.39, third-party reading of Stripe Brazil, unverified) | -$1.95 |
| Email, hosting and database usage per member (estimate) | -$0.50 |
| **Contribution** (what each member-month leaves to pay the fixed costs) | **$36.55** (94%) |

## The margin that matters

Fixed costs: $26,960 a month (Editor, employed, salary plus payroll charges (estimate) $11,000, Freelance contributors: 12 signed stories a month at R$ 800 (estimate) $9,600, Photography licensing (estimate) $2,000, Hosting, email and database (about US$ 65 a month, estimate in R$) $360, Accountant (estimate) $800, Software and domain (estimate) $200, Ongoing marketing (estimate) $3,000).

- **Break-even: 738 member-months a day.** Below that you lose money every month.
- **Profit margin at your plan** (1,000 a day): **25%** of every sale, after every cost.

## Year 1, month by month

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

## What if

| scenario | margin at plan | break-even a day | year 1 profit |
| --- | ---: | ---: | ---: |
| Base plan | 25% | 738 | -$218,256 |
| Price -10% | 16% | 826 | -$229,488 |
| Volume -20% | 7% | 738 | -$239,309 |
| Unit costs +15% | 24% | 746 | -$219,314 |

## Red flags

- Year 1 loses money on operations (-$218,256).
- The startup spend is not earned back within year 1.
