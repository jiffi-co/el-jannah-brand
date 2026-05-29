# CLAUDE.md — El Jannah brand system

This repo is the canonical brand-as-code system for **El Jannah** (Australia's legendary charcoal chicken). It is built to be read by AI design tools (Claude Design, v0, Cursor, Figma Make) and by humans. Read this file first, then the docs in the order below.

## Non-negotiable rules (get these right every time)
1. **Australian English always** — flavour, neighbourhood, colour, customise. Never US spelling.
2. **No em dashes.** Use a full stop or comma.
3. **The green is `#5cbf1a`, exactly, always.** Never tint, gradient, or substitute the signature green.
4. **Gold `#f3b233` is an accent only** — offers, rewards, secondary buttons. Never a page background, never body text.
5. **Two modes only:** light (white bg, charcoal text) and dark (`[data-brand-mode="dark"]`: charcoal bg, white text, green accent). Don't invent a third palette.
6. **Voice is cheeky + warm, never corporate.** Funny first, family always. Ban: "solutions", "elevate", "world-class", "customer experience". See `brand/voice.md`.
7. **"Habibi" / "cousin" are warmth, not costume.** Use sparingly and genuinely; never as a stereotype.
8. **Chicken mascots are for playful contexts only** (promos, social, rewards). Keep them out of franchising/investor/corporate work.
9. **Never open a page with a team photo.** Lead with the food/the craving; bring people in halfway down. See `brand/photography.md`.
10. **Fonts (Vonder, ITC Franklin Gothic) are licensed and not vendored.** Use the family names; rely on the fallback stacks until licensed files are added. Don't hunt for or commit the font binaries.

## Reading order
- **Any work:** this file → `brand/overview.md` → `brand/visual-system.md`.
- **Visual / layout:** `brand/visual-system.md` → `tokens/tokens.css` → `components/`.
- **Copy / naming:** `brand/voice.md` → `brand/messaging.md`.
- **Imagery:** `brand/photography.md` → `imagery/README.md`.
- **Decks:** `tokens/tokens.ts` (use `colorsNoHash` for PptxGenJS) → `examples/title-slide.html`, `examples/content-slide.html`.

## Decision tree — "if you need X, go to Y"
- A colour value → `tokens/tokens.css` (use `--brand-*` semantic aliases, not raw `--palette-*`).
- The logo → `logo/README.md` (artwork to be added) + `components/Logo.tsx` (typographic stand-in).
- How El Jannah sounds → `brand/voice.md`.
- A headline or CTA → `brand/messaging.md`.
- A button / hero / card / nav / footer → `components/`.
- A full page or slide to copy → `examples/`.
- What they sell → `brand/services.md`. Who they are → `brand/team.md`.

## Calibration
- ✅ "Not all charcoal chicken is made equal. Ours is legendary." ❌ "We offer premium charcoal chicken solutions."
- ✅ Hero on charcoal with white Vonder headline + green Order Now. ❌ White hero with small white body text on a green block.
- ✅ "Refer a cousin." ❌ "Refer a friend to our loyalty program."

## What this repo does NOT yet contain
This system was reverse-engineered from El Jannah's live website. The **brand system** (tokens, type, voice, messaging, structure, components) is faithful. Still needed from the brand owner: master logo SVGs, the licensed font files, the chicken-mascot artwork, and original photography (as AVIF+JPG). Each gap is documented in the relevant folder's README. Build with what's here; flag the gaps, don't fabricate the missing artwork.
