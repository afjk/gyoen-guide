#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/prepare-assets.mjs
node tools/search-index.mjs
for check in garden walk continuous playback tts; do
  echo "Running check-$check"
  node "tools/check-$check.mjs"
done
