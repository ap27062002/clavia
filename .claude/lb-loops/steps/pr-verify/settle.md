# legal-brain-pr-verify-loop: settle

GOAL: Rebase only. Settle the real conflicts the refresh stage stopped on, and commit the merge on branch pr-head.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- `.claude/lb-loops/references/sandbox.md`: rules ALWAYS and LONG COMMAND.
- PR from FACTS: its head and base branch names.
- Refresh from FACTS: its conflicts list and log.
- This step does no review, no regression, no dev server, no browser, no test suite.

DO:
1. Merge the base into the PR branch. Run these three commands:
   a. `git fetch -q origin "+refs/heads/<base>:refs/remotes/origin/<base>" "+refs/heads/<head>:refs/remotes/origin/<head>"`
   b. `git checkout -q -B pr-head origin/<head>`
   c. `git merge --no-edit origin/<base>` (it stops on the conflicts)
2. List the conflicted files: `git diff --name-only --diff-filter=U`.
3. Before you settle a file, read both sides:
   a. the PR's side: `git diff origin/<base>...origin/<head> -- <file>`
   b. the base's side: `git diff origin/<head>...origin/<base> -- <file>`
4. Settle each file. Take the FIRST kind that fits it:
   a. Generated (`prd/generated/*`, `prd/answers/*`, `prd/00-contents.md`, `prd/data/gaps.json`, `prd-work/gaps/gaps.md`): run `git checkout --theirs <file>`.
   b. Append-only (`prd/CHANGES.md`, `prd-work/gaps/*.md`, `prd-work/notes/*`): keep both sides' lines, each once.
   c. Book pages and rows (`prd/part-*/`, `prd/data/*.json`, `prd/screens/*.md`): keep both sides' rule text and rows. No id twice.
   d. Both sides made the same fix (often `app/src/clavia/playbooks/archivedPlaybookImport.test.ts`): take the base's whole file with `git checkout --theirs <file>`.
   e. Code where both sides changed the same lines (imports, CSS rules, hooks): keep the base's additions AND the PR's.
5. IF any file was generated (4a): rebuild the book and the gap list:
   a. `python3 .claude/skills/write-prd/book/scripts/build.py prd`
   b. `python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps` (it may exit 1 with old "problem:" lines; go on when both gap files were written)
   c. `git add prd prd-work/gaps`
6. Run `git add <file>` for every settled file.
7. This must print nothing: `grep -rn '^<<<<<<< ' prd prd-work app .claude`.
8. Commit: `git commit --no-edit`.
9. IF step 4 settled a file under `app/`: run `cd app && npx tsc --noEmit -p .` as a LONG COMMAND.
   a. tsc cannot run: run `cd app && bun install` as a LONG COMMAND, then tsc again.
   b. A type error the merge made: fix it in the same spirit, then `git commit -q --amend --no-edit`.
   c. A type error main has too: leave it. Say so in tsc.
10. Book check: `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/<base>`.
    IF it shows " block 1" or more on a page the PR changed: settled false, and name the page in why.
11. Never push. The refresh_push stage pushes.

ANSWER (this shape, your values):
{"settled":true,"files":["app/src/clavia/playbooks/archivedPlaybookImport.test.ts: base's whole file, same fix on both sides","prd-work/gaps/gaps.md: base's copy, rebuilt by join.py"],"tsc":"not run, no app code settled","why":""}

STOP:
- The two sides want different behaviour, so the right answer needs a person? Do not guess.
  a. Run `git merge --abort`.
  b. Answer settled false. In why, name the file and the two behaviours.
- Never change what the PR does.
