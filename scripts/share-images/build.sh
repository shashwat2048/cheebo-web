#!/bin/sh
# Renders the link-preview cards from template.html into the app's
# opengraph-image.jpg files. Needs Google Chrome and macOS `sips`.
#   sh scripts/share-images/build.sh            # every card
#   sh scripts/share-images/build.sh creators   # only the named ones
set -e
cd "$(dirname "$0")"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
app=../../src/app
tmp=$(mktemp -d)
only=" $* "

render() { # <variant> <route folder>
  case "$only" in "  " | *" $1 "*) ;; *) return ;; esac
  "$chrome" --headless=new --hide-scrollbars --force-device-scale-factor=1 \
    --no-first-run --disable-extensions --disable-background-networking --disable-component-update \
    --window-size=1200,630 --virtual-time-budget=3000 --allow-file-access-from-files \
    --user-data-dir="$tmp/profile" --screenshot="$tmp/$1.png" \
    "file://$PWD/template.html?v=$1" >/dev/null 2>&1
  sips -s format jpeg -s formatOptions 88 "$tmp/$1.png" --out "$app/$2/opengraph-image.jpg" >/dev/null
  echo "$2/opengraph-image.jpg"
}

render home .
render creators "(site)/creators"
render live "(site)/live"
render products "(site)/products"
render explore "(site)/explore"
render pricing "(site)/pricing"
render safety "(site)/safety"
render download "(site)/download"
rm -rf "$tmp"
