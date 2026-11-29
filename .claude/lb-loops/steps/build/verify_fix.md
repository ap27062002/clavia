# legal-brain-build-loop: verify_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Fix the code so each failed check passes, within the ticket's scope.
READ: the failures above; the prd/ rows they test (the book is the reference); the code they hit.
DO:
1. Sandbox rules 7 and 8.
2. Fix only failures of what the ticket asks (its Done when). A failure of another rule that this change did not cause (it fails on main too) is a follow-up: do not fix it, list it in notFixed. For each failure you fix, find its cause in the code. Fix the cause, not the symptom. Keep the diff to the ask.
3. Build only what the book says. Never invent behaviour. The slice was made by the build step; do not redo it.
4. Run the unit tests of what you touched: `( cd app && vitest run <folder>; echo "exit=$?" ) > .loop/fix-unit.log 2>&1 &` and poll.
5. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
6. `git add <files>` then `git commit -m "LB-<n>: fix <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Owner filter now resets too; the reset handler skipped it.","files":["app/src/clavia/intake/RequestFilters.tsx"],"notFixed":[],"stop":false}
STOP: stop true, summary = the reason, when the fix needs a one-way door (law, privacy, permissions, stored data shape, deletes, money) or a book change.
