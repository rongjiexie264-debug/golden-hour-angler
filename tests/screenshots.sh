#!/usr/bin/env bash
set -euo pipefail
cd "$(dirname "$0")/.."
CHROME="${CHROME:-$HOME/.cache/ms-playwright/chromium_headless_shell-1200/chrome-headless-shell-linux64/chrome-headless-shell}"
GAME="file://$PWD/game/index.html"
mkdir -p screenshots
shot() {
  "$CHROME" --headless=new --no-sandbox --disable-gpu --hide-scrollbars \
    --window-size=1400,900 --force-device-scale-factor=1 \
    --virtual-time-budget=4000 \
    --screenshot="/tmp/$1.png" "$GAME#$2" 2>/dev/null
  python3 -c "from PIL import Image; im=Image.open('/tmp/$1.png').convert('RGB'); im.save('screenshots/$1.jpg',quality=82,optimize=True)"
  echo "screenshots/$1.jpg"
}
shot 01-golden-catch-counted "seed=7&shot=catch"
shot 02-reeling-the-pike "seed=7&shot=play"
shot 03-catch-log-day-worth "seed=7&shot=log"
shot 04-tackle-shop "seed=7&shot=shop"
ls -la screenshots/
