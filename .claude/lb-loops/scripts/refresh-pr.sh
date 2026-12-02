#!/usr/bin/env bash
# Bring one open Legal Brain PR up to date with its base and push it to the SAME branch. Conflicts only:
# no review, no regression, no app run. Used by a conflicts-only AI Factory session (one command instead of a
# long prompt) and by /rebase-pr.
#
#   refresh-pr.sh <PR number> [--no-push]
#
# exit 0 = merged and pushed (or nothing to do); 3 = real conflicts, nothing pushed, the files are printed for an
# agent to settle by reading both sides; 1 = the book check blocks on a page the PR changed; 2 = bad use.
#
# Works in its own temp worktree, so the current checkout is never touched. Merges the base in (a merge commit,
# so no force-push), and lets sync_main.sh settle the files every loop PR shares: the book's generated files and
# the gap list take the base's copy and are rebuilt (build.py, join.py), append-only notes keep both sides.
# Why: every build PR commits prd-work/gaps/gaps.md and prd/data/gaps.json, so any two open PRs collide there once one
# merges; on 2026-12-01 nine PRs needed a person to start a session for this.
set -euo pipefail
N="${1:?usage: refresh-pr.sh <PR number> [--no-push]}"
[[ "$N" =~ ^[0-9]+$ ]] || { echo "refresh-pr: not a PR number: $N" >&2; exit 2; }
PUSH=1; [[ "${2:-}" == "--no-push" ]] && PUSH=0
REPO_SLUG=unify-apps/legal-brain
R=$(git rev-parse --show-toplevel)
cd "$R"

read -r STATE HEAD BASE < <(gh pr view "$N" --repo "$REPO_SLUG" --json state,headRefName,baseRefName \
  --jq '"\(.state) \(.headRefName) \(.baseRefName)"')
[ "$STATE" = OPEN ] || { echo "refresh-pr: PR #$N is $STATE"; exit 0; }

git fetch -q origin "+refs/heads/$BASE:refs/remotes/origin/$BASE" "+refs/heads/$HEAD:refs/remotes/origin/$HEAD"
if git merge-base --is-ancestor "origin/$BASE" "origin/$HEAD"; then
  echo "refresh-pr: #$N already has the latest $BASE"; exit 0
fi

WT="$(mktemp -d)/pr-$N"
git worktree add -q -B "refresh-pr-$N" "$WT" "origin/$HEAD"
trap 'git -C "$R" worktree remove --force "$WT" 2>/dev/null || true; git -C "$R" branch -D "refresh-pr-$N" >/dev/null 2>&1 || true' EXIT

# sync_main.sh merges origin/main; for a stacked PR (base is another PR's branch) point it at that base
if [ "$BASE" != main ]; then
  git -C "$WT" merge --no-edit -q "origin/$BASE" || {
    echo "refresh-pr: #$N conflicts with its base $BASE; settle by hand:"; git -C "$WT" diff --name-only --diff-filter=U
    git -C "$WT" merge --abort; exit 3; }
fi
set +e
bash "$R/.claude/lb-loops/scripts/sync_main.sh" "$WT"; rc=$?
set -e
[ "$rc" = 3 ] && { echo "refresh-pr: #$N has real conflicts (above). Nothing pushed."; exit 3; }
[ "$rc" = 0 ] || { echo "refresh-pr: book check blocks after the merge (exit $rc). Nothing pushed."; exit 1; }

if grep -rIl '^<<<<<<< ' "$WT/app/src" "$WT/prd" "$WT/prd-work" 2>/dev/null | head -1 | grep -q .; then
  echo "refresh-pr: conflict markers left. Nothing pushed."; exit 3
fi
git -C "$WT" log --oneline "origin/$HEAD..HEAD"
if [ "$PUSH" = 1 ]; then
  git -C "$WT" push -q origin "HEAD:refs/heads/$HEAD"
  echo "refresh-pr: pushed $(git -C "$WT" rev-parse --short HEAD) to $HEAD (#$N)"
else
  echo "refresh-pr: --no-push: merged locally only"
fi
