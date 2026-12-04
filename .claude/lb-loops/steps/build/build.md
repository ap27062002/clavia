# legal-brain-build-loop: build

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.
First read .claude/lb-loops/references/sandbox.md. Obey it.

GOAL: Write the code for the ticket. A screen is built the way a person at a laptop does it: copy the prototype's
markup and CSS, open both pages side by side, and fix until they look the same. Commit; do not push.

The slice and the book are done (Slice in FACTS). The prototype is written down (Design in FACTS, .loop/design.json,
.loop/design/<screen>.md). Never redo them.

READ: the decision and asks in FACTS; the code its plan names; .loop/design.json; each .loop/design/<screen>.md.

Never, in this step: deploy; change tenant roles or settings; send real DocuSign, Slack or email.

DO:
1. Do SIGN IN when .loop/design.json has screens. (It must be the first command.) It fails: stop, summary "build cannot see the screen: <reason>".
2. Do SETUP.
3. Design gate from FACTS says ok false? Fix .loop/design.json and the design files first. Then run
   `python3 .claude/lb-loops/scripts/gate.py design --looks <looks>` until ok is true.
4. Scope:
   a. Parent plan mode "parent": build ONLY its foundationScope. Leave an empty, named place for each sub-ticket's control.
   b. Task has a "Shared part:" line: that part is already here. Build on it.
5. Build every "in" ask from FACTS: its behaviour, its place and its look. An ask is left out only when decide marked it "out".
6. Before you change shared code, run `grep -rn "<name>" app/src` and read every caller.
7. The decision says "overlaps #<n>"? Keep your edits off the lines that PR changes.
8. Behaviour comes only from the book rows and PM answers. Fix the cause, in the style of the code around it.
9. Screen code: port the prototype. Do not redraw it.
   a. Write the same markup structure as .loop/design/<screen>.md.
   b. Copy every CSS value as it is: sizes, padding, gaps, line height, letter spacing, radius, border, shadow,
      transition, transform, hover/focus/open rules, @media breakpoints.
   c. Copy each icon's SVG path.
   d. Swap only what an "accepted" D row names (font family, same-name colour token).
   e. A shared app component (Popover, avatar, page header, empty state) is used only when it looks the same.
      Otherwise override it in this screen's CSS. Never change the shared component for every screen.
   f. Never build behaviour for a protoOnly control.
10. Pure logic (a helper, parser, mapping): add a vitest `*.test.ts` beside it.
11. Look check, for each state in .loop/design.json, at 1440x900, then 1280x800 and 1024x768:
    a. `node .claude/lb-loops/scripts/proto.mjs shot "<proto>" design/look-<n> --root main --steps .loop/steps/design-look-<n>.mjs`
    b. `node .claude/lb-loops/scripts/pw-check.mjs <secret> <route> look-<n> --dump --root main --steps .loop/steps/look-<n>.mjs`
    c. `node .claude/lb-loops/scripts/proto.mjs compare design/look-<n> look-<n> --out match/look-<n>`
    d. Open both screenshots and .loop/proof/match/look-<n>.md. Every row not in "accepted" is a fix: change the CSS or markup.
    e. Run a to c again for that state. 4 rounds at most. Left after that: notRun "looks: <difference>".
12. A test that also fails on main (sandbox-checks.sh lists it in failsOnBase) is not yours. Never fix it. notRun "fails on main: <file>".
13. Finish:
    a. Run `bash .claude/lb-loops/scripts/ci-local.sh`. Fix what it names.
    b. `git add` the app files you changed.
    c. `git commit -m "LB-<n>: <what> (<book ids>)"`.

ANSWER (this shape, your values):
{"summary":"Reset clears every filter; Reset button ported from #requests.","files":["app/src/clavia/intake/RequestFilters.tsx"],"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"design":"#requests","notRun":[],"stop":false}
bookIds: copy them from Slice in FACTS.

STOP: answer `"stop": true` and the reason in summary when:
- a one-way door (law, privacy, permissions, stored data shape, deletes, money) or an open PM question shows up;
- it needs an orbit automation or object change (needs-backend);
- the SIGN IN of step 1 fails.
