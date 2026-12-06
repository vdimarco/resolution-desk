#!/usr/bin/env bash
# Re-read every event from Jupiter, rebuild the feed and the browser scorer, run the tests,
# and publish if the data changed. About 4 minutes at Jupiter's keyless rate limit.
#   scripts/refresh.sh           read, rebuild, test, commit and push
#   scripts/refresh.sh --local   read, rebuild and test only
# Jupiter refuses requests from the US and South Korea, so run it from elsewhere.
set -euo pipefail
cd "$(dirname "$0")/.."

bun run src/fetchall.ts runs/board
bun run src/board.ts runs/board/pages.json docs/data
bun build src/live.ts --target browser --format iife --minify --outfile docs/live.js >/dev/null
bun test

if [ "${1:-}" = "--local" ]; then echo "rebuilt locally; nothing published"; exit 0; fi
if git diff --quiet -- docs/data docs/live.js; then echo "no change in the data"; exit 0; fi
git add docs/data docs/live.js
git commit -q -m "Refresh the board: read of $(date -u +%Y-%m-%dT%H:%MZ)"
git push -q
echo "published $(git log --oneline -1)"
