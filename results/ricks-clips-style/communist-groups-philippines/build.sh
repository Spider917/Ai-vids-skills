#!/bin/sh
# Rebuild the short from source (fonts, timing.js, voice_tight.wav and mix.wav must exist or be regenerated).
set -e
HERE=$(cd "$(dirname "$0")" && pwd)
ROOT=$(cd "$HERE/../../.." && pwd)
LIB=${LIB:-$ROOT/tools/lemo-opuscar}
PY="$LIB/.venv/bin/python"
export PATH="$ROOT/tools/ffmpeg/bin:$PATH"
cd "$HERE"
[ -e node_modules/playwright-core ] || { mkdir -p node_modules; ln -sfn "$LIB/node_modules/playwright-core" node_modules/playwright-core; }
# 1. voice + timing + captions (requires root .env with ELEVEN_API_KEY / ELEVEN_VOICE_ID)
[ -f voice.mp3 ] || (cd "$ROOT" && python3 tools/ricks-clips-style/tools/tts.py results/ricks-clips-style/communist-groups-philippines/script.txt results/ricks-clips-style/communist-groups-philippines/voice.mp3 --voice "${ELEVEN_VOICE_ID:-JBFqnCBsd6RMkjVDRZzb}" --yes)
[ -f voice_tight.wav ] || "$PY" "$ROOT/tools/ricks-clips-style/tools/tighten_voice.py" voice.mp3 voice_tight.wav --speed 1.18 --keep 0.06
[ -f timing.js ] || (mkdir -p work && "$PY" "$ROOT/tools/ricks-clips-style/tools/timing.py" voice_tight.wav script.txt --out work && python3 - <<'PY'
import json
w=json.load(open('work/words.json'))
for x in w:
    for a,b in [('Partido','Partido'),('Komunista','Komunista'),('Pilipinas','Pilipinas'),('Hukbalahap','Hukbalahap'),('Taruc','Taruc'),('Sison','Sison'),('Bernabe','Bernabe'),('Buscayno','Buscayno'),('Zedong','Zedong'),('1968','1968'),('780','780')]: x['w']=x['w'].replace(a,b)
json.dump(w,open('work/words.json','w'),indent=1)
open('timing.js','w').write('window.FILM_DUR=75.3;\nwindow.WORDS='+json.dumps(w)+';\n')
PY
)
[ -f captions.ass ] || "$PY" "$ROOT/tools/ricks-clips-style/tools/captions.py" work/words.json captions.ass
# 2. bed + mix
"$PY" music.py
"$PY" mix.py
ffmpeg -y -v error -i mix_raw.wav -af "loudnorm=I=-14:TP=-2.0:LRA=7" -ar 48000 -ac 2 mix.wav
# 3. frames + encode
rm -rf frames
node render.mjs video 2 frames
ffmpeg -y -v error -framerate 30 -i frames/f%04d.jpg -i mix.wav -map 0:v:0 -map 1:a:0 -c:v libx264 -preset slow -crf 19 -pix_fmt yuv420p -c:a aac -b:a 192k -shortest -movflags +faststart "$HERE/communist-groups-philippines.mp4"
cp frames/f0090.jpg poster.jpg
ffmpeg -y -v error -i "$HERE/communist-groups-philippines.mp4" -vf "fps=1/2.5,scale=270:480,tile=6x5" -frames:v 1 "$HERE/contact_sheet.jpg"
echo "done -> $HERE/communist-groups-philippines.mp4"
