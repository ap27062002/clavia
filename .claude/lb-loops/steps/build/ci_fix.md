# legal-brain-build-loop: ci_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Make the draft PR's checks green. Commit on chore/loop-<runId from FACTS>. Never merge; the ci_push stage pushes.
READ: the CI result above; the failing check logs.
DO:
1. Sandbox rules 7 and 8. Work on branch chore/loop-<runId from FACTS>.
2. conflict true: `git fetch origin main && git merge origin/main`. Settle each conflict by reading both sides. For the book's generated files run `python3 .claude/skills/write-prd/book/scripts/build.py prd`; never hand-edit them.
3. Each failed check: `gh pr checks chore/loop-<runId from FACTS>`, then `gh run view <run id> --log-failed | tail -80`. Find the cause.
4. Fix it within the ticket's scope. "slice path" fails: run `bash .claude/lb-loops/scripts/build-slice.sh <slice-id>` and add the missing files. Build only from the book in prd/.
5. Run the same checks yourself: `bash .claude/lb-loops/scripts/sandbox-checks.sh ci-fix book types tests`. .loop/ci-fix.json must say green true.
6. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
7. `git add <files>` then `git commit -m "LB-<n>: fix CI (<check name>)"`.
ANSWER (this shape, your values):
{"summary":"tsc failed on a missing import after the merge; added it, checks green.","files":["app/src/clavia/intake/RequestFilters.tsx"],"stop":false}
STOP: stop true, summary = the reason, when the failure is outside the ticket (another PR, CI itself) or needs a one-way door (law, privacy, permissions, stored data shape, deletes, money).
