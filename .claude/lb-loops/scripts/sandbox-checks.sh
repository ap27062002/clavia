#!/usr/bin/env bash
# Run a set of checks in an AI Factory sandbox and write .loop/<out>.json.
#
#   bash .claude/lb-loops/scripts/sandbox-checks.sh <out> <check>...
#   checks: book (build.py + check.py on prd/), types (tsc -b), lint (oxlint), tests (vitest run), build (vite build)
#   -> {"green": bool, "<check>": bool, ..., "failed": "<the first failed check and its log tail>"}
#
# Runs sandbox-setup.sh first when the sandbox was replaced (no .loop/setup.json). Each check runs in
# the background and prints a line every 30 s, because the sandbox kills a command silent for 5 minutes.
# Logs stay in .loop/check-<check>.log; a failed check prints its tail here too, since logs vanish
# with the sandbox. Always exits 0: the loop reads green from the json.
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
cd "$R" || exit 1
OUT="${1:?usage: sandbox-checks.sh <out> <check>...}"; shift
[ -f .loop/setup.json ] && [ -f .loop/env.sh ] || bash .claude/lb-loops/scripts/sandbox-setup.sh
. .loop/env.sh

cmd_for() {
  case "$1" in
    book)  echo "python3 .claude/skills/write-prd/book/scripts/build.py prd && python3 .claude/skills/write-prd/book/scripts/check.py prd" ;;
    types) echo "cd app && tsc -b" ;;
    lint)  echo "cd app && oxlint" ;;
    tests) echo "cd app && vitest run" ;;
    build) echo "cd app && vite build" ;;
    *) return 1 ;;
  esac
}

declare -A RES
failed=""
for c in "$@"; do
  C=$(cmd_for "$c") || { echo "unknown check $c"; RES[$c]=false; continue; }
  log=".loop/check-$c.log"
  ( bash -c "$C"; echo "exit=$?" ) > "$log" 2>&1 &
  pid=$! t=0
  while kill -0 "$pid" 2>/dev/null; do
    sleep 10; t=$((t + 10))
    [ $((t % 30)) = 0 ] && echo "[$c] ${t}s: $(tail -1 "$log" | cut -c1-160)"
    [ "$t" -ge 1500 ] && { kill "$pid" 2>/dev/null; echo "exit=timeout" >> "$log"; break; }
  done
  wait "$pid" 2>/dev/null
  if tail -1 "$log" | grep -qx 'exit=0'; then RES[$c]=true; echo "[$c] pass"
  else
    RES[$c]=false; echo "[$c] FAIL"; tail -25 "$log"
    [ -z "$failed" ] && failed="$c: $(tail -12 "$log" | tr '\n' ' ' | tail -c 1200)"
  fi
done

node -e '
const [out, failed, ...pairs] = process.argv.slice(1)
const o = {}; let green = true
for (const p of pairs) { const [k, v] = p.split("="); o[k] = v === "true"; if (v !== "true") green = false }
require("fs").writeFileSync(`.loop/${out}.json`, JSON.stringify({ green, ...o, failed }) + "\n")
' "$OUT" "$failed" $(for c in "$@"; do printf '%s=%s ' "$c" "${RES[$c]}"; done)
cat ".loop/$OUT.json"
exit 0
