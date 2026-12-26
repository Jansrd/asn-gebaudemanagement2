#!/usr/bin/env bash
# Prints one line per outdated or mismatched pin; prints nothing when all is well.
# Fails if a pin can't be read, so a renamed line never passes silently.
set -euo pipefail

dockerfile=${DOCKERFILE:-Dockerfile.caddy}
workflow=${WORKFLOW:-.github/workflows/ci.yml}

pinned=$(grep -oP 'github\.com/caddy-dns/cloudflare@\Kv[0-9.]+' "$dockerfile")
latest=$(gh api repos/caddy-dns/cloudflare/tags --paginate --jq '.[].name' |
  grep -E '^v[0-9]+\.[0-9]+\.[0-9]+$' | sort -V | tail -n 1)
image_bun=$(grep -oP '^FROM oven/bun:\K[0-9.]+' "$dockerfile")
ci_bun=$(grep -oP '^\s*bun-version:\s*\K[0-9.]+' "$workflow")

if [ "$pinned" != "$latest" ]; then
  echo "- caddy-dns/cloudflare: $dockerfile pins $pinned, latest tag is $latest."
fi
if [ "$image_bun" != "$ci_bun" ]; then
  echo "- Bun: $dockerfile uses oven/bun $image_bun, bun-version in $workflow is $ci_bun. Make them equal."
fi
