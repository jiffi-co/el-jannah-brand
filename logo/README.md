# Logo

El Jannah's logo is a two-tone wordmark — white lettering with the signature green (`#5cbf1a`) — set in a custom display style, reflecting the "Charcoal at the Heart" refresh by The Creative Method.

## What's documented here

This repo was reverse-engineered from El Jannah's live website, so the production master files are **referenced, not yet vendored**. Drop the official SVGs in when the brand owner provides them.

| File to add | Variant | Notes |
|-------------|---------|-------|
| `svg/logo-primary-full-colour.svg` | White + green wordmark | Header lockup, viewBox ~719×173. White text, green accent. For dark / photographic backgrounds. |
| `svg/logo-stacked-reversed.svg` | White stacked | Footer lockup, viewBox ~218×137. All-white, for dark backgrounds. |
| `svg/logo-primary-dark.svg` | Dark-on-light | Charcoal/green version for white backgrounds (request from brand owner). |
| `png/*` | Raster fallbacks | Same set, transparent PNG. |

Source references (live site):
- Header: `https://eljannah.com.au/wp-content/uploads/2024/07/Asset-1EJ-mini-logo.svg`
- Footer: `https://eljannah.com.au/wp-content/uploads/2024/07/logo-footer.svg`

## Rules

- The wordmark's green is always `#5cbf1a`. Never recolour it.
- Use the reversed/white lockup on charcoal or photography; use the dark lockup on white or light backgrounds.
- Give the logo clear space on all sides equal to the height of the "E" in El Jannah.
- Never stretch, rotate, add effects to, or re-typeset the wordmark.

**Quickest way to populate this folder:** run `bash scripts/fetch-assets.sh` from the repo root — it downloads the two logo SVGs above into `svg/` automatically.

Until the master SVGs are added, `components/Logo.tsx` renders a typographic stand-in using the brand fonts and colours — it is a placeholder for layout, not the official artwork.
