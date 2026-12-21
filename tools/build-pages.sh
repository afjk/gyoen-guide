#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/prepare-assets.mjs
node tools/search-index.mjs
for check in garden walk site-view field conversation-app continuous playback feedback tts; do
  echo "Running check-$check"
  node "tools/check-$check.mjs"
done
