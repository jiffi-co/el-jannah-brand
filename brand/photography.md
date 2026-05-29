# Photography

El Jannah photography runs in two universes. Files live in `../imagery/`. This doc is
the thinking: what each universe is for, the pairing rhythm, and the per-service index.

> Note: this repo was reverse-engineered from the live site, so master images are
> referenced (see `../imagery/README.md`), not yet vendored. When the brand owner
> supplies originals, produce an AVIF master + JPG fallback for each.

## Two universes
- **editorial (the craving)** — hero food photography: charcoal chicken straight off
  the flame, made-to-order Lebanese rolls, the Legendary Lebanese Lunch, garlic sauce,
  shared feasts. Warm, close, a little messy, deeply appetising. This is what sells.
- **team (the proof)** — real humans: the family, crew on the charcoal grill, customers
  at the table. Proof that it's family, not a chain. Subfolders: `headshots/ group/
  at-work/ candid/ detail/`.

## Pairing rhythm (per page)
1. **Open on the food / the craving** — never open a page with a team photo. Lead with
   the charcoal chicken or the roll. Make them hungry first.
2. **Bring in the people halfway down** — once the craving is set, introduce the family
   and the flame. This is where "family, not fast food" lands.
3. **Close on warmth** — a shared table or a green "join the family" CTA band.

## Per-service metaphor index
Document what each editorial image carries so a builder picks the right shot per page:

| Service | File (after `fetch-assets.sh`) | Carries |
|---------|-------------------------------|---------|
| charcoal-chicken | `by-service/charcoal-chicken/header.webp`, `quarter-chicken-meal.webp` | the craft, the flame, "charcoal is our secret" |
| fried-chicken | `by-service/fried-chicken/header.webp` | indulgence, the cheeky treat |
| rolls | `by-service/rolls/header.webp` | freshness, the made-to-order ritual |
| burgers | `by-service/burgers/header.webp` | big, satisfying, crew-sized |
| salads | `by-service/salads/header.webp` | fresh balance alongside the charcoal |
| sides | `by-service/sides/header.webp` | the supporting cast (incl. the famous garlic sauce) |
| boxes | `by-service/boxes/header.webp` | value, share-and-go |
| desserts | `by-service/desserts/header.webp` (baklawa) | the sweet finish, newer range |

Generic / story imagery sits in `editorial/generic/`: `hero-quarter-chicken-meal.webp`,
`family-feast.webp` (the shared table), `about-story-1/2.webp` (heritage), and
`franchise-why.webp`. The chicken-mascot illustration is in `illustrations/playful/`.
