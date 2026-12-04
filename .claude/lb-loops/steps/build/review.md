# legal-brain-build-loop: review

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.

First read .claude/lb-loops/references/sandbox.md. Obey it.
GOAL: Review the committed diff as a senior reviewer who did not build it, and list the places outside the ticket it
could break (the regression areas). One read of the diff does both. Read-only.
This step has no shell: never call Bash (it is refused). The loop wrote the diff for you:
.loop/context/diff.patch (git diff origin/main...HEAD), .loop/context/diff-stat.txt, .loop/context/diff-files.txt.
Find importers with your search tool. The test and lint suite runs after you; you do not see its result.
READ: .claude/lb-loops/references/recipes/expected.md; .loop/context/diff.patch; each file in Build's files; the files that import the changed files; the prd/ pages of its bookIds and of the actions the importers serve; .loop/design.json and .loop/proof/match/parity.md when they exist.

DO:
PART 1, the review. Check each point. Each miss is one finding with file and line.
1. It does what the ticket and the book ask, and nothing more.
2. It is right on edge cases: empty, error, not allowed, two people at once.
3. No regression in other callers of changed code.
4. Types and names match the code around it.
5. No dead code, no console logs, no secrets.
6. Tests cover the change.
7. Book ids are named.
8. No edits in .claude/skills, .claude/scripts or a lockfile.
9. The slice folder prd-work/slices/<slice-id>/ has its path's files.
10. Every expected result in Verify names a source.
    IF one does not, one says nothing shows, or sibling screens now differ in the same case: put it in bookGaps, not in findings.
    Never approve a guessed expected result.
11. Looks. IF design.json has screens:
    a. parity.md exists and every row says match, fixed or differs with A, B or C. A row with no reason: major.
    b. A hard-coded colour or size where the app has a token: minor.
    c. Behaviour built for a protoOnly control: blocker.
Severity: blocker = wrong behaviour, lost data, a secret, a rule above broken. major = a missed edge case, test or looks row. minor = style or naming.

PART 2, the regression areas (at most 6 places outside the ticket the diff could break).
1. For each changed file in app/: search app/src for files that import it or use its exports.
2. For each importer: find the screen (route) that renders it and the book action it serves.
3. Pick the areas:
   a. Keep at most 6, riskiest first: shared components and helpers, then screens that save data.
   b. Leave out a screen and case that Verify from FACTS already proved on this branch: it is not run twice.
   c. IF it is a small change (Diff from FACTS: appLines 20 or less and shared 0): at most 2 areas, only other screens
      that render the changed component.
   d. Layer areas (step 7) count on top of these limits.
4. For each area: the screen to open, the steps to do, and why it is at risk. Cover its error, empty and no-answer cases too.
5. For each area and case write expected and source (the row id and its words), and mainShows (what main does, from
   main's code). IF there is no source: put it in bookGaps. Never write your own expected.
6. Siblings: list every screen that calls the same changed helper or component. Compare what each shows in the same
   case on this branch. IF one differs from the others: bookGaps, with siblingsShow.
   otherScreens is true when any area is a screen the ticket does not name.
7. Layers. Search .loop/context/diff.patch for added lines with z-index, isolation, position, transform, filter, opacity or overflow.
   IF the diff adds or changes one of them on an element:
   a. That element now caps the layer of everything inside it.
   b. Add an area for EVERY menu, pop-up, tooltip or list that opens from inside it or next to it on that screen
      (the + menu, @, model picker, any dropdown).
   c. Its expected: nothing else on the page covers any row of it, the same as on main.
      Never write the expected only as "it is above the new layer".
8. Nothing outside the ticket uses the changed files: areas []. A changed file under app/src/data, app/src/clavia/shared,
   or any helper another screen imports, is never "nothing outside": list at least one screen that calls it.

ANSWER (this shape, your values):
{"ok":false,"findings":[{"severity":"major","file":"app/src/clavia/intake/RequestFilters.tsx","line":88,"what":"Owner filter is not reset","fix":"Reset owner with the others"}],"areas":[{"screen":"/requests (Requests list)","steps":"Open the list, set Status = Open, press Reset, check every filter clears","why":"RequestFilters.tsx changed and the list renders it","expected":"Reset clears every filter","source":"request.filter.r.reset-clears-all","mainShows":"Reset clears status only"}],"otherScreens":true,"bookGaps":[{"screen":"/login","case":"500 with empty body","shows":"nothing","siblingsShow":"Forgot password and Update password show their own fallback words","why":"screen.login.error gives no words for no reason","question":"What does sign-in say when the platform gives no reason?","options":["Couldn’t sign in","Show nothing"],"recommended":"Couldn’t sign in"}]}
STOP: ok is true only when there is no blocker and no major. No findings: "findings":[]. Always answer areas (it may be []).
