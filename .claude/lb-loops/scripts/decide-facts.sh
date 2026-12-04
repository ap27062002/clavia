#!/usr/bin/env bash
# Facts the read-only decide step cannot look up itself (it has no shell), found by script first.
#
#   bash .claude/lb-loops/scripts/decide-facts.sh <LB-n>
#   -> .loop/decide-facts.json  {"key","gh","priorPrs":[{"number","title","state","merged","files":[...]}],"openPrs":n}
#   -> .loop/context/open-pr-files.tsv   one line per open PR: #<n> <tab> <title> <tab> <file> <file> ...
#
# decide reads both: question A (a merged PR already did it) and B (an open PR changes the same files).
# Best effort: always exits 0 and prints the JSON. Never prints a token.
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); cd "$R" || exit 0
mkdir -p .loop/context
K="${1:-}"
REPO=unify-apps/legal-brain
GH=false
# files of many PRs in one query gives GitHub 502s: try smaller pages
if command -v gh >/dev/null 2>&1; then
  for L in 60 30; do
    if gh pr list --repo "$REPO" --state open --limit "$L" --json number,title,files \
         --jq '.[] | "#\(.number)\t\(.title)\t\([.files[].path] | join(" "))"' > .loop/context/open-pr-files.tsv 2>.loop/context/decide-facts-gh.log; then
      GH=true; break
    fi
  done
fi
[ "$GH" = true ] || echo "gh not available; open PR files not listed" > .loop/context/open-pr-files.tsv
PRIOR='[]'
if [ "$GH" = true ] && [ -n "$K" ]; then
  PRIOR=$(gh pr list --repo "$REPO" --state all --search "$K in:title" --limit 10 \
    --json number,title,state,mergedAt,files 2>/dev/null) || PRIOR='[]'
  [ -n "$PRIOR" ] || PRIOR='[]'
fi
python3 - "$K" "$GH" "$PRIOR" <<'PY'
import json, sys
key, gh, prior = sys.argv[1], sys.argv[2] == "true", sys.argv[3]
try:
    prs = json.loads(prior)
except Exception:
    prs = []
out = []
for p in prs:
    out.append({"number": p.get("number"), "title": p.get("title"), "state": p.get("state"),
                "merged": bool(p.get("mergedAt")), "files": [f.get("path") for f in p.get("files") or []][:40]})
try:
    n = sum(1 for line in open(".loop/context/open-pr-files.tsv") if line.startswith("#"))
except Exception:
    n = 0
res = {"key": key, "gh": gh, "priorPrs": out, "openPrs": n, "openPrFiles": ".loop/context/open-pr-files.tsv"}
json.dump(res, open(".loop/decide-facts.json", "w"))
print(json.dumps(res))
PY
exit 0
