# legal-brain-pr-verify-loop: resolve

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR (the next stage pushes). Never print a secret, cookie or token.
GOAL: The PR branch conflicts with main in files a script cannot settle. Merge main into it by hand, keeping what both sides meant, so the PR can be verified and merged.

DO:
1. You are on the PR head (branch `pr-head`). Run `git fetch -q origin main`, then `bash .claude/lb-loops/scripts/sync_main.sh .`. Exit 0 or 1: no hand work is needed; go to step 5. Exit 3: it lists the files with real conflicts and has aborted the merge.
2. Run `git -c user.name=loop -c user.email=loop@local merge --no-edit origin/main` again and resolve every conflicted file:
   - Generated files (`prd/generated/*`, `prd/answers/*`, `prd/00-contents.md`, `prd-work/gaps/gaps.json`, `prd-work/gaps/gaps.md`): `git checkout --theirs` (they are rebuilt in step 4).
   - Table pages (`prd/proofs.md`, `prd/screens/*.md`, rule tables): work row by row, keyed by the row's first cell (its id). For each row read base (`git show :1:<file>`), ours (`:2:`) and main (`:3:`). Only one side changed it: take that side. Both changed it: keep both changes in one row. A row only one side added: keep it. Never keep the same id twice.
   - Append-only files (`prd/CHANGES.md`, `prd-work/pm/answers.md`, `prd-work/gaps/*.md`): keep both sides' lines.
   - Book pages and code: read both sides and the base. Keep main's change and this PR's change together. When they truly contradict, main's behaviour wins unless this PR's ticket is about exactly that line; say so in `notes`.
   - Lockfiles (`app/bun.lock`): take main's, then run `cd app && bun install` so it matches the PR's package.json.
3. No conflict marker may remain: `git diff --check` and `grep -rn '^<<<<<<< \|^>>>>>>> ' -- <files>` print nothing.
4. Rebuild and check: `python3 .claude/skills/write-prd/book/scripts/build.py prd`, `python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps || true`, then `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main` must show no ` block N` above 0. A block you caused by the merge: fix it. For changed app code also run `cd app && bunx tsc --noEmit -p .` and fix what the merge broke.
5. `git add -A` and `git -c user.name=loop -c user.email=loop@local commit --no-edit` (or `-m "Merge main into the PR branch"` when there was no merge to commit). Write `.loop/resolve.json` with your ANSWER.

ANSWER (this shape, your values):
{"resolved": true, "files": ["prd/proofs.md"], "notes": ["prd/proofs.md: main renamed rule ids in 6 rows, this PR added 1 row; kept main's rows and the new row"], "failed": ""}

STOP: resolved true only when step 3 and step 4 pass and the commit is made. Otherwise resolved false, failed says which file and why, and leave the work uncommitted.
