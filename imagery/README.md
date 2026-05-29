# Imagery

El Jannah photography runs in two universes. Full pairing rules and the per-service
metaphor index live in `../brand/photography.md`. This folder holds the files.

- `team/` — real humans, proof-of-work: founders, crew on the charcoal grill, families
  at the table. Subfolders: `headshots/ group/ at-work/ candid/ detail/`.
- `editorial/` — the hero food photography and culture shots that sell the craving:
  charcoal chicken, made-to-order rolls, the Legendary Lebanese Lunch, garlic sauce,
  feasts made to be shared. Organise by service under `by-service/<service>/` plus
  `generic/`.

## What's documented here

Reverse-engineered from the live site, so master files are **referenced, not vendored**.
Every photograph should ship as an **AVIF master + JPG fallback** once the brand owner
supplies the originals. Representative source references:

- Hero food: `https://eljannah.com.au/wp-content/uploads/2024/07/3S0A5243-rotated-1.webp`
- Quarter chicken meal: `https://eljannah.com.au/wp-content/uploads/2025/02/1_4-Meal-1-768x459.webp`
- Charcoal chicken: `https://eljannah.com.au/wp-content/uploads/2024/08/Asset-1ej-charcoal-chicken.webp`

**Quickest way to populate this folder:** run `bash scripts/fetch-assets.sh` from the repo
root — it downloads a starter set of food/editorial images and best-effort produces the
AVIF + JPG pairs (via `sips`). Expand with the brand owner's full photography library.

Photography is a **second pass**: categorise, produce AVIF+JPG pairs, then write the
metaphor index and pairing rhythm into `../brand/photography.md`.
