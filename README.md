# El Jannah — Brand as Code

The canonical brand system for **El Jannah**, Australia's legendary Lebanese-Australian charcoal chicken, captured as code so anything made for the brand comes out on-brand. Built to feed **Claude Design** ("Set up your design system"), and to work in v0, Cursor, Figma Make, or any tool that reads a GitHub repo.

> Reverse-engineered from El Jannah's live website and the public brand-refresh case study (The Creative Method). The brand *system* is faithful; some proprietary assets are documented and referenced rather than vendored — see "Asset status" below.

## Use it
- **AI design tools:** link this repo and point the tool at `CLAUDE.md` first.
- **Code:** `npm install` (package `@jiffi-co/el-jannah-brand`), import `@jiffi-co/el-jannah-brand/css` and `@jiffi-co/el-jannah-brand/fonts`, or the Tailwind preset.

## What's inside
- `tokens/` — design tokens in four formats from one source (`tokens.json` → CSS, TS, Tailwind preset).
- `fonts/` — `fonts.css` with the type system and fallback stacks (licensed fonts not vendored).
- `logo/`, `characters/`, `illustrations/`, `imagery/` — assets + documentation.
- `components/` — reference React + Tailwind: Button, Card, Hero, CTASection, Nav, Footer, Logo, Character.
- `examples/` — landing page, proposal cover, title + content slides.
- `styles/globals.css` — base styles (imports tokens + fonts).
- `brand/` — overview, voice, visual-system, messaging, photography, services, team.

## The brand in a sentence
Cheeky, warm, legendary. Signature green `#5cbf1a`, charcoal-and-white contrast, gold for offers. Vonder display + ITC Franklin Gothic. "Not all charcoal chicken is made equal. Ours is legendary."

## Asset status
| Asset | Status |
|-------|--------|
| Tokens, type system, voice, messaging, components, examples, docs | ✅ complete |
| Logo SVGs, mascots, illustrations, photography | ⬇️ run `scripts/fetch-assets.sh` — a validated 21-asset manifest (all return 200) pulls them in, organised by service/universe, with AVIF+JPG pairs |
| Font files (Vonder, ITC Franklin Gothic) | 📝 licensed, not vendored; fallback stacks active. Add masters per `fonts/fonts.css` |

## Populate the real assets
The logo, mascot and food images live on El Jannah's site but couldn't be pulled in by the
build agent (its tools move text, not binary files). To populate them in one step, run:

```bash
bash scripts/fetch-assets.sh
```

This downloads the logos (SVG), chicken mascots, and a starter set of food imagery into the
right folders, and best-effort produces AVIF + JPG pairs. Then `git add -A && git commit`.

Agents: read `CLAUDE.md`.
