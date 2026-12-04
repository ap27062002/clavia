# legal-brain-build-loop: verify_again

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Re-run every check of the first verify after the fix. Do not change app code.
READ: the first checks above; .claude/lb-loops/qa-users.json; .claude/lb-loops/references/prototype.md.
DO:
1. Any check needs the browser? Do SIGN IN now, as the very first command. Then do SETUP.
2. Gate errors from FACTS: for each one, add the missing check or redo it right (its source, its screenshot,
   one "ask: <the ask>" check per "in" ask from FACTS). A check with no source goes in bookGaps, not in checks.
3. Re-run each first check, in order, as the same user (none named: <qaUser from FACTS>).
4. A check with screenshot "n/a (unit test)", or Browser needed false: re-run its vitest test with
   `( cd app && vitest run <test file>; echo "exit=$?" ) > .loop/again-unit.log 2>&1 &` and poll. No browser.
5. Other checks: pw-check (CHECK A SCREEN) with `--dump --root main`, names again-1, again-2, ....
6. Looks checks: `node .claude/lb-loops/scripts/proto.mjs compare design/verify-<n> again-<n> --out match/again-<n>`.
   A row is allowed only when .loop/design.json "accepted" lists it. Update .loop/proof/match/parity.md.
7. Do QA DATA: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin","checks":[{"what":"ask: Reset clears every filter","pass":true,"screenshot":".loop/proof/again-1.png"}],"failures":[],"notRun":[],"deleted":[]}
STOP: pass is true only when every check that ran passed. Any check still fails: pass false, each in failures.
