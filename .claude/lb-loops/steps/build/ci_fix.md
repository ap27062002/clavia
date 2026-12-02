# legal-brain-build-loop: ci_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Make the draft PR's checks green. Commit on chore/loop-<runId from FACTS>. Never merge; the ci_push stage pushes.
READ: the CI result above; the failing check logs.
DO:
1. Sandbox rules 7 and 8. Work on branch chore/loop-<runId from FACTS>.
2. conflict true:
   a. Run `bash .claude/lb-loops/scripts/sync_main.sh .`.
      It takes main's copy of the book's generated files and the gap list, then rebuilds them (build.py, join.py).
   b. Exit 3 names real conflicts. Run `git merge origin/main`. Settle each conflict by reading both sides. Then run sync_main.sh again.
   c. Never hand-edit prd/generated, gaps.json or gaps.md.
3. For each failed check:
   a. `gh pr checks chore/loop-<runId from FACTS> --repo unify-apps/legal-brain`.
   b. `gh run view <run id> --log-failed | tail -80`.
   c. Find the cause.
4. Fix it within the ticket's scope. Build only from the book in prd/.
   - "slice path" fails: run `bash .claude/lb-loops/scripts/build-slice.sh <slice-id>` and add the missing files.
   - A gap check (G1, G2, G12, G14, G15) fails: fix the row in prd-work/gaps/done/lb-<n>.json (or run add-gap-row.py again). Never gaps.json.
5. Run the same checks yourself: `bash .claude/lb-loops/scripts/sandbox-checks.sh ci-fix ci book types tests`.
   .loop/ci-fix.json must say green true.
6. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
7. `git add <files>` then `git commit -m "LB-<n>: fix CI (<check name>)"`.
ANSWER (this shape, your values):
{"summary":"tsc failed on a missing import after the merge; added it, checks green.","files":["app/src/clavia/intake/RequestFilters.tsx"],"stop":false}
STOP: stop true, summary = the reason, when:
- the failure is outside the ticket (another PR, CI itself), or
- it needs a one-way door (law, privacy, permissions, stored data shape, deletes, money).
