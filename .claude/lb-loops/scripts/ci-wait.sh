#!/usr/bin/env bash
# Wait for a PR's checks, printing a line every minute (the sandbox kills a command silent for 5 minutes).
#
#   bash .claude/lb-loops/scripts/ci-wait.sh <branch> <out> [max minutes, default 30]
#   -> .loop/<out>.json {"checked": bool, "green": bool, "conflict": bool, "pending": bool, "failed": "<failing checks>"}
#
# Reads only (gh pr view); never merges. Always --repo: the sandbox origin is a proxy URL that gh cannot map to GitHub (2026-12-02: 116 of 125 runs never saw CI). checked is false when gh is missing or cannot see the PR.
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd); cd "$R" || exit 1
B="${1:?branch}"; OUT="${2:?out}"; MAX="${3:-30}"
mkdir -p .loop
write() { printf '%s\n' "$1" > ".loop/$OUT.json"; cat ".loop/$OUT.json"; exit 0; }
command -v gh >/dev/null 2>&1 || write '{"checked": false, "green": false, "conflict": false, "pending": false, "failed": "gh is not in the sandbox"}'
i=0
while :; do
  J=$(gh pr view "$B" --repo unify-apps/legal-brain --json mergeable,statusCheckRollup 2>/dev/null) || write '{"checked": false, "green": false, "conflict": false, "pending": false, "failed": "gh pr view could not read the PR"}'
  S=$(printf '%s' "$J" | node -e '
let d=""; process.stdin.on("data",c=>d+=c).on("end",()=>{
  const j=JSON.parse(d); const rs=j.statusCheckRollup||[]
  const st=r=>(r.conclusion||r.state||r.status||"").toUpperCase()
  const pending=rs.some(r=>["","PENDING","QUEUED","IN_PROGRESS","EXPECTED","WAITING"].includes(st(r)))
  const bad=rs.filter(r=>["FAILURE","ERROR","CANCELLED","TIMED_OUT","ACTION_REQUIRED","STARTUP_FAILURE"].includes(st(r))).map(r=>r.name||r.context)
  const conflict=j.mergeable==="CONFLICTING"
  console.log(JSON.stringify({checked:true,green:!pending&&!bad.length&&!conflict,conflict,pending,failed:bad.join(", ")}))})')
  echo "[ci $((i))m] $S"
  case "$S" in *'"pending":false'*) write "$S";; esac
  case "$S" in *'"conflict":true'*) write "$S";; esac
  i=$((i+1)); [ "$i" -ge "$MAX" ] && write "$S"
  sleep 60
done
