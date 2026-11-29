#!/bin/bash
# Compress portfolio videos for web + GitHub (<100MB each)
FF=/Users/zhuwenshuo/.workbuddy/binaries/python/envs/default/lib/python3.13/site-packages/imageio_ffmpeg/binaries/ffmpeg-macos-aarch64-v9.0
SRC="/Users/zhuwenshuo/Desktop/Portfolio 2/video"
OUT="/Users/zhuwenshuo/WorkBuddy/2026-11-29-20-52-13/portfolio-site/assets/videos"
POSTERS="/Users/zhuwenshuo/WorkBuddy/2026-11-29-20-52-13/portfolio-site/assets/posters"
mkdir -p "$OUT" "$POSTERS"

compress () {
  local in_file="$1" out_file="$2" scale="$3" crf="$4" maxrate="$5" audio="$6"
  local bufsize=$(( ${maxrate%k} * 2 ))k
  if [ -n "$scale" ]; then
    VF="scale=$scale:flags=lanczos"
  else
    VF="null"
  fi
  if [ -s "$OUT/$out_file" ]; then
    echo ">>> Skip (exists): $out_file"
  else
  echo ">>> Compressing: $out_file"
  "$FF" -y -i "$SRC/$in_file" -vf "$VF" \
    -c:v libx264 -crf "$crf" -preset medium -maxrate "$maxrate" -bufsize "$bufsize" \
    -profile:v high -pix_fmt yuv420p -movflags +faststart \
    -c:a aac -b:a "$audio" -ac 2 \
    "$OUT/$out_file" 2>/dev/null
  fi
  sz=$(du -m "$OUT/$out_file" | cut -f1)
  echo ">>> Done: $out_file = ${sz}MB"
  # poster
  if [ ! -s "$POSTERS/${out_file%.mp4}.jpg" ]; then
    "$FF" -y -ss 4 -i "$OUT/$out_file" -frames:v 1 -q:v 4 "$POSTERS/${out_file%.mp4}.jpg" 2>/dev/null
  fi
  echo ">>> Poster done: ${out_file%.mp4}.jpg"
}

compress "《Hero》audio design（sophomore year）.mp4" "hero-audio-design.mp4" "" 26 900k 96k
compress "《“Song Dynasty”Advertising video》（sophomore year）.mp4" "song-dynasty-ad.mp4" "" 26 1300k 96k
compress "spring1918 mv（senior year）.mp4" "spring1918-mv.mp4" "" 24 2200k 128k
compress "spring1918（summary）.mov" "spring1918-summary.mp4" "" 27 2400k 96k
compress "《Pet Funeral》documentary（junior year）.mp4" "pet-funeral.mp4" "1280:-2" 28 1400k 96k

echo "===== ALL VIDEOS DONE ====="
ls -lh "$OUT" "$POSTERS"
