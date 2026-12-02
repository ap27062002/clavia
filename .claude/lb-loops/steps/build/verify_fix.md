# legal-brain-build-loop: verify_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Fix the code so each failed check passes, within the ticket's scope.
READ: the failures above; the prd/ rows they test (the book is the reference); the code they hit; .claude/lb-loops/references/prototype.md.
DO:
1. Sandbox rules 7 and 8.
2. Fix only failures of what the ticket asks (its Done when).
   IF a failure was not caused by this change (it fails on main too): it is a follow-up. Do not fix it. List it in notFixed.
3. For each failure you fix: find its cause in the code. Fix the cause, not the symptom. Keep the diff to the ask.
4. Build only what the book says. Never invent behaviour. The build step made the slice: do not redo it.
5. Looks failures ("looks: ..."): open its table in .loop/proof/match/. Change the markup or CSS to match the prototype. Use the app's tokens.
   Then check it again, at most 3 rounds:
   a. `node .claude/lb-loops/scripts/pw-check.mjs <same user> <route> verify-<n> --dump --root main [--steps .loop/steps/verify-<n>.mjs]`
      (the saved session from verify works; no sign-in needed).
   b. `node .claude/lb-loops/scripts/proto.mjs compare design/verify-<n> verify-<n> --out match/verify-<n>`.
   c. IF rows are left that are not allowed (prototype.md rule 5): do the next round. After 3 rounds: list them in notFixed.
6. Run the unit tests of what you touched: `( cd app && vitest run <folder>; echo "exit=$?" ) > .loop/fix-unit.log 2>&1 &` and poll.
7. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
8. `git add <files>` then `git commit -m "LB-<n>: fix <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Owner filter now resets too; Reset button height matches the prototype (28px).","files":["app/src/clavia/intake/RequestFilters.tsx"],"notFixed":[],"stop":false}
STOP: stop true, summary = the reason, when the fix needs a one-way door (law, privacy, permissions, stored data shape, deletes, money) or a book change.
