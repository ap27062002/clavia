#!/usr/bin/env bash
# oxlint on the app files this branch changed; fail only on errors main does not already have in that file.
#   bash .claude/lb-loops/scripts/lint-new.sh     (exit 0 = no new lint error)
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); cd "$R" || exit 1
git fetch -q origin main 2>/dev/null || true
f=$(git diff --name-only --diff-filter=ACMR origin/main...HEAD -- "app/src/*.ts" "app/src/*.tsx" | sed "s#^app/##")
[ -z "$f" ] && { echo "no changed app files to lint"; exit 0; }
cd app || exit 1
command -v oxlint >/dev/null || { echo "lint: oxlint not on PATH (source .loop/env.sh)"; exit 1; }
B=.lint-base; rm -rf "$B"; trap 'rm -rf "$B"' EXIT
# one diagnostic per line, without the path and line numbers, so a moved line still matches
msgs() { oxlint "$@" 2>&1 | sed 's/\x1b\[[0-9;]*m//g' | grep -E ':[0-9]+:[0-9]+: error ' | sed -E 's/^[^ ]+:[0-9]+:[0-9]+: //' ; }
fail=0
for x in $f; do
  [ -f "$x" ] || continue
  now=$(msgs "$x" | sort)
  [ -z "$now" ] && continue
  base=""
  if git cat-file -e "origin/main:app/$x" 2>/dev/null; then
    mkdir -p "$B/$(dirname "$x")"; git show "origin/main:app/$x" > "$B/$x"
    base=$(msgs "$B/$x" | sort)
  fi
  new=$(comm -23 <(printf '%s\n' "$now") <(printf '%s\n' "$base") | grep -v '^$')
  if [ -n "$new" ]; then echo "lint: $x: new errors:"; printf '  %s\n' "$new"; fail=1
  else echo "lint: $x: only errors main already has ($(printf '%s\n' "$now" | wc -l | tr -d ' '))"; fi
done
[ "$fail" = 0 ] && echo "lint: no new errors"
exit $fail
