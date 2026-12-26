#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
node tools/prepare-assets.mjs
node tools/prepare-vincent.mjs
node tools/prepare-en-asr.mjs
node tools/prepare-social.mjs
node tools/search-index.mjs
for check in check-garden check-walk check-site-view check-field check-conversation-app \
  check-continuous check-audio-routing check-social check-playback check-feedback check-tts \
  check-en-conversation check-en-field check-en-app check-en-speech check-en-mic \
  check-vincent-words check-vincent check-en-asr; do
  echo "Running $check"
  node "tools/$check.mjs"
done
