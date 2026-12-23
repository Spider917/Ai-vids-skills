#!/bin/bash
# Rebuild the Lamigo film and/or 9:16 Shorts from the existing final audio mix.
# Usage: ./build.sh [all|landscape|shorts]
set -euo pipefail
HERE=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$HERE/../.." && pwd)
FF=${FFMPEG:-$ROOT/tools/ffmpeg/bin/ffmpeg}
[ -x "$FF" ] || { echo "ffmpeg not found at $FF (set FFMPEG=...)"; exit 1; }
[ -s "$HERE/audio/mix.wav" ] || { echo "missing $HERE/audio/mix.wav"; exit 1; }
WHAT=${1:-all}
case "$WHAT" in all|landscape|shorts) ;; *) echo "usage: $0 [all|landscape|shorts]"; exit 2 ;; esac
cd "$ROOT"
if [ "$WHAT" = "all" ] || [ "$WHAT" = "landscape" ]; then
  bash results/lamigo-muffler/scripts/render-all.sh
  bash results/lamigo-muffler/scripts/finalize.sh
fi
if [ "$WHAT" = "all" ] || [ "$WHAT" = "shorts" ]; then
  bash results/lamigo-muffler/scripts/render-shorts.sh
  bash results/lamigo-muffler/scripts/finalize-shorts.sh
fi
