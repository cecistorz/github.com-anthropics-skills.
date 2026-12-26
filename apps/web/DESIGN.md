# Design — High Luxury Journal

The journal is set like a fine dress-watch dial: an opaline silver field, printed black indices, a railway minute
track and a date window. It replaces the earlier cream-paper broadsheet (Newsreader + Inter, gold hairlines, tracked
capitals), which read as a generic AI newspaper. Mode: Read. The world owns the frame (masthead, band heads, footer,
newsletter); the reading column stays calm.

## Palette (`styles/tokens.css`)

| Role | Day dial | Night dial / anthracite band |
|---|---|---|
| Ground `--surface` | opaline `#eeefec` | anthracite `#17191c` |
| Sunk / deep | `#e4e6e2` / `#d6d9d4` | `#1f2226` / `#2a2e33` |
| Ink | dial print `#121315` | silver `#e7e9ea` |
| Muted ink | `#575b60` | `#9da2a8` |
| Rules | `rgb(18 19 21 / .14)`; strong = ink | `rgb(231 233 234 / .15)` |
| Blued steel `--accent-ink`, `--kicker`, `--focus` | `#1d3c96` | `#9db2ff` |
| Salmon dial (newsletter only) | `#e4b29b`, print `#2a1610` | — |

Rules: the opaline ramp is the only set of light neutrals (no cream, no gold). Blued steel only marks what the reader
can act on or where they are (links, section names, focus, hover tick). Salmon appears once per page, on the
morning-edition sign-up. The anthracite dial is the night edition and the markets band.

## Type (`lib/fonts.ts`, self-hosted, OFL)

- **Bodoni Moda** (opsz 6–96): nameplate, headlines, band heads, numerals (years, date window), pull quotes.
- **Source Serif 4** (opsz): reading text, decks (decks and the strapline in italic).
- **Jost**: navigation, metadata, buttons, form labels, in sentence case. No tracked capitals anywhere.

Scale: nameplate `clamp(2.5rem, 0.6rem + 5.6vw, 5.6rem)`; lead headline up to 4.1rem; article title up to 4.4rem;
story headline 1.5rem; body 1.2rem / 1.68 at 42rem measure.

## Named rules

- **Minute track**: two rails, 60 divisions, every fifth an hour index (`.minute-track`), full width under the
  nameplate. The edition's day sits in a date window at three o'clock (75%).
- **Band head**: a short run of the minute track over a Bodoni title (`.band-title::before`). It is a top rule, not
  a side stripe.
- **State is a mark, not a hue**: hover/focus in the section nav raises a blued index tick under the link.
- **Section names follow the headline** in the meta line (`Section · Byline · Date`); no labels above headlines.
- Square apertures, no shadows (one inset shadow inside the date window only), no gradients except the tick patterns.

## Motion
- Page open: the minute track draws across (bezel, 1.1 s), the date number turns into its window, the nameplate comes
  into focus. Scroll (where supported): photographs uncase from the bottom edge; band heads draw their tick run.
  Reduced motion keeps only fades.

## Share cards
`lib/og.tsx` mirrors the palette (opaline day / anthracite night), Bodoni Moda + Jost, and draws the minute track.

## Not canonized
Section names and page labels sit below titles everywhere; no labels above headings remain.

## The house watch (13/12/2026)
`components/DressWatch.tsx`: on the front page's newsletter strip, a salmon dress dial in a polished steel case, drawn
on canvas, showing the time in Brasília (hour, minute, blued-steel sweep seconds). The case tilts toward the mouse and
the light on the steel, applied baton indices and crystal moves with it. Decorative (aria-hidden); pauses off screen;
reduced motion keeps the hands, redrawn every 30 s, with no tilt or sweep. The salmon dial stays once per page.
