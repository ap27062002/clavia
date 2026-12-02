# legal-brain-build-loop: regression_browser

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Check that each regression area still works as before. Do not change app code.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; the areas above; for each, the prd/ page of the action it serves; .claude/lb-loops/qa-users.json.
DO:
1. Sandbox rules 7 and 8.
2. IF any check needs the browser: sign in NOW, before any other command (sandbox rule 12a).
   pw-login starts the dev server and gets Chromium itself.
3. Pick the user by the qa-users.json "pick" rule. IF none fits: <qaUser from FACTS>.
4. For each area: one pw-check (sandbox rule 12b). Name it regression/area-<n>. Put its steps in .loop/steps/area-<n>.mjs.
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
7. Sandbox rule 15: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin","areas":[{"screen":"/requests","pass":true,"screenshot":".loop/proof/regression/area-1.png"}],"broken":[],"notRun":[],"deleted":[],"bookGaps":[]}
STOP: IF Areas from FACTS is empty ([]): sign in to nothing, answer {"pass":true,"user":"","areas":[],"broken":[],"notRun":["no areas outside the ticket"],"deleted":[],"bookGaps":[]}.
IF any area is broken: pass false, and put in broken the screen, the step and what showed.
