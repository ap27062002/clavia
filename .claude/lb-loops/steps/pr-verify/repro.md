# legal-brain-pr-verify-loop: repro

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: On main, BEFORE the PR, show the problem the ticket names, so the next step can prove the PR changes it. Do not change any file.
READ: Task and Ticket from FACTS; the prd/ pages of the Book ids; .claude/lb-loops/qa-users.json.

DO:
1. The checkout is on main now. Change nothing.
2. Is a repro needed? Ask IN ORDER, stop at the first yes:
   A. The PR changes only prd/, prd-work/, .claude/ or docs (PR files from FACTS)? -> needed false, why "no app change".
   B. The ticket asks for something new (a feature, no "wrong today" on a screen)? -> needed true: show it is missing today.
   C. Otherwise (a bug) -> needed true: show the wrong result.
3. needed true: pick the user by the qa-users.json "pick" rule (who_may of the action; none: qaUser from FACTS). Sign in FIRST (sandbox rule 12a). Follow the ticket's steps ("How to check it", or its steps) with one pw-check per step, named repro-1, repro-2, ..., clicks in .loop/steps/repro-<n>.mjs.
4. For each step: what the ticket says is wrong, and what main shows now.
5. reproduced: true when main shows the wrong (or missing) result. false when main already shows the right result: say so, it may mean the ticket is already fixed on main.
6. Could not run (no sign-in, no data, no browser): reproduced null, and notRun with the reason. Never guess what it shows.
7. Sandbox rule 15: delete what you made on QA.

ANSWER (this shape, your values):
{"needed":true,"reproduced":true,"user":"lb-qa-legal-admin","steps":[{"what":"Press Reset after setting Status and Owner","expectedWrong":"Owner stays set","mainShows":"Owner stays set","screenshot":".loop/proof/repro-1.png"}],"notRun":[],"deleted":[]}

STOP: needed false: {"needed":false,"reproduced":null,"why":"no app change","steps":[],"notRun":[],"deleted":[]}.
