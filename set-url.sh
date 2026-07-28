#!/usr/bin/env bash
# Stamp your live site URL (and GitHub repo) into the deploy files.
#
# Usage:
#   ./set-url.sh https://your-username.github.io/component-viewer  your-username/component-viewer
#
# The first argument is your public URL (no trailing slash).
# The second (optional) is your GitHub "user/repo" for the source links.
set -euo pipefail

SITE="${1:-}"
REPO="${2:-}"

if [ -z "$SITE" ]; then
  echo "Usage: ./set-url.sh <site-url> [github-user/repo]"
  echo "Example: ./set-url.sh https://jane.github.io/component-viewer jane/component-viewer"
  exit 1
fi

SITE="${SITE%/}"  # drop any trailing slash
FILES=(index.html robots.txt sitemap.xml)

# Portable in-place sed (works on both macOS and GNU).
sedi() { sed -i.bak "$@" && rm -f "${@: -1}.bak" 2>/dev/null || true; }

for f in "${FILES[@]}"; do
  [ -f "$f" ] || continue
  # escape ampersands/slashes for sed replacement
  esc_site=$(printf '%s' "$SITE" | sed -e 's/[\/&]/\\&/g')
  sed -i.bak "s/__SITE_URL__/${esc_site}/g" "$f" && rm -f "$f.bak"
  if [ -n "$REPO" ]; then
    esc_repo=$(printf '%s' "$REPO" | sed -e 's/[\/&]/\\&/g')
    sed -i.bak "s/__GITHUB__/${esc_repo}/g" "$f" && rm -f "$f.bak"
  fi
  echo "updated $f"
done

echo "Done. Deploy the folder and you're live at: $SITE/"
