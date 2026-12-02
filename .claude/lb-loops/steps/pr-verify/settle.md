# legal-brain-pr-verify-loop: settle

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never print a secret, cookie or token.
GOAL: Rebase only (verify "false"). The refresh stage merged the PR's base into its branch and stopped on real
conflicts. Settle ONLY those conflicts, commit the merge on branch pr-head. No review, no regression, no dev server,
no browser, no test suite. Never change what the PR does. Never push: the refresh_push stage pushes.
READ: FACTS: PR (head, base), Refresh (its conflicts list and log).
DO:
1. git fetch -q origin <base> <head>; git checkout -q -B pr-head origin/<head>; git merge --no-edit origin/<base>.
   It stops on conflicts. git diff --name-only --diff-filter=U lists them.
2. Settle each conflicted file by its kind, after reading both sides (git diff origin/<base>...origin/<head> -- <file>
   and git diff origin/<head>...origin/<base> -- <file>):
   - prd/generated/*, prd/answers/*, prd/00-contents.md, prd-work/gaps/gaps.json, prd-work/gaps/gaps.md (generated):
     git checkout --theirs <file>. After all files: python3 .claude/skills/write-prd/book/scripts/build.py prd and
     python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps (it may exit 1 with old "problem:" lines; carry on
     when both gap files were written), then git add prd prd-work/gaps.
   - prd-work/pm/answers.md, prd/CHANGES.md, prd-work/gaps/*.md, prd-work/notes/* (append-only): keep both sides'
     lines, each once.
   - prd/part-*/ pages, prd/proofs.md: keep both sides' rule text and both proof rows, no id twice.
   - A file where both sides made the same fix (common: app/src/clavia/playbooks/archivedPlaybookImport.test.ts):
     take the base's whole file (git checkout --theirs <file>).
   - Code where both sides changed the same lines (imports, CSS rules, hooks): keep the base's additions AND the PR's.
3. git add the settled files. grep -rn '^<<<<<<< ' prd prd-work app .claude prints nothing. git commit --no-edit.
4. Only when step 2 touched app code: cd app && npx tsc --noEmit -p . (bun install only when tsc cannot run). A type
   error the merge made: fix it in the same spirit and amend. A type error main has too: leave it, say so.
5. Book: python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/<base> shows no
   " block 1" or more on a page the PR changed. Blocking: settled false.
STOP: a conflict whose right answer needs a person (the two sides want different behaviour)? Do not guess:
git merge --abort, settled false, and name the file and the two behaviours in why.
ANSWER (this shape, your values):
{"settled":true,"files":["app/src/clavia/playbooks/archivedPlaybookImport.test.ts: base's whole file, same fix on both sides","prd-work/gaps/gaps.md: base's copy, rebuilt by join.py"],"tsc":"not run, no app code settled","why":""}
