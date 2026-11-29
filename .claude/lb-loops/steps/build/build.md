# legal-brain-build-loop: build

FACTS in your prompt hold this run's values. Where this file says "from FACTS", use them.

First read .claude/lb-loops/references/sandbox.md and obey it. Never push or open a PR. Never print a secret, cookie or token.
GOAL: Build the change: slice first, then the book, then the code. Commit; do not push.
READ: the decision; the prd/ pages of its bookIds; the code its plan names. If stuck: .claude/commands/lb-build-loop.md stages 2-3.
DO:
1. Sandbox rules 7 and 8.
- Parent plan from FACTS has mode "parent": build ONLY its foundationScope. Leave an empty, named place for each
  sub-ticket's control. Never build a sub-ticket's own behaviour. Use the parent key in the commit message.
- Task has a "Shared part:" line: that part is already in this checkout. Build on it, never build it again.
2. Slice id = the bookIds entry starting "slice.", else these rows' slice in prd-work/gaps/gaps.json. None: make it, never stop for it.
- Book silent on the case (no live row says it): first add or change the rule through .claude/skills/write-prd, with the decision's words. The task says "Decided by engineering": write decided_by engineering and the task's words as its source.
- Then run `python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-<n> --slug <3-5 words> --book-id <row> [--book-id <row>] --code-does "<what today's code does wrong> (Atlas LB-<n>)" --source '<alias>:<path> "<a piece of one line of today's code, with no double quote>"'`. Several tickets in one run: one slice per home feature.
- It answers ok false with a reason: fix that one thing (a live book id, `--feature <feat....scope....>` from the action page's feature, a real code line) and run it again. Its "slice" is the slice id.
- `git add prd-work/gaps` with the slice folder in step 8.
3. S1: follow .claude/skills/check-today/SKILL.md. It writes today.md and chg.md in prd-work/slices/<slice-id>/; its check.py must reach 0 blocking.
4. Run `bash .claude/lb-loops/scripts/build-slice.sh <slice-id>`. Its size wins over the decision.
- short: write finders/code.md by .claude/skills/decide-cases/agents/hard-part-finder.md, source code (status: done, even with 0 rows).
- full: run S2 decide-cases, S3 make-decisions, S5 plan-tasks, each by its SKILL.md and check.py. questions.md not "None": stop.
- Run build-slice.sh again. Go on only when missing is [].
5. Book wrong or silent: change prd/ through .claude/skills/write-prd.
- A rule that is not decided (status today, decision none, or a doubt in prd-work/findings/): change only its sources and quotes. Changing what it says needs a PM answer: stop.
- Then run `python3 .claude/skills/write-prd/book/scripts/build.py prd` and `python3 .claude/skills/write-prd/book/scripts/check.py prd --changed-since origin/main`. It must show 0 blocking.
6. Code in app/: `grep -rn "<name>" app/src` for every caller of shared code first. Fix the cause, in the style around it. Pure logic gets a vitest *.test.ts. Keep the diff to the ask.
7. No browser and no sign-in in this step: the verify step checks the screen. Never edit .claude/skills, .claude/scripts or a lockfile. No deploys, no tenant roles or settings, no real DocuSign, Slack or email.
8. Run `bash .claude/lb-loops/scripts/ci-local.sh` and fix what it names. Then `git add` the slice folder, prd-work/gaps, book and code, then `git commit -m "LB-<n>: <what> (<book ids>)"`.
ANSWER (this shape, your values):
{"summary":"Reset clears every filter. Slice slice.request-filter-reset, short path.","files":["app/src/clavia/intake/RequestFilters.tsx"],"bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"notRun":[],"stop":false}
STOP: answer stop true, summary = the reason, when: a one-way door (law, privacy, permissions, stored data shape, deletes, money) or an open PM question shows up (write the question), add-gap-row.py stays ok false after 3 tries, it needs an orbit automation or object change (needs-backend), or setup is not green.
