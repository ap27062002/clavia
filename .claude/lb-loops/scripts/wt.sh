#!/usr/bin/env bash
# Make (or reuse) a ready-to-run worktree for one Legal Brain ticket.
#
#   wt.sh <LB-n> [--qa]        -> prints: WT=<path> PORT=<port> BRANCH=<branch> LAUNCH=<name>
#
# - New branch lb-<n> from a fresh origin/main, in "<repo parent>/wt-lb-<n>". An existing worktree is reused as is.
# - Copies app/.env and app/.env.local from the main checkout (gitignored sign-in files; never printed).
# - node_modules: symlink to the main checkout's when app/package.json and app/bun.lock match it, else `bun install`.
# - Port: 5300 + (n % 400), moved up past any port already in use by another folder.
# - Adds/updates a "lb-<n>" entry in the main checkout's .claude/launch.json, so preview_start {name: "lb-<n>"} works.
# - --qa points this worktree's dev server at the QA tenant (API_PROXY_TARGET in its own .env.local).
# Never touches the main checkout's files other than .claude/launch.json.
set -euo pipefail

REPO="${LB_REPO:-$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")}"
key="${1:?usage: wt.sh <LB-n> [--qa]}"
n="${key#LB-}"; n="${n#lb-}"
[[ "$n" =~ ^[0-9]+$ ]] || { echo "wt.sh: not a ticket key: $key" >&2; exit 2; }
qa=0; [[ "${2:-}" == "--qa" ]] && qa=1

WT="$(dirname "$REPO")/wt-lb-$n"
BRANCH="lb-$n"

if [[ ! -d "$WT/.git" && ! -f "$WT/.git" ]]; then
  git -C "$REPO" fetch -q origin main
  if git -C "$REPO" show-ref --verify --quiet "refs/heads/$BRANCH"; then
    BRANCH="lb-$n-$(date +%m%d%H%M)"
  fi
  git -C "$REPO" worktree add -q -b "$BRANCH" "$WT" origin/main
else
  BRANCH="$(git -C "$WT" rev-parse --abbrev-ref HEAD)"
fi

for f in .env .env.local; do
  [[ -f "$REPO/app/$f" && ! -f "$WT/app/$f" ]] && cp "$REPO/app/$f" "$WT/app/$f"
done

if [[ $qa == 1 ]]; then
  touch "$WT/app/.env.local"
  grep -v '^API_PROXY_TARGET=' "$WT/app/.env.local" > "$WT/app/.env.local.tmp" || true
  echo 'API_PROXY_TARGET=https://qa.unifyapps.com' >> "$WT/app/.env.local.tmp"
  mv "$WT/app/.env.local.tmp" "$WT/app/.env.local"
fi

if [[ ! -e "$WT/app/node_modules" ]]; then
  if cmp -s "$REPO/app/package.json" "$WT/app/package.json" && cmp -s "$REPO/app/bun.lock" "$WT/app/bun.lock" \
     && [[ -d "$REPO/app/node_modules" ]]; then
    ln -s "$REPO/app/node_modules" "$WT/app/node_modules"
  else
    (cd "$WT/app" && bun install --frozen-lockfile >/dev/null 2>&1 || bun install >/dev/null)
  fi
fi

PORT=$((5300 + n % 400))
while lsof -nP -iTCP:"$PORT" -sTCP:LISTEN >/dev/null 2>&1; do
  pid="$(lsof -nP -t -iTCP:"$PORT" -sTCP:LISTEN | head -1)"
  cwd="$(lsof -a -p "$pid" -d cwd -Fn 2>/dev/null | sed -n 's/^n//p' | head -1)"
  [[ "$cwd" == "$WT"* ]] && break   # our own server is already up
  PORT=$((PORT + 1))
done

LAUNCH="lb-$n"
python3 - "$REPO/.claude/launch.json" "$LAUNCH" "$WT" "$PORT" <<'PY'
import json, sys
path, name, wt, port = sys.argv[1], sys.argv[2], sys.argv[3], int(sys.argv[4])
try:
    data = json.load(open(path))
except FileNotFoundError:
    data = {"version": "0.0.1", "configurations": []}
entry = {"name": name, "runtimeExecutable": "/bin/sh",
         "runtimeArgs": ["-c", f"cd '{wt}/app' && exec npx vite --port {port} --strictPort"], "port": port}
data["configurations"] = [c for c in data["configurations"] if c.get("name") != name] + [entry]
json.dump(data, open(path, "w"), indent=2)
PY

echo "WT=$WT PORT=$PORT BRANCH=$BRANCH LAUNCH=$LAUNCH"
