# Visual system

## Colour

Extracted from the live brand. The signature is the El Jannah green; charcoal black and white carry the contrast; gold is the sparing accent for offers and rewards.

| Token | Hex | Role |
|-------|-----|------|
| `green.500` | `#5cbf1a` | **Signature.** Primary accent, buttons, links, brand bands. The one colour that is always exactly this. |
| `green.600` | `#4ca015` | Hover/pressed state for green. |
| `green.400` | `#99cc00` | Secondary lime, minor highlights only. |
| `gold.500` | `#f3b233` | Accent for offers, rewards, "secondary" buttons. Use sparingly. |
| `charcoal.900` | `#000000` | Inverse backgrounds, the "charcoal" mood. |
| `charcoal.800` | `#1a1a1a` | Primary heading text on light; dark subtle background. |
| `charcoal.700` | `#333333` | Body text on light. |
| `grey.500` | `#999999` | Muted text, captions. |
| `grey.300` | `#cccccc` | Borders. |
| `grey.100` | `#f2f2f2` | Subtle background. |
| `white.base` | `#ffffff` | Default background, text on dark/green. |

### WCAG pairings (use these)
- White `#ffffff` on charcoal `#000000` — AAA. The hero/nav/footer default.
- Charcoal `#1a1a1a` on white — AAA. Body default.
- White on green `#5cbf1a` — passes AA for large/bold text (the wordmark and big CTAs); for small body text on green, prefer charcoal `#000000` (AA). Don't set small white body copy on green.
- Charcoal on gold `#f3b233` — AA. Gold buttons take charcoal text, never white.

### Restrictions
- Green is always `#5cbf1a`. Never tint, gradient, or substitute it.
- Gold is an accent, never a page background or body-text colour.
- Two-mode system: light (white page, charcoal text) and dark (`[data-brand-mode="dark"]`: charcoal page, white text, green accent). Don't invent a third palette.

## Typography
- **Display — Vonder.** Big, expressive, uppercase headlines. The brand's loud voice.
- **Subheads — ITC Franklin Gothic Std** (Demi 600 / Bold, plus italic). Section headings, labels, kickers — uppercase with wide tracking.
- **Body — ITC Franklin Gothic Book** (400). All running copy.
- Both are licensed foundry fonts (see `fonts/fonts.css` and `LICENSE`) — not vendored here. Fallback stacks keep layouts intact until the licensed files are added.
- Headlines uppercase, tight leading (~1.0). Body sentence case, line-height ~1.55.

## Shape
- Buttons are pill-shaped (`radius.pill`). Cards use `radius.lg` (1rem). Default radius 0.5rem.
- Generous spacing; confident, food-forward layouts. Let photography fill the frame.

## Logo
Two-tone wordmark, white + green `#5cbf1a`. Reversed/white lockup on charcoal and photography; dark lockup on white. Clear space = height of the "E". Never recolour, stretch, or re-typeset. Full rules in `../logo/README.md`.
