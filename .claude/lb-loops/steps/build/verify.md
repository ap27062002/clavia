# legal-brain-build-loop: verify

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Prove the change works. Do not change app code.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; the prd/ pages of the book ids and their rows in prd/proofs.md (the expected results); .claude/lb-loops/qa-users.json.
DO:
1. Sandbox rules 7 and 8.
2. List the checks: one per expected result, then each case the ticket names (empty, not allowed, error). Happy path first. Each check gets expected and source (the row id and its words). A case with no source is not a check: put it in bookGaps.
3. Browser needed false: start no browser. Prove each check with a vitest test in app/ (add or extend only *.test.ts files). Run `( cd app && vitest run <test file>; echo "exit=$?" ) > .loop/verify-unit.log 2>&1 &` and poll. Commit the test files. Screenshot = "n/a (unit test)". Then go to 7.
4. Browser needed true: pick the user by the qa-users.json "pick" rule (who_may of the action; none: <qaUser from FACTS>). Sign in FIRST, before any other command (sandbox rule 12a: pw-login starts the dev server and gets Chromium itself). Then one pw-check per check named verify-1, verify-2, ..., clicks in .loop/steps/verify-<n>.mjs.
5. Design: the Parent plan design from FACTS, or the "Design:" line in Task. Not none and not empty:
   - For each check on a screen, bring the design to the same state and run
     `node .claude/lb-loops/scripts/pw-design.mjs "<design>" design/verify-<n> [--steps .loop/steps/design-<n>.mjs]`.
   - Compare its screenshot and .txt with verify-<n>: the words, the controls, their order, the empty and error states.
   - A difference fails the check: expected = what the design shows, source "design: <url>". A decided book row that
     says otherwise wins; say so in the check.
   - The design shows looks only, never behaviour. pw-design ok false: notRun gets "design: <reason>". Never guess it.
6. Rule 4 of What counts as expected: a failure that shows nothing never passes. A check passes only when the page shows the expected result and pw-check lists no related console error or failed request.
7. Sandbox rule 15: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin: who_may is actor.legal-admin","checks":[{"what":"Reset clears status and owner filters","pass":true,"expected":"Reset clears every filter","source":"request.filter.r.reset-clears-all","screenshot":".loop/proof/verify-1.png"}],"failures":[],"notRun":["needs QA publish: new data source"],"deleted":["QA test only - LB-123 request"],"bookGaps":[]}
STOP: pass is true only when every check that ran passed. Any check fails: pass false, and put each in failures with what was expected and what showed.
