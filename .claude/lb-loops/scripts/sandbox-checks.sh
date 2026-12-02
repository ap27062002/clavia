#!/usr/bin/env bash
# Run a set of checks in an AI Factory sandbox and write .loop/<out>.json.
#
#   bash .claude/lb-loops/scripts/sandbox-checks.sh <out> <check>...
#   checks: ci (ci-local.sh: the PR's JSON, conflict-marker, gap-list and changed-pages book checks), book (build.py + check.py on the prd/ pages this run changed), types (tsc -b), lint (oxlint on the app files this run changed), tests (vitest run), build (vite build)
#   -> {"green": bool, "<check>": bool, ..., "failed": "<the first failed check and its log tail>", "flaky": "<test files that failed once and passed alone>", "failsOnBase": "<test files that fail on origin/<base> too>"}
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
    ci)    echo "bash .claude/lb-loops/scripts/ci-local.sh" ;;
    # only the pages this run changed (and the pages linked to them): main's own book drift must not turn
    # every run red (2026-12-02: book red in 39 check runs; main sits at its known-fault limits). build.py
    # rebuilds generated/ first, so K36 (skipped in a narrow run) is not needed; CI still runs the full book.
    book)  echo "python3 .claude/skills/write-prd/book/scripts/build.py prd && python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/$(cat .loop/base 2>/dev/null || echo main)" ;;
    types) echo "cd app && tsc -b" ;;
    # only the app files this run changed: main carries lint errors of its own, and a run must not
    # go red on them or "fix" files it never touched
    # and only the errors this run added: a changed file can carry an error main already has (#878, 2026-11-29)
    lint)  echo 'bash .claude/lb-loops/scripts/lint-new.sh' ;;
    tests) echo "cd app && vitest run" ;;
    build) echo "cd app && vite build" ;;
    *) return 1 ;;
  esac
}

declare -A RES
failed=""; flaky=""; failsOnBase=""
# A check that already passed clean on this exact tree is not run again: checks, regression and
# final_checks ran the same types and tests up to three times per run, ~8 min each (2026-12-02 time
# analysis). Only a clean pass is kept (no flaky, no failsOnBase), and only with no uncommitted change.
TREE=$(git rev-parse 'HEAD^{tree}' 2>/dev/null || echo "")
DIRTY=$(git status --porcelain --untracked-files=no 2>/dev/null | head -1)
mkdir -p .loop/pass-cache
for c in "$@"; do
  C=$(cmd_for "$c") || { echo "unknown check $c"; RES[$c]=false; continue; }
  log=".loop/check-$c.log"; failfiles=""
  cache=".loop/pass-cache/$c-$TREE"
  if [ -n "$TREE" ] && [ -z "$DIRTY" ] && [ -f "$cache" ]; then
    RES[$c]=true; echo "[$c] pass (same tree passed in $(cat "$cache"); not run again)"; continue
  fi
  f0="$flaky$failsOnBase"
  ( bash -c "$C"; echo "exit=$?" ) > "$log" 2>&1 &
  pid=$! t=0
  while kill -0 "$pid" 2>/dev/null; do
    sleep 10; t=$((t + 10))
    [ $((t % 30)) = 0 ] && echo "[$c] ${t}s: $(tail -1 "$log" | cut -c1-160)"
    [ "$t" -ge 1500 ] && { kill "$pid" 2>/dev/null; echo "exit=timeout" >> "$log"; break; }
  done
  wait "$pid" 2>/dev/null
  # tests: a timing test can fail on a busy sandbox. Run only the failed files once more; when they pass
  # alone, the check passes and the files are named in "flaky" for the PR, not hidden.
  if [ "$c" = tests ] && ! tail -1 "$log" | grep -qx 'exit=0'; then
    files=$(sed 's/\x1b\[[0-9;]*m//g' "$log" | grep -oE 'FAIL +(\|[^|]*\| +)?src/[^ >]+' | grep -oE 'src/[^ >]+' | sort -u | tr '\n' ' ')
    failfiles="$files"
    if [ -n "$files" ]; then
      echo "[tests] again, only the failed files: $files"
      ( cd app && vitest run $files; echo "exit=$?" ) > ".loop/check-tests-again.log" 2>&1
      tail -1 .loop/check-tests-again.log | grep -qx 'exit=0' && { flaky="$files"; echo "exit=0" >> "$log"; }
    fi
    # still red: run the same files on origin/main. Red there too = main's own break, not this run's. The
    # check passes and the files are named in "failsOnBase", so a run never fixes main's test inside its
    # ticket PR (two PRs then make the same edit and conflict, #1182/#1183, 2026-12-01).
    if [ -n "$files" ] && ! tail -1 "$log" | grep -qx 'exit=0'; then
      B=$(cat .loop/base 2>/dev/null || echo main); MW="$(mktemp -d)/main"
      git fetch -q origin "+refs/heads/$B:refs/remotes/origin/$B" 2>/dev/null || true
      if git worktree add -q --detach "$MW" "origin/$B" 2>/dev/null; then
        ln -s "$R/app/node_modules" "$MW/app/node_modules"
        onmain=""
        for f in $files; do [ -f "$MW/app/$f" ] && onmain="$onmain $f"; done
        if [ -n "$onmain" ]; then
          echo "[tests] on origin/$B, the same files:$onmain"
          ( cd "$MW/app" && vitest run $onmain; echo "exit=$?" ) > ".loop/check-tests-base.log" 2>&1
          # every failing file must exist on main and fail there too
          if [ "$(echo $onmain | wc -w)" = "$(echo $files | wc -w)" ] && ! tail -1 .loop/check-tests-base.log | grep -qx 'exit=0'; then
            failsOnBase="$files"; echo "exit=0" >> "$log"
          fi
        fi
        git worktree remove --force "$MW" 2>/dev/null || true
      fi
    fi
  fi
  if tail -1 "$log" | grep -qx 'exit=0'; then RES[$c]=true; echo "[$c] pass"
    [ -n "$TREE" ] && [ -z "$DIRTY" ] && [ "$f0" = "$flaky$failsOnBase" ] && echo "$OUT" > "$cache"
  else
    RES[$c]=false; echo "[$c] FAIL"; tail -25 "$log"
    # name the failing test files first: the summary tail alone does not say which file broke
    named=""; [ "$c" = tests ] && [ -n "${failfiles:-}" ] && named="failing files: $failfiles; "
    [ -z "$failed" ] && failed="$c: $named$(tail -12 "$log" | sed 's/\x1b\[[0-9;]*m//g' | tr '\n' ' ' | tail -c 1200)"
  fi
done

node -e '
const [out, failed, flaky, failsOnBase, ...pairs] = process.argv.slice(1)
const o = {}; let green = true
for (const p of pairs) { const [k, v] = p.split("="); o[k] = v === "true"; if (v !== "true") green = false }
require("fs").writeFileSync(`.loop/${out}.json`, JSON.stringify({ green, ...o, failed, flaky: flaky.trim(), failsOnBase: failsOnBase.trim() }) + "\n")
' "$OUT" "$failed" "$flaky" "$failsOnBase" $(for c in "$@"; do printf '%s=%s ' "$c" "${RES[$c]}"; done)
cat ".loop/$OUT.json"
exit 0
