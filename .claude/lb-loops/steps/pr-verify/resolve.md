# legal-brain-pr-verify-loop: resolve

GOAL: Settle the real conflicts the rebuild left, keeping both sides, and commit the PR as ONE commit on origin/<base>.

READ:
- FACTS in your prompt: this run's values. "from FACTS" means them.
- `.claude/lb-loops/references/sandbox.md`: rules ALWAYS and LONG COMMAND.
- Rebuild from FACTS: base, and conflicts (the files that hold markers).
- The checkout: branch pr-head holds the PR's whole change on origin/<base>, uncommitted.
- `.loop/pr-original.diff`: the PR's own diff before the rebuild. Read it first.
- Ticket from FACTS: its description says what the PR is for.

DO:
1. Write in notes, in one line, what the PR is for.
2. For each file in Rebuild conflicts, read the three copies:
   a. `git show :1:<file>`: the common base.
   b. `git show :2:<file>`: the base branch's side.
   c. `git show :3:<file>`: the PR's side.
3. Settle each file. Take the FIRST kind that fits it:
   a. Book rows (`prd/data/*.json`, `prd/screens/*.md`, any rule table): go row by row, keyed by the row's id.
      - Only one side changed a row: take that side.
      - Both sides changed it: keep both changes in one row.
      - One side added a row: keep it.
      - Never keep the same id twice.
   b. `app/package.json`: keep both sides' lines. Then run `cd app && bun install` as a LONG COMMAND, so `app/bun.lock` matches.
   c. Code and book text: keep both sides' changes.
4. Two sides truly contradict on a line? Take the FIRST that holds:
   a. The ticket is about exactly that line: keep the PR's side.
   b. Otherwise: keep the base's behaviour.
   c. Say which side you kept, and why, in notes.
5. Both commands must print nothing:
   a. `git diff --check`
   b. `grep -rnE '^(<<<<<<<|>>>>>>>) ' -- <the conflict files>`
6. IF a conflict file is under `prd/` or `prd-work/`: run both:
   a. `python3 .claude/skills/write-prd/book/scripts/build.py prd`
   b. `python3 .claude/skills/scan-gaps/scripts/join.py prd-work/gaps || true`
7. Commit ONE commit with the PR title from FACTS:
   `git add -A && git -c user.name=loop -c user.email=loop@local commit -q --no-verify -m "<PR title>"`
8. `git rev-list --count origin/<base>..HEAD` must print 1.
9. conflictsResolved is true only when steps 5, 7 and 8 all passed. Else false, with the reason in why.
10. Do not run the checks. The loop's checks_resolved stage runs them next.
11. Never push. Never open or merge a PR. The push_merge stage does that.

ANSWER (this shape, your values):
{"conflictsResolved":true,"files":["prd/data/proofs.json: both sides' rows, no id twice","app/src/clavia/playbooks/List.tsx: kept the base's new import and the PR's Run button"],"notes":"Lets a playbook run from its row. List.tsx: both sides kept, no contradiction.","why":""}

STOP:
- A file you cannot settle (git fails, a marker stays): conflictsResolved false. Name the file and why.
- Never change what the PR does. Your only edits settle the conflicts.
