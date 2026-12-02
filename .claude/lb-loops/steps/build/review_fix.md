# legal-brain-build-loop: review_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Fix the review findings.
READ: each finding's file and line; the prd/ rows of the ticket.
DO:
1. Sandbox rules 7 and 8.
2. IF there are no findings: change nothing and answer {"summary":"no findings to fix","fixed":[],"notFixed":[],"stop":false}.
3. Fix every blocker and every major.
   Fix a minor too, unless it is outside the ticket. Then put it in notFixed with why.
4. Build only what the book says. Keep the diff to the ask.
5. Run the unit tests of what you touched: `( cd app && vitest run <folder>; echo "exit=$?" ) > .loop/review-unit.log 2>&1 &` and poll.
6. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
7. `git add <files>` then `git commit -m "LB-<n>: review fixes (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Owner filter now resets.","fixed":["major RequestFilters.tsx:88 owner filter not reset"],"notFixed":[{"what":"minor: rename resetAll","why":"outside the ticket"}],"stop":false}
STOP: stop true, summary = the reason, when a fix needs:
- a one-way door (law, privacy, permissions, stored data shape, deletes, money), or
- a book change.
