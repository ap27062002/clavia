#!/usr/bin/env bash
# Run, before a push, the PR checks of product-book-check.yml that a loop can break, on this branch's changes.
#
#   bash .claude/lb-loops/scripts/ci-local.sh     (exit 0 = all pass; prints each failure)
#
# 1. every changed .json file parses, and no changed file holds a git conflict marker
# 2. the gap list is what join.py builds (G14), and scan-gaps check.py has 0 blocking (G1, G2, G12, G15 ...)
# 3. the book check on the pages this branch changed (K24 and the rest)
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); cd "$R" || exit 1
git fetch -q origin main 2>/dev/null || true
fail=0
files=$(git diff --name-only --diff-filter=ACMR origin/main...HEAD; git diff --name-only --diff-filter=ACMR)
for f in $(printf '%s\n' $files | sort -u); do
  [ -f "$f" ] || continue
  case "$f" in
    *.json) python3 -c 'import json,sys; json.load(open(sys.argv[1]))' "$f" 2>/dev/null \
              || { echo "ci-local: $f: is not valid JSON (name JSON-lines files .jsonl)"; fail=1; } ;;
  esac
  grep -nE '^(<<<<<<< |>>>>>>> |=======$)' "$f" >/dev/null 2>&1 && { echo "ci-local: $f: holds a git conflict marker"; fail=1; }
done
SG=.claude/skills/scan-gaps/scripts
python3 "$SG/join.py" prd-work/gaps >/dev/null 2>&1 || true
if ! git diff --quiet -- prd/data/gaps.json prd-work/gaps/gaps.md; then
  echo "ci-local: gaps.json or gaps.md was not what join.py builds; join.py rewrote them: git add prd/data/gaps.json prd-work/gaps and commit (G14)"
  fail=1
fi
blk=$(python3 "$SG/check.py" prd-work/gaps --draft 2>&1 | grep -E '^G[0-9]+ block [1-9]')
[ -n "$blk" ] && { echo "ci-local: gap check blocks:"; echo "$blk"; fail=1; }
for d in $(printf '%s\n' $files | grep -E '^prd-work/gaps/done/.*\.json$' | sort -u); do
  [ -f "$d" ] || continue
  b=$(python3 "$SG/check.py" "$d" 2>&1 | grep -E '^G[0-9]+ block [1-9]')
  [ -n "$b" ] && { echo "ci-local: $d blocks:"; echo "$b"; fail=1; }
done
python3 .claude/skills/write-prd/book/scripts/build.py prd >/dev/null 2>&1
bk=$(python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main 2>&1 | grep -E ' block [1-9]')
[ -n "$bk" ] && { echo "ci-local: book check blocks on changed pages:"; echo "$bk" | head -20; fail=1; }
[ "$fail" = 0 ] && echo "ci-local: pass"
exit $fail
