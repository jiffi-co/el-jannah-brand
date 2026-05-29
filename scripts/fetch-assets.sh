#!/usr/bin/env bash
# fetch-assets.sh — populate this repo with El Jannah's real brand assets.
#
# WHY THIS EXISTS
# The repo was reverse-engineered from the live website by an agent whose tools can only
# move text, not binary files. This script runs on YOUR machine (curl + your network) to
# pull the actual logo, mascot, illustration and food images into the right folders, then
# best-effort produces the AVIF + JPG pairs the brand system wants. The full asset list
# below was harvested by crawling eljannah.com.au (home, menu, about) — kebab-cased and
# organised by service + universe here.
#
# USAGE
#   cd el-jannah-brand
#   bash scripts/fetch-assets.sh
#
# Re-runnable (idempotent): existing files are overwritten with fresh downloads.
# These are El Jannah's own brand assets, for use within the El Jannah / Jiffi engagement.

set -uo pipefail
cd "$(dirname "$0")/.."

UA="Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/124 Safari/537.36"
BASE="https://eljannah.com.au/wp-content/uploads"
ok=0; fail=0
get() { # get <url> <dest>
  mkdir -p "$(dirname "$2")"
  if curl -fsSL -A "$UA" "$1" -o "$2"; then echo "  ✓ $2"; ok=$((ok+1)); else echo "  ✗ FAILED $1"; fail=$((fail+1)); fi
}

echo "== Logos (SVG) =="
get "$BASE/2024/07/Asset-1EJ-mini-logo.svg" "logo/svg/logo-primary-full-colour.svg"
get "$BASE/2024/07/logo-footer.svg"         "logo/svg/logo-stacked-reversed.svg"

echo "== Characters (chicken mascots) =="
get "$BASE/2024/07/chicken-left.webp"  "characters/svg/character-chicken-left.webp"
get "$BASE/2024/07/chicken-right.webp" "characters/svg/character-chicken-right.webp"

echo "== Illustrations / brand graphics =="
get "$BASE/2024/08/Asset-1ej-charcoal-chicken.webp" "illustrations/playful/charcoal-chicken-illustration.webp"
get "$BASE/2024/07/dust_scratches.png"              "illustrations/professional/texture-dust-scratches.png"

echo "== Editorial — by service (menu category heroes) =="
get "$BASE/2024/07/category-hero-500px_0003_Fried.webp"   "imagery/editorial/by-service/fried-chicken/header.webp"
get "$BASE/2024/07/category-hero-500px_0002_Rolls.webp"   "imagery/editorial/by-service/rolls/header.webp"
get "$BASE/2024/07/category-hero-500px_0001_Salads.webp"  "imagery/editorial/by-service/salads/header.webp"
get "$BASE/2024/07/category-hero-500px_0006_Burgers.webp" "imagery/editorial/by-service/burgers/header.webp"
get "$BASE/2024/07/category-hero-500px_0007_Sides.webp"   "imagery/editorial/by-service/sides/header.webp"
get "$BASE/2025/08/El-Jannah-Boxes.webp"                  "imagery/editorial/by-service/boxes/header.webp"
get "$BASE/2025/10/charcoal-chik.webp"                    "imagery/editorial/by-service/charcoal-chicken/header.webp"
get "$BASE/2025/02/1_4-Meal-1.webp"                       "imagery/editorial/by-service/charcoal-chicken/quarter-chicken-meal.webp"
get "$BASE/2026/02/baklawa.webp"                          "imagery/editorial/by-service/desserts/header.webp"

echo "== Editorial — generic / story / hero =="
get "$BASE/2024/07/3S0A5243-rotated-1.webp"                              "imagery/editorial/generic/hero-quarter-chicken-meal.webp"
get "$BASE/2024/08/Family-Feast-copy.webp"                               "imagery/editorial/generic/family-feast.webp"
get "$BASE/2024/08/EJ_WEBSITE-ABOUT-US_1000x1000px_IMAGE-LARGE1-1-1.webp" "imagery/editorial/generic/about-story-1.webp"
get "$BASE/2024/08/EJ_WEBSITE-ABOUT-US_1000x1000px_IMAGE-LARGE2-1-1.webp" "imagery/editorial/generic/about-story-2.webp"
get "$BASE/2024/08/EJ_WEBSITE_WHY-BECOME-A-FRANCHISEE_750x500px3b.webp"   "imagery/editorial/generic/franchise-why.webp"
get "$BASE/2026/05/EJ_LLL_Social_Website-Desktop-Banner_1610x688px_F3a.webp" "imagery/editorial/generic/legendary-lebanese-lunch-banner.webp"

# --- Best-effort conversion to AVIF + JPG pairs (the brand standard) -----------------
# Uses sips (built into macOS). webp->jpg works on macOS 11+. AVIF needs macOS 13+.
echo "== Converting photographic imagery to AVIF + JPG pairs =="
if command -v sips >/dev/null 2>&1; then
  find imagery -type f -name '*.webp' | while read -r f; do
    base="${f%.webp}"
    sips -s format jpeg "$f" --out "$base.jpg"  >/dev/null 2>&1 && echo "  → $base.jpg"
    sips -s format avif "$f" --out "$base.avif" >/dev/null 2>&1 && echo "  → $base.avif" \
      || echo "  (avif unsupported by this sips — webp + jpg kept for $(basename "$f"))"
  done
else
  echo "  (sips not found — skipping conversion; source webp files are in place)"
fi

# Optional: PNG raster of the logos (needs rsvg-convert or Inkscape)
if command -v rsvg-convert >/dev/null 2>&1; then
  echo "== Logo PNG fallbacks =="
  for s in logo/svg/*.svg; do
    [ -f "$s" ] || continue
    n="logo/png/$(basename "${s%.svg}").png"
    rsvg-convert -w 1440 "$s" -o "$n" && echo "  → $n"
  done
else
  echo "(rsvg-convert not found — skipping logo PNG fallbacks; the SVGs suffice for most tools)"
fi

echo
echo "Downloaded: $ok  Failed: $fail"
echo "Review the files, then:  git add -A && git commit -m 'Add El Jannah brand assets'"
