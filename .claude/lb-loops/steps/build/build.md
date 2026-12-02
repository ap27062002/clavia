# legal-brain-build-loop: build

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Build the change: slice first, then the book, then the prototype look, then the code. Commit; do not push.
READ: the decision; the prd/ pages of its bookIds; the code its plan names; .claude/lb-loops/references/prototype.md. If stuck: .claude/commands/lb-build-loop.md stages 2-3.
DO:
1. Sandbox rules 7 and 8.
2. Scope:
   - Parent plan from FACTS has mode "parent": build ONLY its foundationScope. Leave an empty, named place for each
     sub-ticket's control. Never build a sub-ticket's own behaviour. Use the parent key in the commit message.
   - Task has a "Shared part:" line: that part is already in this checkout. Build on it. Never build it again.
3. Slice. Slice id = the bookIds entry starting "slice.", else these rows' slice in prd-work/gaps/gaps.json. None: make it (never stop for it):
   a. Book silent on the case (no live row says it): first add or change the rule through .claude/skills/write-prd, with the decision's words.
      Task says "Decided by engineering": write decided_by engineering and the task's words as its source.
   b. Run `python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-<n> --slug <3-5 words> --book-id <row> [--book-id <row>] --code-does "<what today's code does wrong> (Atlas LB-<n>)" --source '<alias>:<path> "<a piece of one line of today's code, with no double quote>"'`.
      Several tickets in one run: one slice per home feature.
   c. ok false: fix the one thing its reason names (a live book id, `--feature <feat....scope....>` from the action page's feature, a real code line). Run it again.
   d. Its "slice" is the slice id. `git add prd-work/gaps` with the slice folder in step 9.
4. S1: follow .claude/skills/check-today/SKILL.md. It writes today.md and chg.md in prd-work/slices/<slice-id>/. Its check.py must reach 0 blocking.
5. Run `bash .claude/lb-loops/scripts/build-slice.sh <slice-id>`. Its size wins over the decision.
   - short: write finders/code.md by .claude/skills/decide-cases/agents/hard-part-finder.md, source code (status: done, even with 0 rows).
   - full: run S2 decide-cases, S3 make-decisions, S5 plan-tasks, each by its SKILL.md and check.py. questions.md not "None": stop.
   - Run build-slice.sh again. Go on only when missing is [].
6. Book wrong or silent: change prd/ through .claude/skills/write-prd.
   - A rule that is not decided (status today, decision none, or a doubt in prd-work/findings/): change only its sources and quotes.
     Changing what it says needs a PM answer: stop.
   - Run `python3 .claude/skills/write-prd/book/scripts/build.py prd`, then `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`. 0 blocking.
7. Prototype (prototype.md). Does the change show on a screen? No: write `{"looks":false,"screens":[],"protoOnly":[],"none":"no screen change"}` to .loop/design.json and go to 8. Yes:
   a. Design link: the "Design:" line in Task, else Parent plan design from FACTS. Not none and not empty: use it as proto.
   b. Else run `node .claude/lb-loops/scripts/proto.mjs find "<our route> <ticket title>"`. Take the screen whose app route is ours.
   c. No screen: looks true -> stop, summary "no prototype screen for <route>". looks false -> write none and go to 8.
   d. Run `node .claude/lb-loops/scripts/proto.mjs shot "<proto>" design/build-1 --root main` (add `--steps` to open a menu or dialog).
      It fails and looks is true: stop with its reason.
   e. Read .loop/proof/design/build-1.txt and .json. Read the prototype files of that screen, only the part for this control.
   f. Write .loop/design.json (shape in prototype.md). List in protoOnly each control the prototype shows that no book row covers.
8. Code in app/:
   Asks from FACTS: build every "in" ask, the place and the look in a ticket picture included. Never leave one for
   another ticket unless decide marked it "out" with that ticket's merged or open PR.
   Decision from FACTS names "overlaps #<n>": keep your edits off the lines that PR changes where you can.
   a. `grep -rn "<name>" app/src` for every caller of shared code first.
   b. Fix the cause, in the style around it. Behaviour from the book only.
   c. Screens: build the same controls, words, order, icons, sizes, colours and spacing as the prototype. Use the app's tokens. Never build a protoOnly control's behaviour.
   d. Pure logic gets a vitest *.test.ts. Keep the diff to the ask.
9. No app sign-in in this step (verify checks our screen). Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
10. A test that fails on main too (sandbox-checks.sh names it in failsOnBase) is not this ticket's: never fix it here.
    Two runs that each fix main's test make the same edit and conflict. Name it in notRun as "fails on main: <file>".
    Run `bash .claude/lb-loops/scripts/ci-local.sh` and fix what it names. Then `git add` the slice folder, prd-work/gaps, book and code.
    Then `git commit -m "LB-<n>: <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Reset clears every filter. Slice slice.request-filter-reset, short path. Prototype #requests read.","files":["app/src/clavia/intake/RequestFilters.tsx"],"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"design":"#requests","notRun":[],"stop":false}
STOP: answer stop true, summary = the reason, when:
- a one-way door (law, privacy, permissions, stored data shape, deletes, money) or an open PM question shows up (write the question),
- add-gap-row.py stays ok false after 3 tries,
- it needs an orbit automation or object change (needs-backend),
- looks is true and there is no prototype screen, or it does not open,
- setup is not green.
