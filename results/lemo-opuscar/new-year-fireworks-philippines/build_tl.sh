#!/bin/sh
# One-command rebuild of the Tagalog variant: voice check -> music -> mix -> srt -> picture -> mux
# Reuses the shared artwork/layout/soundtrack; renders the page with ?lang=tl for Tagalog word overlays and captions.
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$HERE/../../.." && pwd)
LIB=${LIB:-$ROOT/tools/lemo-opuscar}
export LIB
export PATH="$ROOT/tools/ffmpeg/bin:$ROOT/tools/uv:$LIB/.venv/bin:$PATH"
PY="$LIB/.venv/bin/python"
[ -f "$LIB/core/render/video.mjs" ] || { echo "set LIB to the lemo-opuscar library folder"; exit 1; }
cd "$HERE"

[ -f fonts/f0.woff2 ] || node fetch_fonts.mjs
[ -e node_modules ] || ln -s "$(python3 -c 'import os,sys; print(os.path.relpath(sys.argv[1], sys.argv[2]))' "$LIB/node_modules" "$HERE")" node_modules

# Tagalog stems use edge-tts (fil-PH-AngeloNeural). They are committed in voice_tl/; regenerate only if missing.
[ -f voice_tl/dur.json ] || "$PY" make_voice_tl.py

mkdir -p out
"$PY" music.py out/music.wav
TIMELINE=timeline_tl.json VOICE_DIR=voice_tl MIX_OUT=out/mix_tl.wav "$PY" mix.py
"$PY" make_srt.py timeline_tl.json subtitles_tl.srt

node "$LIB/core/render/video.mjs" "$HERE" --fps 30 --workers "${WORKERS:-2}" --size 1080x1920 --q lang=tl --out "$HERE/out/video_tl_noaudio.mp4"
sh "$LIB/core/render/mux.sh" out/video_tl_noaudio.mp4 out/mix_tl.wav "$HERE/new-year-fireworks-philippines-tl.mp4" 30 0
echo "done: $HERE/new-year-fireworks-philippines-tl.mp4"
