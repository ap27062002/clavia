#!/usr/bin/env bash
# Write the context files the sweep's read-only sort step reads, for a run with no setup stage.
#
#   bash .claude/lb-loops/scripts/sweep-context.sh   -> .loop/context/{open-prs.tsv,branches.txt,main-log.txt}
#
# Same files and format as part 8 of sandbox-setup.sh, without the install and dev server.
# Best effort: always exits 0 and prints one JSON line {"prs":n,"branches":n,"mainLog":n,"gh":bool}.
# Never prints a token.
set -u
R=$(git rev-parse --show-toplevel 2>/dev/null || pwd)
C="$R/.loop/context"
mkdir -p "$C"
EX="$(git -C "$R" rev-parse --git-path info/exclude 2>/dev/null || echo .git/info/exclude)"
mkdir -p "$(dirname "$EX")"; grep -qxF '.loop/' "$EX" 2>/dev/null || echo '.loop/' >> "$EX"
GH=false
if command -v gh >/dev/null 2>&1 && gh pr list --repo unify-apps/legal-brain --state open --limit 200 --json number,title,headRefName,updatedAt \
     --jq '.[] | "#\(.number)\t\(.headRefName)\t\(.updatedAt[:10])\t\(.title)"' > "$C/open-prs.tsv" 2>"$C/gh.log"; then
  GH=true
else
  echo "gh not available or not signed in; open PRs not listed" > "$C/open-prs.tsv"
fi
git -C "$R" fetch -q origin main 2>/dev/null || true
git -C "$R" ls-remote --heads origin 2>/dev/null | sed 's#.*refs/heads/##' | sort > "$C/branches.txt" || : > "$C/branches.txt"
git -C "$R" log --oneline -200 origin/main > "$C/main-log.txt" 2>/dev/null || : > "$C/main-log.txt"
P=0; [ $GH = true ] && P=$(wc -l < "$C/open-prs.tsv" | tr -d ' ')
printf '{"prs": %s, "branches": %s, "mainLog": %s, "gh": %s}\n' "$P" \
  "$(wc -l < "$C/branches.txt" | tr -d ' ')" "$(wc -l < "$C/main-log.txt" | tr -d ' ')" "$GH"
exit 0
