#!/usr/bin/env bash
# Bring a Legal Brain worktree up to date with origin/main, resolving the book's generated files by script.
#
#   sync_main.sh <worktree>     (exit 0 = merged and book check clean; 3 = a real conflict, merge aborted)
#
# exit 1 = the book check blocks on a page this branch changed.
# Generated files (prd/generated/*, prd/answers/*, prd/00-contents.md): take main's copy, then rebuild.
# The gap list (prd-work/gaps/gaps.json, gaps.md): take main's copy, then join.py rebuilds it from done/ (CI G14).
# Append-only files (prd-work/pm/answers.md, prd/CHANGES.md, prd-work/gaps/*.md): union of both sides.
# Any other conflict: abort the merge and print the files, for a person or the agent to resolve by reading them.
set -euo pipefail
WT="${1:?usage: sync_main.sh <worktree>}"
cd "$WT"
T="$(mktemp -d)"; trap 'rm -rf "$T"' EXIT
git fetch -q origin main
if git merge --no-edit -q origin/main 2>/dev/null; then
  :
else
  other=()
  while IFS= read -r f; do
    case "$f" in
      prd/generated/*|prd/answers/*|prd/00-contents.md|prd-work/gaps/gaps.json|prd-work/gaps/gaps.md)
        git checkout --theirs -- "$f"; git add "$f" ;;
      prd-work/pm/answers.md|prd/CHANGES.md|prd-work/gaps/*.md)
        git show ":1:$f" > "$T"/base 2>/dev/null || : > "$T"/base
        git show ":2:$f" > "$T"/ours; git show ":3:$f" > "$T"/theirs
        git merge-file --union "$T"/ours "$T"/base "$T"/theirs || true
        cp "$T"/ours "$f"; git add "$f" ;;
      *) other+=("$f") ;;
    esac
  done < <(git diff --name-only --diff-filter=U)
  if (( ${#other[@]} )); then
    git merge --abort
    printf 'sync_main: real conflicts, merge aborted:\n'; printf '  %s\n' "${other[@]}"
    exit 3
  fi
  git commit -q --no-edit
fi
python3 .claude/skills/write-prd/book/scripts/build.py prd >/dev/null
# join.py exits 1 for old problems already on main; it still writes both files
python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps >/dev/null 2>&1 || true
if ! git diff --quiet; then
  git add -A prd prd-work/gaps && git commit -q -m "Rebuild the book's generated files and the gap list after merging main"
fi
# Main itself can carry blocking lines (K83/K87/K92 on 2026-11-17), so judge only the pages this branch changed,
# the same way CI's "product-book check" passes.
python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main | grep -E " block [1-9]|error" && exit 1
echo "sync_main: merged, book clean on changed pages"
