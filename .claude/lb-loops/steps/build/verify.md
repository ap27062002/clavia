# legal-brain-build-loop: verify

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Prove the change works and looks like the prototype. Do not change app code.
READ: .claude/lb-loops/references/recipes/expected.md; the prd/ pages of the book ids and their rows in prd/data/proofs.json (the expected results); .claude/lb-loops/qa-users.json; .claude/lb-loops/references/prototype.md; .loop/design.json.
DO:
1. Do SETUP.
2. List the checks:
   a. One check per expected result, then one for each case the ticket names (empty, not allowed, error). Happy path first.
   b. Each check gets expected and source (the row id and its words). A case with no source is not a check: put it in bookGaps.
   c. Asks from FACTS: every "in" ask needs at least one check that proves it, with "ask: <the ask>" in what.
      An "in" ask with no check, or one the build did not do, is a failed check ("ask not built: <the ask>").
   d. A value sent to the backend is proved from the request or the saved record (the message as the server stored it),
      never only from a unit test.
   e. State checks for each control the change adds or changes (standard UI, as decide.md "Words used below" defines it). Add the ones that apply:
      - disabled: hover it and focus it with Tab. Its background, colour and cursor must stay the disabled look
        (read getComputedStyle before and after the hover). A click does nothing.
      - a menu or pop-up that opens from it: probe one point in EVERY row with document.elementFromPoint. Each point must
        land inside the menu. Where it does not, name what is on top.
      - a text box the app changes (a tag, a chip, a mode, text put in for the person): right after that change and before
        any typing, read window.getSelection(). The caret must already sit where the next typed letter will go.
        Check it by script: a still screenshot does not show a caret.
3. IF Browser needed is false: start no browser.
   a. Prove each check with a vitest test in app/ (add or extend only *.test.ts files).
   b. Run `( cd app && vitest run <test file>; echo "exit=$?" ) > .loop/verify-unit.log 2>&1 &` and poll. Commit the test files.
   c. Screenshot = "n/a (unit test)". Then go to 7.
4. IF Browser needed is true:
   a. Pick the user by the qa-users.json "pick" rule (who_may of the action; none: <qaUser from FACTS>).
   b. Do SIGN IN first, before any other command.
      IF it fails (LOCKED with no fallback, BAD_LOGIN, BLOCKED, missing secret, no Chromium, or QA answers 401 or does not
      load): stop. Answer {"pass":false,"signin":false,"user":"<user>","checks":[],"failures":["QA sign-in failed: <reason>"],"notRun":["<reason>"],"deleted":[],"bookGaps":[]}.
      Nothing in the code can fix this, so the loop does not try verify_fix or verify_again.
   c. One pw-check per check: names verify-1, verify-2, ..., clicks in .loop/steps/verify-<n>.mjs. Add `--dump --root main`.
      Start the dev server once (SETUP); never run dev.sh again inside a check. Fix a script that fails to run at most
      2 times; still failing: that check fails with the script's error. regression_browser reuses these scripts.
5. Prototype. IF .loop/design.json has screens (missing file: notRun "no .loop/design.json"):
   a. For each screen state, bring the prototype to the same state:
      `node .claude/lb-loops/scripts/proto.mjs shot "<proto>" design/verify-<n> --root main [--steps .loop/steps/design-<n>.mjs]`.
   b. Compare: `node .claude/lb-loops/scripts/proto.mjs compare design/verify-<n> verify-<n> --out match/verify-<n>`.
   c. Read .loop/proof/match/verify-<n>.md and both screenshots side by side. A row is allowed only when .loop/design.json
      "accepted" lists it (written by the design step before the code), or it is a C row. You may not add to "accepted" or allow a
      row for any other reason (not "the harness font", not "the app's token", not "the prototype's frame").
      Every other row is a failure. A prototype shot with count 0 is a failed check "design: the prototype did not draw".
   d. Each failure is a failed check: what = "looks: <row>", expected = what the prototype shows, source "proto: <hash>".
   e. A C row (protoOnly) goes in bookGaps, not in failures.
   f. Write .loop/proof/match/parity.md (one row per prototype control: `| control | ours | match / fixed / differs: <A, B or C and why> |`).
   g. IF the prototype does not open: looks true -> a failed check "design: <reason>". looks false -> notRun "design: <reason>".
6. A check passes only when the page shows the expected result AND pw-check lists no related console error or failed request.
   A failure that shows nothing never passes.
7. Do QA DATA: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":false,"signin":true,"user":"lb-qa-legal-admin: who_may is actor.legal-admin","checks":[{"what":"ask: Reset clears every filter","pass":true,"expected":"Reset clears every filter","source":"request.filter.r.reset-clears-all","screenshot":".loop/proof/verify-1.png"},{"what":"looks: button \"Reset\": height 28px vs 36px","pass":false,"expected":"height 28px as the prototype","source":"proto: #requests","screenshot":".loop/proof/verify-1.png"}],"failures":["looks: button \"Reset\": height 28px vs 36px (.loop/proof/match/verify-1.md)"],"design":{"score":92,"table":".loop/proof/match/verify-1.md","parity":".loop/proof/match/parity.md"},"notRun":[],"deleted":["QA test only - LB-123 request"],"bookGaps":[]}
STOP: pass is true only when every check that ran passed, the looks checks too. IF any check fails: pass false, each in failures with what was expected and what showed.
