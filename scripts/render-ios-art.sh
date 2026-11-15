#!/usr/bin/env bash
# Renders the iOS app icon and launch image from design/ sources.
# Requires rsvg-convert (brew install librsvg) and macOS sips.
# App Store icons must be 1024x1024 with no alpha channel, so the PNG is
# round-tripped through JPEG (which has no alpha) before being written back.
set -euo pipefail
cd "$(dirname "$0")/.."
ICON=ios/App/App/Assets.xcassets/AppIcon.appiconset/AppIcon-512@2x.png
SPLASH_DIR=ios/App/App/Assets.xcassets/Splash.imageset
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT

rsvg-convert -w 1024 -h 1024 design/app-icon/reset-icon.svg -o "$TMP/icon.png"
sips -s format jpeg -s formatOptions 100 "$TMP/icon.png" --out "$TMP/icon.jpg" >/dev/null
sips -s format png "$TMP/icon.jpg" --out "$ICON" >/dev/null

# Launch image: plain app background so launch blends into the first screen.
printf '<svg xmlns="http://www.w3.org/2000/svg" width="2732" height="2732"><rect width="2732" height="2732" fill="#faf8f3"/></svg>' > "$TMP/splash.svg"
rsvg-convert "$TMP/splash.svg" -o "$TMP/splash.png"
sips -s format jpeg "$TMP/splash.png" --out "$TMP/splash.jpg" >/dev/null
for f in splash-2732x2732.png splash-2732x2732-1.png splash-2732x2732-2.png; do
  sips -s format png "$TMP/splash.jpg" --out "$SPLASH_DIR/$f" >/dev/null
done
sips -g pixelWidth -g pixelHeight -g hasAlpha "$ICON"
