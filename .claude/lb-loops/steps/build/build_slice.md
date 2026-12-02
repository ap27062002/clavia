# legal-brain-build-loop: build_slice

FACTS in your prompt hold this run's values. "from FACTS" means: use that value.
First read .claude/lb-loops/references/sandbox.md. Obey it.

GOAL: Make the slice files and any book change. Write no app code in this step. Commit; do not push.

READ:
- the decision in FACTS;
- the prd/ pages of its bookIds;
- .claude/lb-loops/references/recipes/slice.md;
- .claude/lb-loops/references/recipes/book-edit.md (only when step 5 or 6 changes the book).

DO:
1. Do SETUP.
2. Parent plan from FACTS has mode "parent"? Work only on its foundationScope and its bookIds.
3. Find the slice id. First yes wins:
   a. The decision's bookIds has an entry starting `slice.`: use it.
   b. prd/data/gaps.json has a row for these book ids with a slice: use that slice.
   c. Neither: go to step 4 to make one.
4. Make the slice (only when step 3 found none):
   a. The book says nothing about the case? First add the rule (step 5).
   b. Run `python3 .claude/lb-loops/scripts/add-gap-row.py --ticket LB-<n> --slug <3-5 words> --book-id <row> --code-does "<what today's code does wrong> (Atlas LB-<n>)" --source 'fe:<path under app/src> "<words from one code line, no double quote>"'`.
      Add one `--book-id` per row.
   c. ok false? Fix the one thing its reason names. Run it again. 3 tries at most.
   d. Its `slice` is the slice id.
5. Book change. Ask in order, first yes wins:
   a. The decision's prdRef starts "decided:" or "eng:": recipe book-edit.md Case 2, with that person.
   b. The book is silent on the ticket's case and the task says "Decided by engineering": Case 2, decided_by engineering.
   c. A rule the ticket touches is not decided and its sources are wrong: Case 3.
   d. Otherwise: change no book page.
6. Run `bash .claude/lb-loops/scripts/build-slice.sh <slice id>`. Read its `size`.
   a. short: make the files with recipe slice.md, parts A to F.
   b. full: make the short files first (parts A to F). Then the decide-cases, make-decisions and plan-tasks files:
      cases.md, hard-parts.md, questions.md, decisions-review.md, tasks.md. Copy their shape from the newest
      slice folder in prd-work/slices that has them. questions.md must say `None`. Not None: stop.
7. Run `bash .claude/lb-loops/scripts/build-slice.sh <slice id>` again. Go on only when `missing` is `[]`.
8. Commit:
   a. `git add prd-work/slices/<slice id> prd-work/gaps prd prd-work/pm`
   b. `git commit -m "LB-<n>: slice <slice id>"`

ANSWER (this shape, your values):
{"summary":"Slice slice.request-filter-reset made, short path. No book change.","slice":"slice.request-filter-reset","size":"short","bookIds":["slice.request-filter-reset","request.filter.r.reset-clears-all"],"bookChanged":[],"stop":false}

STOP: answer `"stop": true` and the reason in summary when:
- recipe slice.md section 7 answers yes (main already does it): summary "already true: <claims>";
- a one-way door (law, privacy, permissions, stored data shape, deletes, money) or an open PM question shows up: write the question;
- add-gap-row.py is still ok false after 3 tries;
- check.py or build-slice.sh still blocks after 6 runs: name the check id;
- SETUP is not green.
