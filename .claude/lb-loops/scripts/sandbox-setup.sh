#!/usr/bin/env bash
# Get an AI Factory sandbox (Linux, fresh checkout, no desktop) ready for the Legal Brain loops.
#
#   bash .claude/lb-loops/scripts/sandbox-setup.sh     -> writes .loop/setup.json, prints it last
#
# Safe to run again: each part is skipped when it is already done. A loop step runs it again when
# .loop/setup.json or .loop/dev.sh is missing, because the sandbox can be replaced mid-run.
# It writes, all under .loop/ (kept out of git through .git/info/exclude):
#   env.sh    PATH (bun, node, app bins), CHROME_PATH, NO_PROXY. Every step runs `. .loop/env.sh` first.
#   dev.sh    `bash .loop/dev.sh [route]`: starts the Vite dev server on 127.0.0.1:5173 when it is down
#             (app/.env proxies /api and /auth to QA), waits for it and warms the route.
#   chrome    headless Chromium with --no-zygote (user namespaces are off in the sandbox).
#   pw/       playwright-core, for steps whose own browser tools cannot reach 127.0.0.1.
#   setup.json {green, installed, bun, chrome, devserver, baselineTypes, failed}
# green is installed && devserver. chrome and baselineTypes only inform.
# The app installs with bun (app/bun.lock and its patchedDependencies), never pnpm or npm.
# Long parts run in the background and print a line every 30 s: the sandbox kills a silent command.
# Never prints a secret or the value of a proxy setting.
set -u

R=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
L="$R/.loop"
mkdir -p "$L"
cd "$R" || exit 1
EX="$(git rev-parse --git-path info/exclude 2>/dev/null || echo .git/info/exclude)"
mkdir -p "$(dirname "$EX")"; grep -qxF '.loop/' "$EX" 2>/dev/null || echo '.loop/' >> "$EX"

BUN_VERSION=1.3.11          # as .github/workflows/storybook-deploy.yml
PW_VERSION=1.56.1           # playwright-core, only for the browser fallback

export HUSKY=0 UNIFY_SKIP_GIT_HOOKS=1 CI=1
export PATH="$R/app/node_modules/.bin:$HOME/.bun/bin:$HOME/.node/bin:$PATH"
export NO_PROXY="127.0.0.1,localhost${NO_PROXY:+,$NO_PROXY}" no_proxy="127.0.0.1,localhost${no_proxy:+,$no_proxy}"
echo "proxy settings present (names only): $(env | grep -io '^[a-z_]*proxy[a-z_]*=' | tr -d '=' | sort -u | tr '\n' ' ')"

failed=""
fail() { [ -z "$failed" ] && failed="$1"; echo "FAILED: $1"; }

# run <name> <timeout s> <cmd...>: in the background, log to .loop/<name>.log, a line every 30 s
run() {
  local name="$1" limit="$2"; shift 2
  local log="$L/$name.log"
  ( "$@"; echo "exit=$?" ) > "$log" 2>&1 &
  local pid=$! t=0
  while kill -0 "$pid" 2>/dev/null; do
    sleep 10; t=$((t + 10))
    [ $((t % 30)) = 0 ] && echo "[$name] ${t}s: $(tail -1 "$log" 2>/dev/null | cut -c1-160)"
    if [ "$t" -ge "$limit" ]; then kill "$pid" 2>/dev/null; echo "exit=timeout" >> "$log"; break; fi
  done
  wait "$pid" 2>/dev/null
  if tail -1 "$log" | grep -qx 'exit=0'; then return 0; fi
  echo "--- tail of .loop/$name.log"; tail -20 "$log"; return 1
}

# 0. start the Chromium download now (resumable curl, in the background) so it runs while bun installs
bash "$R/.claude/lb-loops/scripts/chrome-ensure.sh" --start || true

# 1. bun
if ! command -v bun >/dev/null 2>&1; then
  run bun-get 300 npm install -g --prefix "$HOME/.node" "bun@$BUN_VERSION" --no-audit --no-fund \
    || run bun-get2 300 bash -c "curl -fsSL https://bun.sh/install | bash -s bun-v$BUN_VERSION"
fi
BUN=false; command -v bun >/dev/null 2>&1 && BUN=true && echo "bun $(bun --version)"
[ $BUN = true ] || fail "bun could not be installed (see .loop/bun-get.log)"

# 2. app dependencies, from app/bun.lock as committed
INSTALLED=false
need_bins() { for b in vite tsc vitest oxlint; do [ -x "$R/app/node_modules/.bin/$b" ] || return 1; done; }
if [ $BUN = true ]; then
  if need_bins && [ -f "$L/installed.ok" ]; then INSTALLED=true
  else
    ( cd app && run install 900 bun install --frozen-lockfile --no-progress ) \
      || { sleep 20; ( cd app && run install 900 bun install --frozen-lockfile --no-progress ); }
    need_bins || ( cd app && run install-force 900 bun install --frozen-lockfile --force --no-progress )
    need_bins && INSTALLED=true && touch "$L/installed.ok"
  fi
fi
[ $INSTALLED = true ] || fail "bun install --frozen-lockfile in app/ (see .loop/install.log)"

# 3. headless Chromium (only needed when a step drives Playwright itself). The download began at step 0;
# wait for what is left, capped at 6 minutes so setup stays short. When it is not done, chrome is false
# and the first browser step runs chrome-ensure.sh again, which resumes the same part-file.
[ -d "$L/pw/node_modules/playwright-core" ] || run pw-core 300 npm install --prefix "$L/pw" "playwright-core@$PW_VERSION" --no-audit --no-fund || true
CHROME=false
bash "$R/.claude/lb-loops/scripts/chrome-ensure.sh" 360 && CHROME=true
echo "chrome: $CHROME"

# 4. env.sh, for every later step
cat > "$L/env.sh" <<ENV
export HUSKY=0 UNIFY_SKIP_GIT_HOOKS=1 CI=1
export PATH="$R/app/node_modules/.bin:\$HOME/.bun/bin:\$HOME/.node/bin:\$PATH"
export NO_PROXY="$NO_PROXY" no_proxy="$no_proxy"
export CHROME_PATH="$L/chrome" NODE_PATH="$L/pw/node_modules" PLAYWRIGHT_BROWSERS_PATH="$L/ms-playwright"
export LB_DEV_URL="http://127.0.0.1:5173"
ENV

# 5. dev.sh: idempotent, any step can run it
cat > "$L/dev.sh" <<'DEV'
#!/usr/bin/env bash
# bash .loop/dev.sh [route]  -> the Vite dev server answers on 127.0.0.1:5173 and the route is warm
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
. "$R/.loop/env.sh"
U="http://127.0.0.1:5173"; ROUTE="${1:-/}"
up() { [ "$(curl -s -o /dev/null -w '%{http_code}' --max-time 5 "$U/")" != 000 ]; }
if ! up; then
  pkill -f 'vite.*--port 5173' 2>/dev/null; sleep 1
  S=""; command -v setsid >/dev/null 2>&1 && S=setsid
  ( cd "$R/app" && $S nohup vite --host 127.0.0.1 --port 5173 --strictPort > "$R/.loop/dev.log" 2>&1 < /dev/null & )
  i=0; until up; do i=$((i+1)); [ $i -ge 60 ] && { echo "dev server did not start"; tail -20 "$R/.loop/dev.log"; exit 1; }; sleep 2; done
fi
# the first request of a route makes Vite transform it; wait until it answers
i=0; while :; do
  c=$(curl -s -o /dev/null -w '%{http_code}' --max-time 60 "$U$ROUTE"); [ "$c" != 000 ] && break
  i=$((i+1)); [ $i -ge 40 ] && { echo "route $ROUTE does not answer"; tail -20 "$R/.loop/dev.log"; exit 1; }; sleep 10
done
# main.tsx pulls the module graph; one fetch makes the first browser load fast
curl -s -o /dev/null --max-time 240 "$U/src/main.tsx" || true
echo "dev server up: $U$ROUTE ($c)"
DEV
chmod +x "$L/dev.sh"

# 6. smoke: the dev server starts and the proxy reaches QA
DEVSERVER=false
if [ $INSTALLED = true ]; then
  bash "$L/dev.sh" / && DEVSERVER=true
  if [ $DEVSERVER = true ]; then
    P=$(curl -s -o /dev/null -w '%{http_code}' --max-time 30 http://127.0.0.1:5173/api/user-context)
    echo "proxy to QA answered /api/user-context with $P (401 without a session is fine; 000 or 5xx means no way out to QA)"
  fi
fi
[ $DEVSERVER = true ] || fail "the Vite dev server did not answer on 127.0.0.1:5173 (see .loop/dev.log)"

# 7. baseline types on the clean checkout, so a step can tell a broken install from its own errors
BASE=null
if [ $INSTALLED = true ] && [ ! -f "$L/baseline-types.txt" ]; then
  ( cd app && run baseline-types 900 tsc -b ) && echo true > "$L/baseline-types.txt" || echo false > "$L/baseline-types.txt"
fi
[ -f "$L/baseline-types.txt" ] && BASE=$(cat "$L/baseline-types.txt")

GREEN=false; [ $INSTALLED = true ] && [ $DEVSERVER = true ] && GREEN=true
F=$(printf '%s' "$failed" | tr '"\\' "' ")
# 8. context for steps whose agent has no shell (explorer, reviewer, writer): open PRs and branches, best effort
mkdir -p "$L/context"
if command -v gh >/dev/null 2>&1 && gh pr list --repo unify-apps/legal-brain --state open --limit 200 --json number,title,headRefName,updatedAt \
     --jq '.[] | "#\(.number)\t\(.headRefName)\t\(.updatedAt[:10])\t\(.title)"' > "$L/context/open-prs.tsv" 2>"$L/context/gh.log"; then
  echo "context: $(wc -l < "$L/context/open-prs.tsv" | tr -d ' ') open PRs"
else
  echo "gh not available or not signed in; open PRs not listed" > "$L/context/open-prs.tsv"
fi
git ls-remote --heads origin 2>/dev/null | sed 's#.*refs/heads/##' | sort > "$L/context/branches.txt" \
  && echo "context: $(wc -l < "$L/context/branches.txt" | tr -d ' ') remote branches"
git log --oneline -60 origin/main > "$L/context/main-log.txt" 2>/dev/null || true

CV=$(tr -d '"\\' < "$L/chrome-version.txt" 2>/dev/null | head -1)
printf '{"green": %s, "installed": %s, "bun": %s, "chrome": %s, "chromeVersion": "%s", "devserver": %s, "baselineTypes": %s, "failed": "%s"}\n' \
  $GREEN $INSTALLED $BUN $CHROME "$CV" $DEVSERVER "$BASE" "$F" > "$L/setup.json"
cat "$L/setup.json"
exit 0
