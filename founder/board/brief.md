# Board brief: High Luxury Journal

This brief stands on its own. Everything below comes from the founder's project; nothing has been added about the market.

## The business

A bilingual (Portuguese and English) daily digital newspaper dedicated to the high-luxury world: fine watchmaking, high jewellery, haute couture, art, residences, yachting, aviation, cars, gastronomy, travel, heritage and society. Tagline in the product: "A daily chronicle of the extraordinary."

## What exists today (built, not launched)

- A public site with an editorial front page, 17 sections with distinct visual atmospheres, three article templates (report, long-form, opinion), a social calendar, editorial standards page, a personal reading library kept on the reader's device, on-device search, SEO for news (NewsArticle structured data, sitemap, RSS per language) and generated share cards.
- A Heritage Archive: 78 milestones of the high-luxury world from 1570 to 2022, narrated in chapters.
- A launch edition of 15 stories, including a "Legacy Series" (Concorde, Fabergé, Palladio, Carnegie, the Season).
- A newsroom tool (Studio): login with TOTP two-factor, roles (contributor, editor, editor-in-chief, admin), draft → review → approval → scheduling/publication → correction/retraction, versions, front-page curation and an append-only audit trail.
- An API and PostgreSQL database; publication updates the site without a rebuild.
- Server-side paywall: stories marked "members" return no body to non-members.

## How it plans to make money

- The Inner Circle: a paid membership that unlocks members-only stories. The product copy describes it as "a membership built on editorial quality, never on artificial scarcity." Membership is not open yet. **No price has been set.**
- Planned but not decided: a newsletter (The Morning Brief), payment provider (Stripe recommended). Advertising, events or other lines are not mentioned in the project.

## Who it is for

Readers interested in high-luxury culture. The project's security documentation describes members as a high-net-worth, highly exposed audience whose data is "very high" sensitivity. No narrower segment, geography, audience size or reader research exists yet.

## Constraints and rules

- Never invent facts, quotes, sources, people or news. Bylines are institutional until real journalists exist (there is no named editorial staff yet).
- Every user-facing text exists in Portuguese and English.
- Not decided yet: hosting, CDN, email provider, payment provider, media storage and licensing of original photography, final domain.
- No budget, team size or timeline has been stated.

## Open questions (no data yet)

Price of The Inner Circle, target segment and geography, audience size, cost to acquire a reader or a member, cost of producing journalism (staff, photography), budget and runway.
