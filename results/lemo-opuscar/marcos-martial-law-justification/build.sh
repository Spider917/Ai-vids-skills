#!/bin/sh
# One-command rebuild: fonts -> voice -> ASR check -> music -> mix -> srt -> picture -> mux -> poster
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

if [ ! -f voice/dur.json ]; then
  "$PY" "$LIB/core/tts/tts.py" lines.json voice
fi
[ -n "$SKIP_ASR" ] || "$PY" "$LIB/core/tts/asr_check.py" lines.json voice --lang en

mkdir -p out
"$PY" music.py out/music.wav
"$PY" mix.py
"$PY" make_srt.py

node render.mjs video "${WORKERS:-2}"
sh "$LIB/core/render/mux.sh" out/video_noaudio.mp4 out/mix.wav "$HERE/marcos-martial-law-justification.mp4" 30 0

node render.mjs stills 12.8 --dir out/still
ffmpeg -y -v error -i out/still/t_12.8.png -q:v 2 poster.jpg
echo "done: $HERE/marcos-martial-law-justification.mp4"
