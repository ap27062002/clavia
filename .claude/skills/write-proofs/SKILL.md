---
name: write-proofs
description: Use at step S4 of the line, after a slice has cases.md (decide-cases) and its decisions (make-decisions), and before tasks are planned. Writes a locked expected result for every touched rule, grid row and decision of the slice, by an agent that will not build it, into the slice's proofs.md and the book's proofs.md. Also use when write-back must change a locked proof.
user-invocable: false
---

# write-proofs

This skill writes the proofs of one slice.
A proof is an expected result that a test can check: the starting data (setup), the action and its actor, the result you can see (expected), how it is checked (oracle), and what counts as fail.
An agent that did not and will not build the change writes it. Once locked, only write-back (S9) can change it, with a reason and who decided.

In three sentences:
1. The proof writer writes one proof row for every touched rule and row of the slice, and for every decision, into `proofs.md`.
2. A fresh reviewer tries to picture a wrong build that still passes each proof, and the writer fixes what it finds.
3. `lock.py` adds prove's hash of each proof to the "2. Lock" table and copies a row into the book's `proofs.md`; `check.py` fails if a locked proof changes with no "Changed after lock" row.

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>`, `<work>`, `<as-built>`, `<backend>` and `<frontend>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What it reuses

- **write-prd's book reader** (`parse.py`, `ids.py`, `md.py`). `scripts/common.py` imports them. This skill never reads a book page itself.
- **prove's lock hash** (`skills/prove/scripts/lock.py` and its `proof_hash`). There is one hash, over the columns id, rule, kind, oracle, setup, action, expected. `lock.py` here runs prove's script for the rows, and `check.py` uses prove's `lock_check`. So S4 and S8 can never disagree about a lock.
- **The book's ids.** Proof ids are `proof.<slug>`. Rule, row, actor, decision and question ids are the book's.
- **decide-cases' `cases.md` and `hard-parts.md` headers, make-decisions' decision blocks and `questions.md`, check-today's `chg.md`**, read as those skills write them.
- **The 8-part agent card and the fresh-reviewer rule** from write-prd.

One new thing: the **proof row**. The book's example block (Given, When, Then) has no oracle, no fail rule, and no lock. A test needs all three. The first 7 columns are the shape LINE.md gives S4; the other 8 are what this skill checks.

## What is in this folder

| Path | What it is |
|---|---|
| `agents/proof-writer.md` | card for the agent that writes the proofs |
| `agents/proof-reviewer.md` | card for the fresh agent that tries to break them |
| `templates/proofs.md` | the slice file this skill writes |
| `templates/proof-review.md` | the reviewer's file |
| `templates/book-proofs.md` | the shape of `<book>/proofs.md`; `lock.py` makes the page from it |
| `scripts/check.py` | checks P01 to P19 (blocking) and R01 to R05 (report) |
| `scripts/lock.py` | locks the proofs, writes the book rows, lets write-back change a proof with a reason |
| `scripts/common.py` | reads the slice files; loads write-prd's reader and prove's hash |
| `scripts/test_check.py` | a small fixture, planted faults before the lock (each must also make the lock refuse), the right form of each P18 and P19 fault, lock tests and 1 book test; must pass |
| `scripts/fixtures/` | a made-up courses app: a 4-thing book and one slice |
| `scripts/fixtures/` | a made-up courses book and one slice (`slice.lesson-delete-safe`) that the tests use |

## Inputs

All in `<work>/slices/<slice-id>/` unless said.

| Input | Written by | Needed |
|---|---|---|
| `cases.md` | decide-cases (S2) | yes |
| `chg.md` | check-today (S1) | yes |
| `hard-parts.md` | decide-cases (S2) | no; each kept hard part with `becomes: proof: ...` must get a proof |
| `questions.md` | make-decisions (S3) | no; open one-way questions make proofs wait |
| `<book>/decisions/dec.*.md` | make-decisions (S3) | yes, for every decision of the slice |
| the book | write-prd | yes |
| `today.md` | check-today (S1) | only to set `fails today` |

## Outputs

| File | Who writes it | What it holds |
|---|---|---|
| `proofs.md` | proof writer (sections 1, 4, 5); `lock.py` (sections 2, 3, 6 and `status: locked`) | `## 1. Proofs`, `## 2. Lock`, `## 3. Changed after lock`, `## 4. Rows with no proof`, `## 5. Waiting proofs`, `## 6. Open findings` (`finding \| what \| why left open`, or `None:`) |
| `proof-review.md`, `proof-review-round-<n>.md` | proof reviewer | every proof with the wrong build tried; findings |
| `<book>/proofs.md` | `lock.py` only | `id \| proves \| setup \| action \| oracle \| status \| last run \| source`, one row per locked proof whose rows are all in the book |

### The proof row (section 1)

| Column | What goes in it |
|---|---|
| id | `proof.<slug>` |
| rule | one rule id, from the book or one `chg.md` adds; for a ripple or part-way row, the rule that row names |
| kind | `new` (the rule is added or changed by `chg.md`) or `ripple` |
| oracle | `stored`, `screen`, `api`, `run`, joined with ", "; exactly the kinds of parts in expected |
| setup | records and people by name, made the way a user makes them; parts joined with "; " |
| action | the actor id, a name, and what they do, where |
| expected | `screen:`, `stored:`, `api:`, `run:` parts, then one `fail if:` part; at least one screen: or stored: |
| rows | the cases.md rows, chg.md rules and `hp.` ids it also proves, or none |
| decisions | every decision that settles a row it proves, or none |
| covers | rule, refusal, ripple, part-way, history, hidden-link, screen-text, other-case, hard-part, read-back |
| states | the part-way states the setup puts people in, or none |
| json path | for hidden-link: the link's "stored at" JSON path, or none |
| actor | a book actor id |
| fails today | yes, no or unknown |
| book | yes, after-write-back (a row is not in the book yet), or no (waiting only) |

Section 5 has the same columns plus `waits on` (a question id).

## Steps

### Step 1. Check the inputs
Copy `templates/proofs.md` into the slice folder, delete the example row, and run:
```
python3 <plugin>/skills/write-proofs/scripts/check.py <slice> --book <book> --before-review
```
P03 and P05 list every row and decision that needs a proof. If `cases.md` still has `todo` answers, stop and send it back to decide-cases.

### Step 2. Write (proof writer)
Start one proof writer with `agents/proof-writer.md`. Give it a name no builder of this slice uses. It fills `proofs.md` and runs `check.py --before-review` until every blocking line is 0.

Brief:
```
Read <skill>/agents/proof-writer.md and follow it exactly. Also read <skill>/SKILL.md and <skill>/templates/proofs.md.
Book: <book>. Slice folder: <work>/slices/<slice-id>.
Your name: <proof-writer-name>. Put it in written_by. You will never build this slice.
Return: the proof count by covers and by oracle, the waiting proofs, and every row you could not turn into a result you can see.
```

### Step 3. Review (fresh proof reviewer)
Start one proof reviewer with `agents/proof-reviewer.md`. It must be a new agent: not the writer, not a builder. Add its name to `reviewed_by`, which holds one name per round (`a, b`). Before round 1 it may still be empty; from the lock on, P01 needs every round's reviewer in it.
It writes `proof-review.md`. Send each blocking finding to the writer. The writer fixes and runs the check again.
Then a new reviewer does round 2 and writes `proof-review-round-2.md`. At most 3 rounds. After that, any blocking finding goes to the person with the evidence: lock with `--open-finding "<id>: <what>"` (repeat it, and add `--why`) so the finding lands in section 6 of `proofs.md`, and review-pack shows it in its section 1.

### Step 4. Lock
When the last round has 0 blocking findings, the main session runs:
```
python3 <plugin>/skills/write-proofs/scripts/lock.py <slice> --book <book> --by <proof-writer-name>
python3 <plugin>/skills/write-proofs/scripts/check.py <slice> --book <book>
```
`lock.py` refuses to lock while any check fails, including a missing reviewer or a missing review file. It runs prove's `lock.py` for the hash rows, adds them to "2. Lock", writes the book rows, writes section 6, and sets front matter `status: locked` once every proof is locked (hand-to-nebula reads it).
Commit `proofs.md` and `<book>/proofs.md` together. From then on, P14 compares the lock rows with the copy at git HEAD.

### Step 5. A waiting proof gets its answer
When the person answers its question, the writer writes the expected, moves the row from section 5 to section 1, and steps 3 and 4 run for that proof only. It had no lock yet, so this is a first lock, not a change.

### Changing a locked proof (write-back only)
Only S9 write-back may change a locked proof, for a reason such as "a correct build fails it" from `proof-results.md`. It edits the row, then runs:
```
python3 <plugin>/skills/write-proofs/scripts/lock.py <slice> --book <book> --by write-back --change <proof id> --reason "<why>" --decided-by "person: <name>"
```
`--decided-by` may also be a decision id. This adds a row to "3. Changed after lock". The lock row stays as it was. Any other change makes P13 fail, and prove's own lock check fails too. A builder never changes a proof. If a builder thinks a proof is wrong, it says so in its report; write-back decides.

## Checks

| Id | Blocks | What |
|---|---|---|
| P01 | yes | front matter (id, kind proofs, slice, written_by, status; reviewed_by from the lock on: each name wrote a `proof-review*.md`, and each `proof-review*.md` writer is in it; only `--before-review` skips this), the 6 sections, the exact table headers, every open finding cell filled |
| P02 | yes | every cell filled, id `proof.<slug>`, values from the closed lists, kind new only when chg.md adds or changes the rule |
| P03 | yes | every touched row has a proof: cases.md rows (not n/a), chg.md added and changed rules, kept hard parts whose `becomes` holds `proof:` anywhere (also `out of slice: <slice>; proof: <what>`) |
| P04 | yes | the rule column is a rule id from the book or chg.md; every row a proof names is a touched row or a kept hard part (`hp.`) |
| P05 | yes | every decision of the slice has a proof; a proof of a row settled by a decision names it |
| P06 | yes | expected has a screen: or stored: part, a fail if: part, and no word nobody can check ("correctly", "works", "handled", "should") |
| P07 | yes | the oracle column names exactly the kinds of expected parts |
| P08 | yes | the actor is a book actor, and the action names it |
| P09 | yes | every part-way and step-kind row has a part-way proof whose states list that state |
| P10 | yes | every history row, and every row a delete or merge keeps pointing at a gone record, has a history proof with a screen: part |
| P11 | yes | every row on a link stored inside JSON has a hidden-link proof for each json path the link's "stored at" names (a proof may list several: `a, b`) |
| P12 | yes | a proof of a row with an open question is in section 5; a waiting proof names an open question and has book: no; its expected names how it differs between the question's options (one that holds under every option is a section 1 proof now); a row with no open question needs a section 1 proof, not only a waiting one |
| P13 | yes | every proof is locked, and matches its lock or has a "Changed after lock" row decided by a person or a decision; front matter says `status: locked` |
| P14 | yes | lock rows and change rows are only added, never changed or removed (git HEAD or `--lock-base`) |
| P15 | yes | book: yes only when every row is in the book, and after-write-back only for rows not in the book (runs with `--before-review` and `--before-lock` too); after the lock, each book: yes proof has a book row whose source names the lock hash |
| P16 | yes | the writer is not the reviewer, and is not named in `tasks.md` or `nebula-brief.md` |
| P17 | yes | a proof of a write rule (an action whose verb is create, update, delete, archive, restore, move, copy or merge, or domain with `writes_fields`) is tagged `read-back` and has a `screen:` part; a `refusal` proof is not a write |
| P18 | yes | a `screen:` part that says a value does not move, holds one size or settles once names `every <n> ms for <m> ms` (at least 3 readings) and judges every reading (`every reading is the same`, min and max, or distinct values); prove's P05 then needs that many readings and refuses a pass whose readings differ |
| P19 | yes | a count in expected is of records the setup names, or is a query read at run time (never a number copied from data others write); a claim against an earlier figure ("faster", "30% less", "than before") says both arms are read alternating in one window, with the spread |
| R01 | no | counts by covers and oracle |
| R02 | no | added or changed rules with no proof that fails on today's code |
| R03 | no | proofs checked only through an api reply |
| R04 | no | whether the lock rows were compared with an older copy |
| R05 | no | rows answered n/a in cases.md that section 4 does not list |

## Done

Report each as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| touched rows with no proof (P03) | 0 |
| decisions of the slice with no proof (P05) | 0 |
| proofs with no expected you can see (P06) | 0 |
| proofs the last review round read, with a wrong build tried | 100% |
| blocking findings in the last review round | 0 |
| proofs not locked, or changed with no reason (P13) | 0 |
| prove's `lock.py <proofs.md> --check` | exit 0 |
| `test_check.py` | passes |
| added or changed rules with no proof that fails today (R02) | 0, or each named with a reason |

Also give the person: the waiting proofs and the question each waits on, first.

## Who decides

- **Agents decide alone:** how to group rows into proofs; the names and numbers in each setup; the oracle; whether a review finding blocks.
- **The person decides:** nothing new here. A one-way question from S3 that is still open makes its proofs wait. The person's answer unblocks them. A change to a locked proof names the person or the decision that allowed it.
- **Nobody but write-back** changes a locked proof.

## Rules

- The proof writer never reads the build plan, the brief to UnifyApps Headless, or the code diff.
- An expected result comes from the book and the decisions, never from what today's code does.
- A number in expected is read from what the setup made, or from a query at run time. Never copy a number from data others write.
- Make links in a setup the way a user makes them. Write rows straight to the store only for old data, and say so.
- Plain English. Short sentences. Exact names, numbers and words. No `|` inside a cell.

## The book's proofs page across locks

`lock.py` writes a row in `<book>/proofs.md` for each locked `book: yes` proof, each time it runs.
- It keeps the `last run` cell of a row that is already there. write-back writes that cell; a new lock never turns it back to "not run" (the second run lost them).
- It finds each source's line again by the proof id, every run. A proof added after the lock moves the lock rows; run `lock.py` again and every source points at its row (the second run broke 29 sources by 6 lines).

## Time and the skill version

`check.py` and `lock.py` take under a minute. The proof writer: about 5 minutes per proof. The reviewer: about 20 minutes per round; it writes `proof-review.md` first, with only its front matter and `status: started` (round 2 renames round 1's file to `proof-review-round-1.md`). If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/write-proofs/scripts/<script>.py ...` (macOS has no `timeout`).
Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/proofs.md <slice-dir>/proof-review.md`.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill write-proofs \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill write-proofs`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
The next slice cannot start (check-today W1) until each line is fixed, with a planted fault in this skill's test, or marked `not fixing: <why>`.
