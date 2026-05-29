#!/usr/bin/env bash
# init-and-push.sh — set up git and publish this repo to github.com/jiffi-co.
#
# Safe to run on a fresh folder OR one with a stale/partial .git. Idempotent:
#   - clears any broken .git left behind by the build sandbox
#   - inits git on branch `main`, commits everything
#   - creates the PUBLIC repo jiffi-co/<name> only if it doesn't already exist
#   - pushes
#
# Requires: git, and the GitHub CLI (`gh`) authenticated with repo-create access
#           (run `gh auth status` to check; `gh auth login` if needed).
#
# USAGE
#   cd el-jannah-brand
#   bash scripts/fetch-assets.sh        # pull the images first (optional but recommended)
#   bash scripts/init-and-push.sh

set -uo pipefail
cd "$(dirname "$0")/.."

ORG="jiffi-co"
NAME="$(basename "$PWD")"          # el-jannah-brand
SLUG="$ORG/$NAME"

command -v git >/dev/null || { echo "✗ git not found"; exit 1; }
command -v gh  >/dev/null || { echo "✗ GitHub CLI (gh) not found — install it or push manually"; exit 1; }
gh auth status >/dev/null 2>&1 || { echo "✗ gh not authenticated. Run: gh auth login"; exit 1; }

echo "== Resetting git state =="
rm -rf .git
git init -q -b main
git add -A
git commit -q -m "El Jannah brand-as-code: tokens, fonts, components, examples, docs, assets"
echo "  ✓ committed $(git ls-files | wc -l | tr -d ' ') files on main"

if gh repo view "$SLUG" >/dev/null 2>&1; then
  echo "== Repo $SLUG already exists — pushing to it =="
  git remote remove origin 2>/dev/null || true
  git remote add origin "https://github.com/$SLUG.git"
  git push -u origin main
else
  echo "== Creating PUBLIC repo $SLUG and pushing =="
  gh repo create "$SLUG" --public --source=. --remote=origin --push
fi

echo
echo "Done → https://github.com/$SLUG"
