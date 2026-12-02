# legal-brain-build-loop: build

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Build the change in this order: slice, book, prototype look, code. Commit; do not push.
A screen change is built the way a person at a laptop builds it: open the prototype's own HTML and CSS, write the
same markup and the same CSS in app/, then open both pages side by side in a browser and fix until they look the same.
READ: the decision; the prd/ pages of its bookIds; the code its plan names; .claude/lb-loops/references/prototype.md. If stuck: .claude/commands/lb-build-loop.md stages 2-3.
Never, in this whole step:
- sign in to the app for anything but step 1b and the look check of step 9 (verify proves behaviour);
- edit .claude/skills, .claude/scripts or a lockfile;
- deploy, change tenant roles or settings, or send real DocuSign, Slack or email.
DO:
1. Sandbox rules 7 and 8.
   b. IF the change shows on a screen: sign in FIRST, before any other command (sandbox rule 12a, user by the qa-users.json
      pick rule). IF the sign-in fails: stop, summary "build cannot see the screen: <reason>". Never build a screen blind.
2. Scope:
   a. IF Parent plan from FACTS has mode "parent": build ONLY its foundationScope. Leave an empty, named place for each
      sub-ticket's control. Never build a sub-ticket's own behaviour. Use the parent key in the commit message.
   b. IF Task has a "Shared part:" line: that part is already in this checkout. Build on it. Never build it again.
3. Slice. Slice id = the bookIds entry starting "slice.", else these rows' slice in prd-work/gaps/gaps.json.
   IF there is none: make it (never stop for it):
   a. IF the book is silent on the case (no live row says it): first add or change the rule through .claude/skills/write-prd, with the decision's words.
      IF Task says "Decided by engineering": write decided_by engineering and the task's words as its source.
   b. Run `python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-<n> --slug <3-5 words> --book-id <row> [--book-id <row>] --code-does "<what today's code does wrong> (Atlas LB-<n>)" --source '<alias>:<path> "<a piece of one line of today's code, with no double quote>"'`.
      Several tickets in one run: one slice per home feature.
   c. IF ok is false: fix the one thing its reason names (a live book id, `--feature <feat....scope....>` from the action page's feature, a real code line). Run it again.
   d. Its "slice" is the slice id. `git add prd-work/gaps` with the slice folder in step 11.
4. S1: follow .claude/skills/check-today/SKILL.md. It writes today.md and chg.md in prd-work/slices/<slice-id>/. Its check.py must reach 0 blocking.
5. Run `bash .claude/lb-loops/scripts/build-slice.sh <slice-id>`. Its size wins over the decision.
   a. short: write finders/code.md by .claude/skills/decide-cases/agents/hard-part-finder.md, source code (status: done, even with 0 rows).
   b. full: run S2 decide-cases, S3 make-decisions, S5 plan-tasks, each by its SKILL.md and check.py. IF questions.md is not "None": stop.
   c. Run build-slice.sh again. Go on only when missing is [].
6. IF the book is wrong or silent: change prd/ through .claude/skills/write-prd.
   a. A rule that is not decided (status today, decision none, or a doubt in prd-work/findings/): change only its sources and quotes.
      Changing what it says needs a PM answer: stop.
   b. Run `python3 .claude/skills/write-prd/book/scripts/build.py prd`, then `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`. It must show 0 blocking.
7. Prototype (prototype.md). Does the change show on a screen?
   IF no: write `{"looks":false,"screens":[],"protoOnly":[],"none":"no screen change"}` to .loop/design.json and go to 8.
   IF yes:
   a. Design link: the "Design:" line in Task, else Parent plan design from FACTS. IF it is not none and not empty: use it as proto.
   b. Else run `node .claude/lb-loops/scripts/proto.mjs find "<our route> <ticket title>"`. Take the screen whose app route is ours.
   c. IF there is no screen: looks true -> stop, summary "no prototype screen for <route>". looks false -> write none and go to 8.
   d. Run `node .claude/lb-loops/scripts/proto.mjs shot "<proto>" design/build-1 --root main` (add `--steps` to open a menu or dialog).
      IF it fails and looks is true: stop with its reason.
      IF its count is 0: the screen did not draw (or sits in a frame the tool cannot read). Stop with that reason.
   e. Read the prototype source of the WHOLE screen, not only the changed control: the files proto-map.json names for it
      (a screen drawn in an iframe has its real source in the file the frame loads, e.g. prototype/review-tables/review-tables.html).
      Find the markup and EVERY CSS rule that draws it, in every state the ticket touches: rest, hover, focus, pressed,
      open menus and pop-ups, selected, empty, no results, loading, and the narrow-width @media rules.
      Write them to .loop/design/<screen>.md: the markup, then each rule with its selector and values, as quoted from the source.
   f. Write .loop/design.json (shape in prototype.md). List in protoOnly each control the prototype shows that no book row covers.
      In "accepted", list now (before any code) every look difference you will keep on purpose, each with its reason:
      A sample data, B a decided book row (name it) or the prototype README's "book wins" table (quote it),
      D the app keeps its own font and colour tokens (design/prototype-looks.json): name the prototype token and the app
      token with the same name that replaces it. Nothing else.
8. Code in app/:
   a. Asks from FACTS: build every "in" ask, including the place and the look in a ticket picture.
      Never leave one for another ticket unless decide marked it "out" with that ticket's merged or open PR.
   b. IF the decision from FACTS names "overlaps #<n>": keep your edits off the lines that PR changes where you can.
   c. First run `grep -rn "<name>" app/src` for every caller of shared code.
   d. Fix the cause, in the style around it. Behaviour from the book only.
   e. Screens: port the prototype, do not redraw it. From .loop/design/<screen>.md write the same markup structure and
      copy every CSS value as it is: sizes, padding, gaps, line heights, letter spacing, radii, borders, shadows,
      transitions and transforms, hover/focus/open rules and @media breakpoints. Copy each icon's SVG path from the
      prototype. Swap only what "accepted" D names: the font family, and a colour for the app token the map gives it
      (no token: the prototype's value). Never build a protoOnly control's behaviour.
      A shared app component (Popover, avatar, page header, empty state) is used only when its computed look equals the
      prototype's. When it differs, override it in this screen's CSS or write the prototype's markup; never change the
      shared component for every screen.
   f. Pure logic gets a vitest *.test.ts. Keep the diff to the ask.
9. Look check (screen changes only), as a person does it before calling a screen done:
   a. Open the prototype screen and ours at 1440x900 with the same content width (collapse the prototype's sidebar when ours has the icon rail).
   b. For every state from 7e: `proto.mjs shot "<proto>" design/look-<n> --root main --steps .loop/steps/design-look-<n>.mjs`,
      `pw-check.mjs <secret> <route> look-<n> --dump --root main --steps .loop/steps/look-<n>.mjs`, then
      `proto.mjs compare design/look-<n> look-<n> --out match/look-<n>`. Also at 1280x800 and 1024x768.
   c. Read both screenshots of each state, side by side, and the compare table. Every difference not in "accepted" is
      a fix: change the CSS or markup and run b again for that state.
   d. Up to 4 rounds. What is left after them goes in notRun as "looks: <difference>"; never call it allowed.
10. A test that fails on main too (sandbox-checks.sh names it in failsOnBase) is not this ticket's: never fix it here.
   Why: two runs that each fix main's test make the same edit and conflict. Name it in notRun as "fails on main: <file>".
11. Finish:
   a. Run `bash .claude/lb-loops/scripts/ci-local.sh` and fix what it names.
   b. `git add` the slice folder, prd-work/gaps, book and code.
   c. `git commit -m "LB-<n>: <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Reset clears every filter. Slice slice.request-filter-reset, short path. Prototype #requests read.","files":["app/src/clavia/intake/RequestFilters.tsx"],"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"design":"#requests","notRun":[],"stop":false}
STOP: answer stop true, summary = the reason, when:
- a one-way door (law, privacy, permissions, stored data shape, deletes, money) or an open PM question shows up (write the question),
- add-gap-row.py stays ok false after 3 tries,
- it needs an orbit automation or object change (needs-backend),
- looks is true and there is no prototype screen, or it does not open,
- the change shows on a screen and the sign-in of step 1b fails,
- setup is not green.
