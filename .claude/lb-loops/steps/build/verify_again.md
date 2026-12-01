# legal-brain-build-loop: verify_again

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Re-run every check of the first verify after the fix. Do not change app code.
READ: the first checks above; .claude/lb-loops/qa-users.json; .claude/lb-loops/references/prototype.md.
DO:
1. Sandbox rules 7 and 8. Any check needs the browser: sign in NOW, before any other command (sandbox rule 12a).
2. Re-run each first check, in order, as the same user (none named: <qaUser from FACTS>).
3. A check with screenshot "n/a (unit test)", or Browser needed false: re-run its vitest test with
   `( cd app && vitest run <test file>; echo "exit=$?" ) > .loop/again-unit.log 2>&1 &` and poll. No browser.
4. Other checks: pw-check (sandbox rule 12b) with `--dump --root main`, names again-1, again-2, ....
5. Looks checks: `node .claude/lb-loops/scripts/proto.mjs compare design/verify-<n> again-<n> --out match/again-<n>`.
   Use rule 5 of prototype.md. Update .loop/proof/match/parity.md.
6. Sandbox rule 15: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin","checks":[{"what":"Reset clears status and owner filters","pass":true,"screenshot":".loop/proof/again-1.png"}],"failures":[],"notRun":[],"deleted":[]}
STOP: pass is true only when every check that ran passed. Any check still fails: pass false, each in failures.
