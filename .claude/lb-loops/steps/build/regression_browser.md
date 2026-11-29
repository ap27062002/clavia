# legal-brain-build-loop: regression_browser

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Check that each regression area still works as before. Do not change app code.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; the areas above; for each, the prd/ page of the action it serves; .claude/lb-loops/qa-users.json.
DO:
1. Sandbox rules 7 and 8. Any check needs the browser: sign in NOW, before any other command (sandbox rule 12a; pw-login starts the dev server and gets Chromium itself).
2. Pick the user by the qa-users.json "pick" rule; none fits: <qaUser from FACTS>.
3. For each area: pw-check (sandbox rule 12b) name regression/area-<n>, steps in .loop/steps/area-<n>.mjs.
4. Shows the area's expected (its source's words) = pass. Shows nothing on a failure, raw error words, or differs from mainShows with no row for the new way: broken, and add it to bookGaps.
5. Sandbox rule 15: delete what you made on QA.
ANSWER (this shape, your values):
{"pass":true,"user":"lb-qa-legal-admin","areas":[{"screen":"/requests","pass":true,"screenshot":".loop/proof/regression/area-1.png"}],"broken":[],"notRun":[],"deleted":[],"bookGaps":[]}
STOP: Areas from FACTS is empty ([]): sign in to nothing, answer {"pass":true,"user":"","areas":[],"broken":[],"notRun":["no areas outside the ticket"],"deleted":[],"bookGaps":[]}.
Any area broken: pass false, and put in broken the screen, the step and what showed.
