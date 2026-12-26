# Offer: The Inner Circle

Method: the Offers lens ([lenses.md](../.claude/skills/founder-board/lenses.md)), a summary of a published framework, not its author's words.

## 1. The problem list (in the buyers' words where possible; sources: panels v1 to v3 and competitors)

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

## 2. Solutions, scored (value to the buyer 1-5, cost to deliver 1-5; costs from [numbers.json](numbers.json))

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

## 3. The stack

- **Name:** "The Inner Circle, by High Luxury Journal".
- **The core** (as an outcome): know first, and in depth, what is happening in Brazil's watch, jewellery and art world, reported and signed by specialists with access.
- **Bonuses:** (1) The Morning Brief, free for everyone and a members' edition with more; (2) the Heritage Archive; (3) the published independence policy.
- **The guarantee:** 30 days free with no card; after paying, a full refund within 30 days; one-click online cancellation.
- **Urgency:** the founding-member price of R$ 290 for the first year, for 30 days after opening. It is real, dated and announced in advance. There is no scarcity claim.
- **A decision for the founder:** the current Inner Circle page lists "The Morning Brief" as a members' benefit (`apps/web/lib/pages.ts`). This offer makes the Brief free. I did not change the site: the founder chooses.

## 4. The value equation (1 to 10, before → after)

| Element | Before (pitch v1) | After (this stack) | Moved by |
| --- | ---: | ---: | --- |
| Dream outcome | 4 | 7 | a clear outcome (first, in depth, Brazil) instead of "full text of members-only stories" |
| Perceived likelihood | 2 | 6 **only once contributors are named** (3 until then) | named specialists (a), the independence policy (e), samples (c), three stories a week (d) |
| Time to value | 5 | 8 | the Morning Brief every weekday (b) |
| Effort and sacrifice | 5 | 8 | no card for the trial (f), refund and easy cancellation (g) |

## 5. Re-test (panel v3, 10 simulated buyers, same seed)

| Pitch | Buy | Would take the free Morning Brief |
| --- | ---: | ---: |
| v1 ([pitch-v1.md](pitch-v1.md)) | 0 of 30 | not offered |
| v2 ([pitch-v2.md](pitch-v2.md)) | 0 of 10 | not offered |
| v3 ([pitch.md](pitch.md)) | 0 of 10 | **8 of 10** say they would sign up |

**What moved:** the free Morning Brief turns a flat no into a first step. 8 of 10 would sign up, for example: "I'd sign up for the free Morning Brief, because launches, appointments and market moves are what I need for work" (v3 P001, research, not a quote). **What did not move:** paying. The objection is the same in all three panels: no named writers and nothing to read yet. The offer cannot fix this alone. The founder has to recruit the contributors. Until then, the business is the free Brief and the site, and the paid membership waits.
