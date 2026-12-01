# legal-brain-build-loop: regression_fix

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Fix what the change broke, without undoing the ticket's change.
READ: the suite result ("failed" names the first failed check and its log tail); the broken screens; the code they hit and their prd/ rows.
DO:
1. Sandbox rules 7 and 8.
2. Re-run only the failed suite check to see the error, in the background (sandbox rule 10):
   types = `tsc -b`, lint = `oxlint`, tests = `vitest run`, build = `vite build`.
3. Fix the cause. Keep the ticket's change. Keep the diff small. Build only what the book says.
4. Re-run that check until it passes.
5. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
6. `git add <files>` then `git commit -m "LB-<n>: fix <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"FilterChip lost its key prop; restored it, tsc -b passes.","files":["app/src/clavia/intake/FilterChip.tsx"],"stop":false}
STOP: stop true, summary = the reason, when the fix would:
- undo the ticket's change,
- need a one-way door (law, privacy, permissions, stored data shape, deletes, money), or
- need a book change.
