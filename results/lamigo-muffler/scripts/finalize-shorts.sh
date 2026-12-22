#!/bin/bash
set -euo pipefail
cd /workspaces/Ai-vids-skills
OUT=results/lamigo-muffler/out-short
AUD=results/lamigo-muffler/audio
FF=/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffmpeg
FP=/workspaces/Ai-vids-skills/tools/ffmpeg/bin/ffprobe
: > "$OUT/concat.txt"
for i in 00 01 02 03 04 05; do
  f="$OUT/seg_$i.mp4"
  test -s "$f"
  echo "file 'seg_$i.mp4'" >> "$OUT/concat.txt"
done
# stitch 720x1280 segments, upscale to full 1080x1920 Shorts frame, mux final audio mix
$FF -y -loglevel error -f concat -safe 0 -i "$OUT/concat.txt" -i "$AUD/mix.wav" \
  -map 0:v:0 -map 1:a:0 \
  -vf "scale=1080:1920:flags=lanczos" \
  -c:v libx264 -preset medium -crf 17 -pix_fmt yuv420p \
  -c:a aac -b:a 192k -ar 48000 -ac 2 -movflags +faststart -shortest \
  results/lamigo-muffler/lamigo-muffler-shorts.mp4
$FF -y -loglevel error -ss 1.0 -i results/lamigo-muffler/lamigo-muffler-shorts.mp4 -frames:v 1 -q:v 2 results/lamigo-muffler/lamigo-muffler-shorts-poster.jpg
$FP -v error -show_entries format=duration,size -show_entries stream=index,codec_type,codec_name,width,height,r_frame_rate,sample_rate,channels -of default=nw=1 results/lamigo-muffler/lamigo-muffler-shorts.mp4
ls -lh results/lamigo-muffler/lamigo-muffler-shorts.mp4 results/lamigo-muffler/lamigo-muffler-shorts-poster.jpg
