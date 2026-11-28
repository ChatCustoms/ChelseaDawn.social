#!/bin/sh
# Regenerates the share-preview image and app icons into public/.
# Uses Google Chrome (headless) to "screenshot" HTML templates.
# Run with:  npm run images     (macOS; only needed when the photo, name or icon changes)
set -e
cd "$(dirname "$0")/.."

CHROME="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
TMP="$(mktemp -d)"
shot() { # shot <url> <width> <height> <output.png>
  "$CHROME" --headless=new --disable-gpu --hide-scrollbars --allow-file-access-from-files \
    --default-background-color=00000000 --force-device-scale-factor=1 --window-size="$2,$3" --virtual-time-budget=2000 \
    --screenshot="$4" "$1" 2>/dev/null
}

# 1. Link preview image (1200×630, the size Facebook/iMessage/X expect)
shot "file://$PWD/scripts/og/og.html" 1200 630 public/og-image.png

# 2. Icons rendered from public/favicon.svg
for size in 180 32; do
  # iPhones put icons on a square and turn transparent corners black, so the
  # 180px icon gets the same sky gradient behind it; the 32px one stays round.
  if [ "$size" = 180 ]; then BG="linear-gradient(#ffc49b,#fdb5c9 55%,#4cc1c4)"; else BG=transparent; fi
  cat > "$TMP/icon.html" <<EOF
<body style="margin:0;background:$BG"><img src="file://$PWD/public/favicon.svg" width="$size" height="$size" style="display:block"></body>
EOF
  shot "file://$TMP/icon.html" "$size" "$size" "$TMP/icon-$size.png"
done
cp "$TMP/icon-180.png" public/apple-touch-icon.png  # iPhone home screen / Safari
cp "$TMP/icon-32.png"  public/favicon-32.png        # older browsers

rm -rf "$TMP"
echo "Updated public/og-image.png, public/apple-touch-icon.png, public/favicon-32.png"
