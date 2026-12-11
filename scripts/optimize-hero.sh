#!/bin/sh
# Build responsive hero images for GitHub Pages.
# Prefer the approved studio photo. Never commit a multi-megabyte PNG.
# Usage: scripts/optimize-hero.sh [source.png|source.jpg]
set -eu
cd "$(dirname "$0")/.."
src="${1:-}"
if [ -z "$src" ]; then
  if [ -f mlr-site-handoff/hero-duo-approved.png ]; then
    src="mlr-site-handoff/hero-duo-approved.png"
  elif [ -f assets/hero/source.png ]; then
    src="assets/hero/source.png"
  elif [ -f assets/hero/source.jpg ]; then
    src="assets/hero/source.jpg"
  else
    echo "No hero source. Pass the approved PNG: scripts/optimize-hero.sh path/to/hero-duo-approved.png" >&2
    exit 1
  fi
fi
mkdir -p assets/hero
for w in 480 800 1280 1600; do
  h=$((w * 9 / 16))
  ffmpeg -y -hide_banner -loglevel error -i "$src" -vf "scale=${w}:${h}:flags=lanczos" -q:v 3 -map_metadata -1 "assets/hero/studio-${w}.jpg"
  ffmpeg -y -hide_banner -loglevel error -i "$src" -vf "scale=${w}:${h}:flags=lanczos" -c:v libwebp -quality 74 -compression_level 6 -map_metadata -1 "assets/hero/studio-${w}.webp"
  ffmpeg -y -hide_banner -loglevel error -i "$src" -vf "scale=${w}:${h}:flags=lanczos" -c:v libaom-av1 -still-picture 1 -cpu-used 8 -crf 32 -b:v 0 -an -map_metadata -1 "assets/hero/studio-${w}.avif"
  echo "studio-${w} jpg/webp/avif"
done
echo "Done. Ship assets/hero/studio-*. Do not commit the original PNG."
