#!/bin/bash
set -euo pipefail
cd /workspaces/Ai-vids-skills
OUT=results/lamigo-muffler/out
AUD=results/lamigo-muffler/audio
FF=/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffmpeg
FP=/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffprobe
: > "$OUT/concat.txt"
for i in 00 01 02 03 04 05; do
  f="$OUT/seg_$i.mp4"
  test -s "$f"
  echo "file 'seg_$i.mp4'" >> "$OUT/concat.txt"
done
$FF -y -loglevel error -f concat -safe 0 -i "$OUT/concat.txt" -i "$AUD/mix.wav" \
  -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -b:a 192k -ar 48000 -ac 2 \
  -movflags +faststart -shortest "results/lamigo-muffler/lamigo-muffler.mp4"
$FP -v error -show_entries format=duration,size,bit_rate -show_entries stream=index,codec_name,codec_type,width,height,r_frame_rate,nb_frames,sample_rate,channels -of default=nw=1 "results/lamigo-muffler/lamigo-muffler.mp4"
echo '--- done ---'
ls -lh "results/lamigo-muffler/lamigo-muffler.mp4"
