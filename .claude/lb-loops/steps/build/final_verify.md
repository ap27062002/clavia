# legal-brain-build-loop: final_verify

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Last check after the fixes: the ticket checks, the looks and the regression areas the fixes could change. Do not change app code.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; the checks and areas above; .claude/lb-loops/qa-users.json; .claude/lb-loops/references/prototype.md.
DO:
1. Sandbox rules 7 and 8. Any check needs the browser: sign in NOW, before any other command (sandbox rule 12a).
2. Use the same user as verify (none named: <qaUser from FACTS>). pw-login reuses its saved session.
   Scope: "Fix changed" in FACTS lists the app files the fixes changed since verify passed.
   - A regression fix ran: re-run every check and area, as below.
   - Only review fixes: re-run a check or area only when its screen renders one of those files (or a file
     that imports one). Every "ask:" check is re-run always. Others keep their verify or regression result:
     copy it with "carried": true and its old screenshot.
3. Each ticket check with screenshot "n/a (unit test)", or Browser needed false: re-run its vitest test with
   `( cd app && vitest run <test file>; echo "exit=$?" ) > .loop/final-unit.log 2>&1 &` and poll.
4. Other ticket checks: pw-check (sandbox rule 12b) with `--dump --root main`, name final/check-<n>.
   Re-run every "ask:" and state check from verify (verify.md step 2). Asks from FACTS: an "in" ask with no passing check fails.
5. Looks: for each screen in .loop/design.json, run
   `node .claude/lb-loops/scripts/proto.mjs compare design/verify-<n> final/check-<n> --out match/final-<n>`.
   A review fix must not undo the match. A row not allowed by rule 5 of prototype.md fails.
6. Each area: pw-check name final/area-<n>, its steps in .loop/steps/final-area-<n>.mjs.
7. Each check and area passes only on its expected (its source's words). A failure that shows nothing, or a sibling that differs: fail it and add it to bookGaps.
8. Sandbox rule 15: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin","checks":[{"what":"Reset clears status and owner filters","pass":true,"screenshot":".loop/proof/final/check-1.png"},{"what":"looks: matches #requests","pass":true,"screenshot":".loop/proof/final/check-1.png"},{"what":"area /requests list","pass":true,"screenshot":".loop/proof/final/area-1.png"}],"failures":[],"notRun":[],"deleted":[],"bookGaps":[]}
STOP: pass is true only when every check and area that ran passed. Any fails: pass false, each in failures.
