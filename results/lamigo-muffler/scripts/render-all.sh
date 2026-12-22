#!/bin/bash
# Render the film in finalized 10 s segments so a codespace restart never loses finished work.
set -u
cd /workspaces/Ai-vids-skills
OUT=results/lamigo-muffler/out
mkdir -p "$OUT"
SEGS=("0 10" "10 20" "20 30" "30 40" "40 50" "50 52.93")
i=0
for seg in "${SEGS[@]}"; do
  set -- $seg
  from=$1; to=$2
  f=$(printf "%s/seg_%02d.mp4" "$OUT" "$i")
  exp=$(python3 -c "print(round(($to-$from)*24))")
  if [ -s "$f" ]; then
    got=$(/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffprobe -v error -count_frames -select_streams v:0 -show_entries stream=nb_read_frames -of default=nw=1:nk=1 "$f" 2>/dev/null || echo 0)
    if [ "$got" = "$exp" ]; then echo "skip seg $i ($got frames)"; i=$((i+1)); continue; fi
  fi
  echo "=== render seg $i  ${from}s -> ${to}s  ($exp frames)"
  node results/lamigo-muffler/scripts/record.mjs --w 1280 --h 720 --fps 24 --from "$from" --to "$to" --out "$f" || exit 1
  i=$((i+1))
done
echo "ALL SEGMENTS DONE"
