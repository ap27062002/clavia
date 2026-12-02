# legal-brain-build-loop: regression_plan

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: List at most 6 places outside the ticket that the diff could break. Read-only.
This step has no shell: never call Bash (it is refused). The loop wrote the diff for you:
.loop/context/diff.patch (git diff origin/main...HEAD) and .loop/context/diff-files.txt. Find importers with your search tool.
READ: .claude/lb-loops/references/legal-brain.md part "What counts as expected"; .loop/context/diff.patch; the files that import the changed files; the prd/ actions they serve.
DO:
1. For each changed file in app/: search app/src for files that import it or use its exports.
2. For each importer: find the screen (route) that renders it and the book action it serves.
3. Pick the areas:
   a. Keep at most 6, riskiest first: shared components and helpers, then screens that save data.
   b. Leave out a screen and case that Verify checks from FACTS already proved on this branch: it is not run twice.
   c. IF it is a small change (Diff from FACTS: appLines 20 or less and shared 0): at most 2 areas, only other screens
      that render the changed component.
   d. Layer areas (step 8) count on top of these limits.
4. For each area: the screen to open, the steps to do, and why it is at risk. Cover its error, empty and no-answer cases too.
5. For each area and case write:
   a. expected and source (the row id and its words);
   b. mainShows (what main does, from main's code).
   IF there is no source: put it in bookGaps. Never write your own expected.
6. Siblings: list every screen that calls the same changed helper or component.
   Compare what each shows in the same case on this branch. IF one differs from the others: bookGaps, with siblingsShow.
7. otherScreens is true when any area is a screen the ticket does not name.
8. Layers. Search .loop/context/diff.patch for added lines with z-index, isolation, position, transform, filter, opacity or overflow.
   IF the diff adds or changes z-index, isolation, position, transform, filter, opacity below 1, or overflow on an element:
   a. That element now caps the layer of everything inside it.
   b. Add an area for EVERY menu, pop-up, tooltip or list that opens from inside it or next to it on that screen
      (the + menu, @, model picker, any dropdown).
   c. Its expected: nothing else on the page covers any row of it, the same as on main.
      Never write the expected only as "it is above the new layer".
ANSWER (this shape, your values):
{"areas":[{"screen":"/requests (Requests list)","steps":"Open the list, set Status = Open, press Reset, check every filter clears","why":"RequestFilters.tsx changed and the list renders it","expected":"Reset clears every filter","source":"request.filter.r.reset-clears-all","mainShows":"Reset clears status only"}],"otherScreens":true,"bookGaps":[{"screen":"/login","case":"500 with empty body","shows":"nothing","siblingsShow":"Forgot password and Update password show their own fallback words","why":"screen.login.error gives no words for no reason","question":"What does sign-in say when the platform gives no reason?","options":["Couldn’t sign in","Show nothing"],"recommended":"Couldn’t sign in"}]}
STOP: IF nothing outside the ticket uses the changed files: answer {"areas":[]}.
A changed file under app/src/data, app/src/clavia/shared, or any helper another screen imports, is never "nothing outside".
List at least one screen that calls it.
