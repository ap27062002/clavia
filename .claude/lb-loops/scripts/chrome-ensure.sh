#!/usr/bin/env bash
# chrome-ensure.sh [limit seconds, default 900] [--start]: make .loop/chrome, a headless Chromium wrapped with
# --no-zygote (user namespaces are off in the sandbox). Safe to run again from any step.
#
#   --start   start (or go on with) the download in the background and return at once; setup uses it so
#             the download runs while bun installs. A later call without --start waits for it.
#
# 1. Reuse a headless shell that is already on the machine, any version: the sandbox image may carry one.
# 2. Else fetch Playwright's own chromium-headless-shell zip with curl -C -, into this run's own .loop/,
#    trying Playwright's CDN mirrors in turn. curl resumes a part-file, so a download killed by a step's
#    time limit goes on in the next step instead of starting over (Playwright's installer cannot, and a
#    killed install leaves a __dirlock that fails every later one).
# 3. Unzip with unzip, or python3 when unzip is missing, and smoke-test with --dump-dom about:blank.
# Prints a line every 30 s (a silent command is killed after 5 minutes) and ends with "chrome: true|false".
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
L="$R/.loop"; mkdir -p "$L"
LIMIT=900; START=false
for a in "$@"; do case "$a" in --start) START=true ;; *[0-9]*) LIMIT="$a" ;; esac; done
REV=1194                     # chromium-headless-shell revision of playwright-core 1.56.1 (browsers.json)
export PLAYWRIGHT_BROWSERS_PATH="$L/ms-playwright"
DIR="$PLAYWRIGHT_BROWSERS_PATH/chromium_headless_shell-$REV"
ZIP="$L/chrome-dl/headless-shell-$REV.zip"
mkdir -p "$L/chrome-dl" "$PLAYWRIGHT_BROWSERS_PATH"
case "$(uname -m)" in aarch64|arm64) FILE=chromium-headless-shell-linux-arm64.zip ;; *) FILE=chromium-headless-shell-linux.zip ;; esac
MIRRORS="https://cdn.playwright.dev/dbazure/download/playwright https://playwright.download.prss.microsoft.com/dbazure/download/playwright https://cdn.playwright.dev"

find_shell() {
  # 1. the sandbox image's own Chromium (arm64 runners ship it; ai-factory loops use it every run),
  # 2. any Playwright headless shell already on the machine, any revision, 3. our own download
  for d in /opt/ua-browser "$PLAYWRIGHT_BROWSERS_PATH" "$HOME/.cache/ms-playwright" /ms-playwright /root/.cache/ms-playwright; do
    [ -d "$d" ] || continue
    find -L "$d" -maxdepth 3 -type f \( -name headless_shell -o -name chrome-headless-shell \) -perm -u+x 2>/dev/null | sort | tail -1
  done | head -1
}
smoke() {
  # --no-zygote and --no-sandbox: user namespaces are off in the sandbox (else credentials.cc / zygote crash)
  printf '#!/bin/sh\nexec "%s" --no-zygote --no-sandbox --disable-gpu --disable-dev-shm-usage "$@"\n' "$1" > "$L/chrome"; chmod +x "$L/chrome"
  "$L/chrome" --headless --dump-dom about:blank >/dev/null 2>"$L/chrome-smoke.log" || return 1
  "$L/chrome" --version 2>/dev/null | head -1 > "$L/chrome-version.txt"
  # the way the loop really drives it: playwright-core launch + a page, when playwright-core is installed
  local pw="$L/pw/node_modules/playwright-core/index.mjs"
  [ -f "$pw" ] || return 0
  node --input-type=module -e "
    const { chromium } = await import('$pw');
    const b = await chromium.launch({ executablePath: '$L/chrome', args: ['--no-zygote'] });
    const p = await b.newPage(); await p.goto('about:blank'); await b.close();" >>"$L/chrome-smoke.log" 2>&1
}
done_ok() { BIN=$(find_shell); [ -n "$BIN" ] && smoke "$BIN" && { echo "chrome: true ($BIN)"; exit 0; }; }

done_ok

# the downloader: one curl per mirror, resuming the part-file; writes .ok when the zip is whole
fetch() {
  for m in $MIRRORS; do
    curl -fL -C - --retry 3 --retry-delay 2 --connect-timeout 20 -sS -o "$ZIP.part" "$m/builds/chromium/$REV/$FILE" \
      && mv "$ZIP.part" "$ZIP" && echo ok > "$ZIP.ok" && return 0
    echo "mirror failed: $m"
  done
  return 1
}
# a curl still writing the part-file (it can outlive the bash that started it): never start a second one
running() { pgrep -f "headless-shell-$REV.zip.part" >/dev/null 2>&1; }

if [ ! -f "$ZIP.ok" ] && ! running; then
  S=""; command -v setsid >/dev/null 2>&1 && S=setsid
  export -f fetch; export ZIP REV FILE MIRRORS
  $S nohup bash -c fetch > "$L/chrome-dl/curl.log" 2>&1 < /dev/null &
  echo $! > "$L/chrome-dl/pid"
  echo "[chromium] download started ($FILE, resumes from $(du -k "$ZIP.part" 2>/dev/null | cut -f1 || echo 0) KB)"
fi
$START && { echo "chrome: pending"; exit 0; }

t=0
while [ ! -f "$ZIP.ok" ] && running && [ "$t" -lt "$LIMIT" ]; do
  sleep 10; t=$((t + 10))
  [ $((t % 30)) = 0 ] && echo "[chromium] ${t}s: $(du -m "$ZIP.part" 2>/dev/null | cut -f1 || echo 0) MB of ~106"
done
if [ ! -f "$ZIP.ok" ]; then
  echo "chrome: false (download not finished in ${LIMIT}s; run this again to go on from $(du -m "$ZIP.part" 2>/dev/null | cut -f1 || echo 0) MB)"
  tail -3 "$L/chrome-dl/curl.log" 2>/dev/null; exit 1
fi

# a whole zip or start again: a part-file that two writers touched is not one
zip_ok() { if command -v unzip >/dev/null 2>&1; then unzip -tqq "$ZIP" >/dev/null 2>&1
           else python3 -c "import sys,zipfile; sys.exit(zipfile.ZipFile(sys.argv[1]).testzip() is not None)" "$ZIP" 2>/dev/null; fi; }
if ! zip_ok; then
  rm -f "$ZIP" "$ZIP.ok" "$ZIP.part"
  echo "chrome: false (the zip was broken and is deleted; run this again to download it afresh)"; exit 1
fi
rm -rf "$DIR"; mkdir -p "$DIR"
if command -v unzip >/dev/null 2>&1; then unzip -q -o "$ZIP" -d "$DIR"
else python3 - "$ZIP" "$DIR" <<'PY'
import sys, zipfile, os
z = zipfile.ZipFile(sys.argv[1])
for i in z.infolist():
    p = z.extract(i, sys.argv[2])
    mode = (i.external_attr >> 16) & 0o777
    if mode: os.chmod(p, mode)
PY
fi
find "$DIR" -type f \( -name headless_shell -o -name chrome-headless-shell -o -name '*.so*' \) -exec chmod u+x {} + 2>/dev/null
done_ok
echo "chrome: false (unzipped but the smoke test failed)"; tail -5 "$L/chrome-smoke.log" 2>/dev/null
exit 1
