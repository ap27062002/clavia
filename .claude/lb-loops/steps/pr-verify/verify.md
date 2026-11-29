# legal-brain-pr-verify-loop: verify

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: With the PR checked out, prove it solves the ticket. Do not change app code.

DO:
1. Follow .claude/lb-loops/steps/build/verify.md, every step, with these values:
   - Task, Book ids and qaUser from FACTS.
   - Browser needed: true, unless PR files from FACTS are only prd/, prd-work/, .claude/ or *.test.ts files.
2. Add these checks before the others:
   - Each Repro step from FACTS with reproduced true: do the same steps as the same user. expected = what the ticket says is right; mainShows = the repro's mainShows. It passes only when the screen now shows the right result.
   - Repro reproduced false (main was already right): one check that the screen is still right on this branch.
3. Each check also says mainShows (from Repro, or "not checked on main").

ANSWER: the shape of .claude/lb-loops/steps/build/verify.md, with mainShows on each check.
STOP: as in .claude/lb-loops/steps/build/verify.md.
