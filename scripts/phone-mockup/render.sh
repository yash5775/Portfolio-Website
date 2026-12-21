#!/bin/sh
# Renders phones.html to a transparent 1600 by 1000 PNG with headless Chrome.
#
#   scripts/phone-mockup/render.sh <screens-dir> <out.png>
#
# <screens-dir> holds the screenshots named in phones.html's `screens` list; they stay out of the
# repo. Bricks' came from fewtone.com/images/Project_images/ (Bricks.png, Bricks_2.png,
# Bricks_3.png). Convert the PNG to WebP for public/projects (see projects.js, `shelf.picture`).
set -e
here=$(cd "$(dirname "$0")" && pwd)
screens=$(cd "$1" && pwd)
out=$2
work=$(mktemp -d)
trap 'rm -rf "$work"' EXIT
cp "$here/phones.html" "$work/index.html"
ln -s "$screens" "$work/screens"
"/Applications/Google Chrome.app/Contents/MacOS/Google Chrome" --headless=new --disable-gpu \
  --hide-scrollbars --default-background-color=00000000 --force-device-scale-factor=1 \
  --window-size=1600,1000 --virtual-time-budget=3000 --allow-file-access-from-files \
  --user-data-dir="$work/profile" --screenshot="$out" "file://$work/index.html" >/dev/null 2>&1
echo "$out"
