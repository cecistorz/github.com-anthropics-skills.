# Brand: High Luxury Journal

**The name already exists and is in use** on the site, the API and the docs. The positioning (marketing.md, version 1) fits it, so this skill does **not** propose a rename. Swapping the name would be an unrequested change to the founder's work. The ten-name exercise is skipped for that reason. Only the checks below apply.

## 1. Name checks (the founder must complete them; I can only point to public registers)

- **Trademark, Brazil:** search INPI ([busca.inpi.gov.br](https://busca.inpi.gov.br/pePI/)) for "High Luxury Journal" and "Inner Circle" in Nice **class 41** (publishing, online journals, education/entertainment), **class 16** (printed publications) and **class 35** (advertising, subscription services). "Inner Circle" is a common phrase and may already be registered by others.
- **Trademark, Portugal/EU:** [INPI Portugal](https://inpi.justica.gov.pt/) and [EUIPO](https://euipo.europa.eu/eSearch/), same classes.
- **Domains:** `highluxuryjournal.com` and `.com.br` **could not be checked**, because this session cannot reach the registries. Check at [registro.br](https://registro.br/) and any .com registrar. The site expects the final domain in `NEXT_PUBLIC_SITE_URL`.
- **Handles:** Instagram, LinkedIn (a company page matters most for marketing.md), X and YouTube. These were not checked.
- **Confusion:** no competitor in [competitors.md](competitors.md) uses a close name. "F Luxury" and "Robb Report" are distinct.

A trademark lawyer confirms any of this. Nothing is registered until the founder files it. This is not legal advice.

## 2. Voice and promise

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

## 3. The look (already built; kept)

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
