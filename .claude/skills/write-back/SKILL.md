---
name: write-back
description: Use after the proofs of a slice have passed (line step S9), to bring the product book up to date so it stays the only source of truth - rules that now run in code become today with a code source, each bug found in the slice becomes a check, a proof or a rule, fixed gap rows are closed, and the change note is merged.
user-invocable: false
---

# write-back

This skill is step S9 of the line (`<plugin>/skills/LINE.md`). It runs once per slice, after `prove` (S8) and before `review-pack` (S10).

In three sentences:
1. `start.py` opens the change note in the book and lists the work: each rule a passed proof names, each bug found in the slice, each gap row the proofs fixed. A passed proof is a row of `<book>/data/proofs.json` whose `last run` (from `data/runs.json`) is a pass with evidence.
2. Agents do the judged parts: the rule updater moves rules to `today` with a quote from the newest code, the bug converter turns each bug into a check, a proof or a rule, and a fresh reviewer re-reads every row the change can break.
3. `finish.py` merges the note (write-prd Way 3) and closes the gap rows, and `check.py` fails until nothing is left as only a note.

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>`, `<work>`, `<as-built>`, `<backend>` and `<frontend>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What it reuses

- **write-prd Way 3** (`<plugin>/skills/write-prd/SKILL.md`): the change note in `<book>/changes/open/chg.<date>.<slug>.md`, `build.py`, `generated/recheck.md`, `check.py`, then `changes/done/` and one line in `CHANGES.md`. This skill does those steps for one slice. It imports `build.py`, `check.py` and `parse.py` from `<plugin>/skills/write-prd/book/scripts/`. It never copies them.
- **write-prd's from-code way** (Way 1) for the as-built book: the code reader and the thing and action page writers, for the changed folders only.
- **The book's gap list** (`<book>/data/gaps.json`, written only through write-prd's `data.py`): `finish.py` sets a fixed gap row to `fixed`, with `fixed_by: <chg id>` and reason `fixed: <proof id> (<chg id>)`. Nothing edits `gaps.json` by hand.
- **check-today's `bugs.py`** (`<plugin>/skills/check-today/scripts/bugs.py`): the one home for the shape of `bugs.md` (`BUGS_HEADER`) and its checks. write-back imports it. It never copies the column list.
- **The 8-part agent cards** and "scripts count, agents judge" from `<plugin>/skills/LINE.md`.

One new file: `write-back.md` in the slice folder. It is the work list and the record of this step. No existing file holds "which rule moved, which bug became what, which gap closed".

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/start.py` | step 1: stops while the slice's proofs are not ready; else opens the change note, writes `write-back.md` and `write-back-start.json` |
| `scripts/apply_rules.py` | step 1b: writes the new rule sentences and rows of `chg.md` section 3 into the book pages |
| `scripts/merge_parts.py` | steps 2 and 4: joins the agents' part files (`write-back-parts/`) into `write-back.md` |
| `scripts/recheck.py` | step 3: runs `build.py`, adds the recheck rows this change reaches to `write-back.md` |
| `scripts/finish.py` | step 5: closes gaps, moves the note to `changes/done/`, adds the `CHANGES.md` line, runs `check.py` |
| `scripts/check.py` | checks the slice's write-back; exit 1 on a blocking fault |
| `scripts/test_check.py` | runs the whole flow on write-prd's sample book, then plants one fault per check and the cases that must pass |
| `scripts/common.py` | shared: slice file shapes, the slice's proofs (read through prove's `slice_proofs` and `run_of`), source helpers |
| `agents/rule-updater.md` | moves each proven rule to `today` with a newest-version code quote |
| `agents/bug-converter.md` | turns each bug into a check, a proof or a rule |
| `agents/recheck-reviewer.md` | fresh agent: re-reads every row the change can break |
| `templates/` | `write-back.md`, `bugs.md` (the shape other steps write), the change-note rows, the `CHANGES.md` line, the gap row |
| `scripts/fixtures/` | a made-up Taskboard book and one slice (`slice.add-and-remind`) that the tests use |

## Inputs (the slice folder, `<work>/slices/<slice-id>/`)

The shapes follow "Shapes every slice file must have" in `<plugin>/skills/LINE.md`. Every slice file has front matter `slice: <slice-id>`.

| File | Written by | Shape write-back reads |
|---|---|---|
| `chg.md` | check-today (S1) | one book ```` ```change ```` block with `id: chg.<date>.<slug>` and `decisions:`. If the file is a full change note (sections 1 to 3), it is used as it is; if not, `start.py` makes the note around the block |
| `<book>/data/proofs.json` and `data/runs.json` | write-proofs' feature mode, prove | the slice's proofs are the agreed rows whose `proves` names an id the slice touches. `slice_proofs` in `<plugin>/skills/prove/scripts/common.py` finds them, and write-back finds a slice's proofs nowhere else. `record_runs.py` (prove) has written each row's runs, read as its `last run`: `pass <date> <evidence>` or `fail <date> <evidence>` |
| `proof-results.md` | prove (S8) | read only for the `bug` cell of each fail row (`bug: bug.<slug>: <what>`), because a round that failed and then passed leaves no trace in the book row |
| `bugs.md` | any step | a table `\| id \| step \| what \| source \| class \| why missed \| book change \| stop repeat \|`; id `bug.<slug>` (see `templates/bugs.md`). `class` is `code` (book right, code wrong) or `book` (book wrong or silent). A book bug also has `similar/<bug id>/` with its finder files and `similar-misses.md` |
| `today.md` | check-today (S1) | front matter `slice_kind: bug` or `feature`; `bugs.py` reads it |
| `release.md` | release-to-test (S7) | front matter `backend_refreshed` (when the released automations were exported into `<backend>/`) and `made_up` (yes only for a test run with no real build) |
| decisions | make-decisions (S3) | `<book>/decisions/dec.<date>.<slug>.md`, named by each `decided` rule |
| gap list | scan-gaps | `<book>/data/gaps.json` (optional) |
| as-built book | write-prd Way 4 step 1 | `<as-built>/` (optional) |

A proof **passed** when its book row's `last run` is `pass <date> <evidence>` and the evidence is a file under the repo root that exists, or a link (`run_of` in prove). A pass with no evidence is not a pass.
A proof that **failed in any round** is a bug, even if it passed later. Its label in section 2 says what its last run did.
A rule the slice touches that no agreed row proves, or a row of the slice that is still `draft`, stops `start.py`: run the proofs step for that feature first. A rule with an open question gets no row yet; `start.py` says it waits on that question.

**No bug is fixed before we know why the book missed it.**
- A **code** bug says `book is right: <book id>`. That row is the rule its proof must prove.
- A **book** bug fixed the book first, through write-prd: a change note in `book change`.
- It says which write-prd card, step or check should have caught it, in `why missed`.
- It names what stops a repeat, in `stop repeat`: a `todo.<n>` in `<work>/notes/skills-todo.md`, or a `proof.<id>` in `<book>/data/proofs.json`.
- It also starts a hunt for similar misses: at least 3 fresh finders, `bugs.py merge`, then a fresh judge.
- Each confirmed place becomes a book change (or a question), a gap row, and a proof or todo.
- The slice is not done until no similar miss is `open`. WB11 runs `bugs.py` with `--stage closed` to test that.

The book keeps every proof: `<book>/data/proofs.json`, one row per proof, and its runs in `data/runs.json`.
write-prd's `proofs_page.py` reads them in the columns
`| id | proves | setup | action | expected | oracle | status | last run | test case | source |`
(`PROOFS_COLS` in write-prd's `book/scripts/parse.py`).
write-back never changes the `expected` of a row, and never edits a row that exists. A proof it adds for a bug is a new row with status `draft`, `last run` `not run`, `test case` `none yet` and source `n/a: written from the book`. It is agreed through the proofs step, and prove runs it in the next slice.

## Step 1. Start

```
python3 <plugin>/skills/write-back/scripts/start.py <book> <work>/slices/<slice-id>
```

Run `python3 <plugin>/skills/prove/scripts/record_runs.py <book> <work>/slices/<slice-id>` first. It writes each row's `last run` from `proof-results.md`, or from dev-loop's `evidence.md` and `results.json`. start.py never writes a result.
Add `--root <repo root>` to every write-back script when you do not run them from the repo root: evidence paths in `last run` start there.

It prints the counts: proofs passed, rules to move to `today`, bugs, gap rows to close, as-built folders.
It writes the change note in `<book>/changes/open/`: the slice's `chg.md`, plus one `changed` row per rule a passed proof names.
It writes `write-back.md` with `todo` in every cell an agent must fill, and `write-back-start.json` (the proof and rule ids at start, so `check.py` can tell new from old).
- A rule is listed only when **every** proof of it that ran passed its last run. One pass beside a fail is not enough; its gap stays open (R1).
- Section 3's `reason written` cell says `finish.py writes it`. No agent fills it.
- start.py reads the gap rows in `<book>/data/gaps.json`, and lists no gaps when the book has none.
- **A made-up run** (`release.md` `made_up: yes`): no rule moves to `today` and no gap closes. Section 1 says `not moved: made up run`. WB01 blocks if a rule was moved anyway. The change note gets no "now runs in code" rows.
It stops with a problem line, and writes nothing, when:
- a row of the slice is still `draft`, or a rule of the slice has no agreed row. Run the proofs step for that feature first.
- an agreed row of the slice has `last run` `not run`, or a pass whose evidence is not a file or link. Run `record_runs.py` (the slice goes back to prove).

**Where the new code is.** release-to-test (S7, its Step 9) exports every released automation into the UnifyApps Headless folder:
`<backend>/entities/WORKFLOW_DEFINITION/<id>_<version>.json`, the highest version being the released one.
Its `release.md` says when, in `backend_refreshed: yes <time>`. Quote that file. If `backend_refreshed` is `no`, WB02 blocks: send the slice back to S7 Step 9.
If `release.md` says `made_up: yes` (a test run with no real build), WB02 only reports: the code on disk did not change, so a rule may have no new quote.

## Step 1b. Write the new text into the book

```
python3 <plugin>/skills/write-back/scripts/apply_rules.py <book> <work>/slices/<slice-id>
```

No other step writes the new sentences of `chg.md` section 3 into the book pages. In the second run 7 book items stayed older than the change. This script writes each `#### <id> · <title>` sentence and each table row of section 3 onto the same id in the book. It leaves the ```` ```rule ```` block, and a row's `status` and `source` cells, to the rule updater. An id the book does not have yet is printed; the rule updater adds it with its block. WB13 fails while any section 3 text is not in the book.

## Step 2. Rules and bugs, in parallel

Start both agents in one message.

```
Read <plugin>/skills/write-back/agents/<card>.md and follow it exactly.
Book: <book>. Slice folder: <work>/slices/<slice-id>. Inventory: <work>/inventory.json.
Your list: section <1 or 2> of write-back.md. Write your rows only to <slice>/write-back-parts/<1-rules or 2-bugs>.md.
Write notes to <work>/notes/<card name>.md.
Return: each row with what you wrote, every question you raised, and every id you could not find.
```

- `rule-updater` fills section 1. It edits only the `status`, `proofs` and `sources` keys of those rule blocks (or the status and source cells of a ripple or part-way row). It does not touch `<book>/data/proofs.json`: the passed proofs are already rows there.
- `bug-converter` fills section 2. First it reads each bug's class. A failed proof's bug with no `bugs.md` row gets one now (step `S8`). A book bug is turned into nothing until its book change is merged and its similar-misses list is closed. Then one row per `bugs.md` row and per proof that failed once (`fail:<proof id>`). A new proof made here is a new `draft` row in `<book>/data/proofs.json`, **added after prove**. It is not run in this slice. The proofs step agrees it. `check.py` lists it in R4, and review-pack shows it as "added after prove" (it is not in `write-back-start.json`). WB04 blocks a new proof that is agreed or has a `last run`.
- Both add every id they add or change to the open change note: in its rows table and in its change block.
- **Each agent writes only its own part file** in `<slice>/write-back-parts/`. In the second run both saved `write-back.md` at once and one save wiped the other's section. When both are done: `python3 <plugin>/skills/write-back/scripts/merge_parts.py <work>/slices/<slice-id>`.
- **Run the bug converter again** when the rule updater added rows to `bugs.md` (a weak proof it found). You do not need start.py again: add the new bug rows to `2-bugs.md` and merge again. WB03 fails while a bug has no section 2 row.

## Step 3. Build and list the rows to re-check

```
python3 <plugin>/skills/write-back/scripts/recheck.py <book> <work>/slices/<slice-id>
```

It runs `build.py` and adds rows to section 4 from `generated/recheck.md`: `row` is the id to re-read, `changed` is the id this change touched. A recheck row whose first column the change touches gives one row per id in its re-read cell.

## Step 4. Re-check, and read the as-built book again

Start both in one message.
- **One fresh reviewer** with `agents/recheck-reviewer.md`. It must not be the rule updater or the bug converter. It writes `write-back-parts/4-recheck.md`; then run `merge_parts.py`. Each finding goes to the page's owner. Run step 3 again after the fixes.
- **The as-built book, if there is one.** Never edit it by hand. Run the code reader into a fresh folder: `python3 <plugin>/skills/write-prd/readers/<stack>/read.py <source-root> --out <as-built>-work/`. Then start write-prd's `thing-page-writer` and `action-page-writer` (Way 1, steps 3 and 4) for the folders in section 5 only, and write-prd's integrator to build and check the as-built book. Fill section 5: folder, the reader's `made_at`, which owners ran, the result.

## Step 5. Check, then finish

```
python3 <plugin>/skills/write-back/scripts/check.py <book> <work>/slices/<slice-id> --draft
python3 <plugin>/skills/write-back/scripts/finish.py <book> <work>/slices/<slice-id> --inventory <work>/inventory.json
```

`--draft` shows every fault except the ones `finish.py` fixes (the note's place, the `CHANGES.md` line, `status: done`, the gap list).
A check's `where` and `test` paths in section 2 start at `<plugin>`, the folder that holds `skills/` (`.claude` in an app repo).
`finish.py` refuses while any cell says `todo` or the book's own check has a blocking fault. It judges the book check the way `check.py <book>` does: a check the book's `known-faults.json` lists at or below its count warns, not blocks. Those are old faults a skills update brought. Without the list, finish once refused a slice for thousands of faults, none of its own (#268). It fills section 3's `reason written` cells itself. Then it closes the gaps, moves the note to `changes/done/` with `status: agreed`, adds one line to `CHANGES.md`, builds again, and runs `check.py`. It must exit 0.

| Check | Blocks | What it asks |
|---|---|---|
| WB00 | yes | `write-back.md` has its front matter, its 5 sections in order, exact table headers, no blank cell, `status: done` |
| WB01 | yes | every rule (or ripple or part-way row) whose every proof that ran passed is `today` and has a section 1 row; a rule lists the proof; a row still `decided` fails. A rule that is `today` now, was not at start, and has a proof that did not pass, fails too. With `made_up: yes`: no rule moved to `today`, and section 1 says `not moved: made up run` |
| WB02 | yes (report with `made_up: yes`) | each of those rules has a code source (not a decision, not a reference quote, not a book page), from the newest saved version; a ripple or part-way row may say `see <rule>` when that rule has one; `release.md`, when there, has `backend_refreshed` yes or n/a; a `pm:` quote the rule had at start (`write-back-start.json` `pm_sources`) is still there, beside the code quote |
| WB03 | yes | every bug (each `bugs.md` row, each proof that failed once) became a check, a proof or a rule that exists; a new proof is a row of `<book>/data/proofs.json`; a check id must be in the named script and its test; a check marked `proposed: <skill>` (a skill this run may not edit) needs a real skill folder and a check id |
| WB04 | yes | a proof or rule made from a bug is new (not in `write-back-start.json`), except a rule a book bug's own book change added; a new proof is a `draft` row that has not run (see R4) |
| WB05 | yes (report with `--draft`) | the change note is in `changes/done/`, not `changes/open/`; status `agreed`; its ids exist; every moved rule is in it; its rows table and its change block name the same ids; `CHANGES.md` has one line naming it |
| WB06 | yes | every gap row a passed proof fixes is `fixed` in `data/gaps.json`, with `fixed_by: <chg id>` and reason `fixed: <proof id> (<chg id>)`, and no such row is left open; section 3's `reason written` holds that reason (`finish.py writes it` only with `--draft`) |
| WB07 | yes | every recheck row this change reaches has result `ok` or `changed: <an id in the book>` |
| WB08 | yes | the book's own check (`<plugin>/skills/write-prd/book/scripts/check.py`) has every blocking count at 0, as `check.py <book>` judges it: a check `known-faults.json` lists at or below its count warns |
| WB09 | yes | with an as-built book: each moved rule is there, `today`, and cites the same code file; each changed folder has a section 5 row |
| WB11 | yes | `<plugin>/skills/check-today/scripts/bugs.py check --stage closed` passes on the slice: every bug has a class (B3); a code bug names the book row that is right (B4); a book bug names why missed (B5), its change note (B6) and stop repeat (B7); a code bug a person reported names the step that let it through and its stop repeat (B8); 3 fresh finders, one of them by code, a fresh judge, and no similar miss left `open` (M1 to M6). Each item starts with the bugs.py check id |
| WB12 | yes | every failed proof's bug (`bug: bug.<slug>` in its fail row of `proof-results.md`) has a row in `bugs.md`, so it has a class; a fail row with no bug cell fails too |
| WB13 | yes | every rule sentence and table row in `chg.md` section 3 is in the book pages (status and source cells may differ); `apply_rules.py` writes them |
| R1 | report | proofs that did not pass at their last run (their rules stay as they are) |
| R2 | report | bugs that became a check in a skill (tell that skill's owner); `proposed: <skill>` rows are not made yet |
| R3 | report | no as-built book to check |
| R4 | report | proofs added after prove (new draft rows): they run in the next slice |

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code (no `--draft`) | 0 |
| rules a passed proof names that are still `decided` (WB01) | 0 |
| bugs with only a note (WB03) | 0 |
| bugs with no class (WB11, WB12) | 0 |
| similar misses not closed (WB11) | 0 |
| change notes of this slice in `changes/open/` (WB05) | 0 |
| fixed gap rows still open (WB06) | 0 |
| recheck rows with no result (WB07) | 0 |

Also give `review-pack` (S10): the moved rules, the new checks (R2), the new questions (one-way doors first), R1, and the proofs added after prove (R4).

## Who decides

- **Agents decide alone:** the code quote for a rule the code matches; check, proof or rule for each bug; `ok` on a recheck row; adding a check to another line skill when its test still passes.
- **The person decides:** a new rule whose question is a one-way door (stored data shape, sends to real people, people part way through, deleting data, money, law, privacy, permissions); a rule where code and rule disagree after a passed proof, when that is a one-way door; a new check that breaks another skill's fixture.
- write-back never changes what a rule says. If the code does something else, the rule becomes `conflict` with a question; it does not become `today`.

## Rules for every agent

- Every `today` rule has a code quote from the highest saved version. The inventory names it.
- Never edit the as-built book by hand, `generated/`, `answers/`, `00-contents.md`, `gaps.json` or `gaps.md`.
- One bug, one row in section 2. A failed proof's bug is the cause of the failure, not the proof.
- Plain English. Short sentences. One idea per sentence.

## Time

Steps 1, 1b, 3 and 5 are scripts: each takes under 2 minutes. If one may hang, run it as
`perl -e 'alarm shift; exec @ARGV' 600 python3 <plugin>/skills/write-back/scripts/<script>.py ...` (macOS has no `timeout`).
The agents of steps 2 and 4: about 2 minutes per rule, 5 per bug, 1 per recheck row.

## Stamp the skill version

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <work>/slices/<slice-id>/write-back.md`.
(start.py stamps it too; stamp again if the skills changed during the step.) review-pack shows it.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill write-back \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill write-back`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
