# legal-brain-build-loop: regression_browser

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Check that each regression area still works as before. Do not change app code.
READ: .claude/lb-loops/references/recipes/expected.md; the areas above; for each, the prd/ page of the action it serves; .claude/lb-loops/qa-users.json.
DO:
1. This is the same browser pass as verify: verify's signed-in session (.loop/auth/<secret>.json, reused for an hour)
   and its dev server are still there. Do not start the dev server again and do not run dev.sh yourself.
   IF any check needs the browser: do SIGN IN now, as the very first command. pw-login answers "reused": true and
   takes a second when verify signed in as the same user; it starts the dev server only when it is down.
   IF SIGN IN fails (LOCKED with no fallback, BAD_LOGIN, BLOCKED, missing secret, no Chromium, or QA answers 401 or does
   not load): stop. Answer {"pass":false,"signin":false,"areas":[],"broken":[],"notRun":["<the reason>"],"deleted":[],"bookGaps":[]}.
   QA being down is not a broken area: nothing else runs.
2. Do SETUP.
3. Pick the user by the qa-users.json "pick" rule. IF none fits: <qaUser from FACTS>. Prefer the user verify used.
4. For each area: one pw-check (CHECK A SCREEN). Name it regression/area-<n>. Put its steps in .loop/steps/area-<n>.mjs.
   a. Start from a verify script that opens the same screen (.loop/steps/verify-<n>.mjs) when there is one: copy it,
      do not write a new one.
   b. One script per area. Fix a script that fails to run at most 2 times. Still failing: the area is notRun with the
      error, not broken, and you go on to the next area.
5. A layer area (a menu or pop-up):
   a. Open it. For EVERY row, run document.elementFromPoint at that row's centre and at its left and right ends.
   b. Each point must land inside the menu. Where it does not, name the element on top: broken.
   c. A high z-index number proves nothing: a parent with its own layer caps it.
   d. Open each area's screenshot (the png) and look at it yourself. Anything covering, cut off or overlapping that main
      does not show is broken, even when every computed value looks right.
6. Judge each area:
   a. It shows the area's expected (its source's words): pass.
   b. It shows nothing on a failure, shows raw error words, or differs from mainShows with no row for the new way:
      broken. Add it to bookGaps.
7. Do QA DATA: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"signin":true,"user":"lb-qa-legal-admin","areas":[{"screen":"/requests","pass":true,"screenshot":".loop/proof/regression/area-1.png"}],"broken":[],"notRun":[],"deleted":[],"bookGaps":[]}
STOP: IF Areas from FACTS is empty ([]): sign in to nothing, answer {"pass":true,"user":"","areas":[],"broken":[],"notRun":["no areas outside the ticket"],"deleted":[],"bookGaps":[]}.
IF any area is broken: pass false, and put in broken the screen, the step and what showed.
