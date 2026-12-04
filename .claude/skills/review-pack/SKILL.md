---
name: review-pack
description: Use when a slice has been built, released to test and proved (steps S1 to S8 of the line are done) and a person must say yes or no to it going live. Builds review.md, one page in the slice folder with what changed, the doors decided and still open, proof results with evidence, risks left, how to undo, and the exact things the person says yes to.
user-invocable: false
---

# review-pack

This skill is step S10 of the line (`skills/LINE.md`).
It makes one page for the person who says yes or no to a slice going live.

In three sentences:
1. `build_review.py` reads every file in the slice folder and the decisions the slice names, and writes `review.md`; no fact on the page is typed by hand.
2. One agent writes only `summary.md`: a plain title and one short paragraph; a second, fresh agent reads the page as the person would and sends gaps back to their steps.
3. `check.py` fails when a slice file is missing, a pass has no evidence, an open one-way door is not at the top, a bug has no class or a similar miss is still open, a skill left no went-wrong row, the page has no undo, or the page differs from a fresh build.

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>`, `<work>`, `<as-built>`, `<backend>` and `<frontend>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What it reuses

- **write-prd's readers.** `scripts/common.py` imports `md.py` and `parse.py` from `<plugin>/skills/write-prd/book/scripts/`. Book ids mean the same here as in the book.
- **The book's one test store.** A slice's proofs are the agreed rows of `<book>/data/proofs.json` that prove an id the slice touches, with their runs in `data/runs.json`. `scripts/common.py` loads prove's `common.py` under its own name. It calls `slice_proofs` for the rows, `run_of` for each row's `last run`, and `done` for the done rule. `evidence_ok` checks a failed row's evidence. No slice `proofs.md` is read. A row is `new` when it proves an id that `chg.md` adds or changes, or a `cases.md` row. Any other row proves an old rule the slice reaches, and the page calls it "re-proved".
- **The book's own blocks.** Questions are the book's ```` ```question ```` block. Decisions are the book's `decisions/dec.<date>.<slug>.md` with its ```` ```decision ```` block. The change is the book's ```` ```change ```` block. A decision belongs to an answered question when its `answers:` lists the question id. No new key was added.
- **decide-cases' tables.** `cases.md` rows (`id | row kind | other end | book says | answer | reason | question | door | source`) and `hard-parts.md` rows (`becomes`: a row, a question, `proof: ...` or `out of slice: ...`).
- **check-today's bug and went-wrong scripts.** `scripts/common.py` appends `<plugin>/skills/check-today/scripts/` to the path (never at the front: that folder has its own `common.py`). It uses `bugs.run(..., "closed")` and `bugs.counts(...)` for bugs and similar misses, and `skills_todo.ran(...)` for went-wrong rows.
- **The check output shape** of write-prd and scan-gaps: `<CHECK-ID> <block|report> <count> <first 5 failing items>`.

One new thing: **`summary.md`**, the only words an agent types for the page. It exists so the script can rebuild the page any time without losing them, and so a check can test them on their own.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | reads a slice folder: the files, the tables, the decisions it names |
| `scripts/build_review.py` | writes `review.md` |
| `scripts/check.py` | checks the slice folder and `review.md` |
| `scripts/test_check.py` | builds the fixture, checks it is clean, checks 3 page facts, then plants one fault per blocking check (29 in all) and fails unless each is caught |
| `scripts/fixtures/` | a made-up projects-and-tasks app: a tiny book with one change note, 4 agreed proof rows and their runs in `data/`, the todo lines in `data/lessons.json` (and in `notes/skills-todo.md` of the work folder, which check-today's `bugs.py` still reads), and one complete bug slice folder (a code bug, a book bug, a closed `similar/` folder, `went-wrong.md`) |
| `agents/summary-writer.md` | card for the agent that writes `summary.md` |
| `agents/pack-reader.md` | card for the fresh agent that reads the page as the person and writes `review-notes.md` |
| `templates/` | `summary.md`, `review.md` (its shape; never written by hand), `review-notes.md` |

## What each file must give

The slice folder is `<work>/slices/<slice-id>/`. Every file has front matter with `slice: <slice-id>` (check P02).
review-pack reads only the parts below. Extra columns and sections are fine.

| File | Step | What review-pack reads |
|---|---|---|
| `today.md` | S1 | its presence (the page links to it), and `slice_kind: bug` or `feature` (P13) |
| `bugs.md` | S1, any step | a bug slice only. The table `id \| step \| what \| source \| class \| why missed \| book change \| stop repeat \|`. `class` is `code` (the book is right, the code is wrong; why missed is `book is right: <book id>`) or `book` (the book is wrong or silent; why missed names the write-prd card, way or check that should have caught it, the book change is a change note in `<book>/changes/`, stop repeat is a `todo.<n>` or a `proof.<id>`). A feature slice has no `bugs.md`; the page says "No bugs in this slice" |
| `similar/<bug id>/` | S1 to S9 | one folder per book bug: 3 or more `finder-*.md` files and the merged `similar-misses.md`, judged by a fresh agent. Each place ends `fixed`, `question` or `rejected`. The page shows found, fixed, question, rejected and still open |
| `went-wrong.md` | every step | `skill \| step \| todo`: one row for each skill S1 to S9. `todo` is `none` or a `todo.<n>` row of `<book>/data/lessons.json`. The page lists every row |
| `chg.md` | S1 | one ```` ```change ```` block: `id`, `decisions`, `added`, `changed`, `removed` |
| `cases.md` | S2 | every table with columns `id`, `answer`, `door` (and `book says`, `reason`, `question`) |
| `hard-parts.md` | S2 | the table with `id`, `hard part`, `becomes`, `status`; rows kept as `out of slice: <where>` are the risks left |
| `questions.md` | S3 | always there. ```` ```question ```` blocks, **one-way doors only**: `id`, `ask`, `options`, `default_if_no_answer`, `door: one-way`, `status: open` or `answered`, `answer`, `blocks`. With no one-way door, the line `None: no one-way doors` |
| decisions | S3 | `<book>/decisions/*.md`: the ones `chg.md` names, any `dec.` id in the slice files, and any that answer a slice question |
| `<book>/data/proofs.json` and `runs.json` | write-proofs, and prove's `record_runs.py` for the runs | the slice's agreed rows (`id`, `proves`, `expected`, `last run`), read through `proofs_page`. `last run` is `not run`, or `<pass or fail> <date> <evidence>`; the evidence is a file path from the repo root, or a link. A run that names no evidence shows `-`, and P03 blocks it. A row that is still `draft`, or a rule of the slice with no agreed row, makes the page say "waiting on the proofs step". A rule the book marks `unknown` makes it say "waiting on <question>" |
| `tasks.md` | S5 | a table with an `id` column; counted |
| `nebula-brief.md` | S6 | `##` headings, one per UnifyApps Headless agent; counted |
| `release.md` | S7 | see the next section |
| `write-back-start.json` | S9 | `proofs`: the proof ids when write-back started. An agreed row of the slice that is not in this list and is not run was added by write-back after prove ran. The page lists it as "added after prove, run next slice"; it does not block |
| `summary.md` | S10 | one ```` ```summary ```` block: `plain_title`, `what_changed` |

## What S7 (release-to-test) must give in release.md

S7 is not built here. The page shows these facts, so `release.md` must hold them (check P12):

- **Front matter:** `released_to` (the test tenant), `released_at`, `undo_tested` (`yes` or `no`: was the undo tried on test), `status` (`draft` or `ready`). The "Ready to go live" line shows the status; anything but `ready` makes it say no.
- **`## 1. What was released`:** a table with a `what` column, one row per automation, object, page or agent, with its version before and after.
- **`## 2. Old data moved`:** a table with a `what` column: rows before, rows moved, rows left, and how the counts were checked. Or one line `None: <reason>`.
- **`## 3. How to undo`:** numbered steps. One step per released item, one per old data move, and one for data the new version wrote while it was live. Then the proof to run after the undo.
- **`## 4. Watch after release`:** a table with a `what` column: the number to watch, when it is an alarm, who looks. Or `None: <reason>`.
- **`## 5. Run log`:** every UnifyApps Headless call in time order (this exact heading, LINE.md).

## Step 1. Check the folder is complete

```
python3 <plugin>/skills/review-pack/scripts/check.py <work>/slices/<slice-id> --book <book>
```

Read P01 to P05, P07, P08, P12, P13 and P14 only. Run it from the app repo root: an evidence path in a row is from there (`--root <dir>` if you run it elsewhere). Each failure belongs to an earlier step. Send it back to that step (the table above). Do not write a missing file yourself.
The book and the work folder (`<work>`, two levels above the slice folder) are found from the folder path. Pass `--book <dir>` if the slice folder sits elsewhere, and `--decisions <dir>` if the decisions are not in `<book>/decisions/`.

## Step 2. Write the summary

Start one agent with `agents/summary-writer.md`:

```
Read <plugin>/skills/review-pack/agents/summary-writer.md and follow it exactly.
Slice folder: <work>/slices/<slice-id>. Book: <book>.
Write <slice folder>/summary.md from <plugin>/skills/review-pack/templates/summary.md.
Return: the two lines, and every fact you left out because no slice file holds it.
```

## Step 3. Build and check

```
python3 <plugin>/skills/review-pack/scripts/build_review.py <slice folder> --book <book>
python3 <plugin>/skills/review-pack/scripts/check.py <slice folder> --book <book>
```

Repeat until every `block` count is 0. Never edit `review.md`. Change the slice file or `summary.md`, then build again.

Always pass `--book`, and the same one to both. Without it the book is guessed as `<work>/slices/<slice-id>` minus `-work`.
When that folder does not exist, both scripts stop with exit 2 ("book not found"). If the slice sits in a folder that does not follow this pattern, the guess fails and the page is built from 0 decisions with no warning.

## Step 4. Fresh read

Start one agent with `agents/pack-reader.md`. It must be an agent that wrote no file in this slice folder.

```
Read <plugin>/skills/review-pack/agents/pack-reader.md and follow it exactly.
Slice folder: <work>/slices/<slice-id>. Read review.md first, alone.
Write <slice folder>/review-notes.md from <plugin>/skills/review-pack/templates/review-notes.md.
Return: the count of the 7 questions the page answers, and each finding with the step it goes to.
```

Send each finding to its step. After the fixes, build and check again, then one more fresh read. At most 2 rounds. After round 2, open findings go to the person with the page.

## Step 5. Give the person the page

Give the person `review.md`, and `review-notes.md` if a finding is still open.
The person answers each open one-way door, then says yes or no to section 10. Their answers become decision files (step S3's shape, `decided_by` is their name or role), and the page is built again.

## Checks

| Check | Blocks | What it asks |
|---|---|---|
| P01 | yes | every file the line writes is in the slice folder, and not empty; `questions.md` holds a question or a `None:` line |
| P02 | yes | every file's front matter says `slice: <this slice>` |
| P03 | yes | every agreed row of the slice has a `last run` in the book's shape: `not run`, or `pass` or `fail` with a date and evidence. A row that is `not run` is not a failure: it is R06 and the page says not ready. A row write-back added after prove is listed, not counted. A rule that waits on a question, and a row or rule that waits on the proofs step, are listed (R08), not failed. A slice with no agreed row and nothing waiting fails |
| P04 | yes | every `pass` or `fail` has evidence: a file from the repo root that exists, or a link. The items for a pass are prove's `done` lines |
| P05 | yes | every one-way case row names a question in `questions.md`; `questions.md` holds one-way doors only; every answered one is answered by a person's decision |
| P06 | yes | `review.md` starts with "1. Open one-way doors" and lists every open one and every open review finding; section 1 has the bugs part, and says so when a similar miss is still open |
| P07 | yes | every decision the slice names exists, with a door and a reason |
| P08 | yes | every changed or removed row and decision row is a book id, or added by `chg.md`. The proof rows are in the book already: write-proofs P23 checks their ids |
| P09 | yes | `review.md` has a "9. How to undo" section with steps, and `release.md` has undo steps |
| P10 | yes | `summary.md`: title at most 12 words; paragraph at most 6 sentences and 120 words; every number and id in it is in a slice file or the book |
| P11 | yes | `review.md` is exactly what `build_review.py` makes from today's files (no hand edit, not stale) |
| P12 | yes | `release.md` has its 4 front matter keys (status `draft` or `ready`) and its 5 sections |
| P13 | yes | the bug gate: every blocking item of `bugs.run(slice, book, work, "closed")` (check-today B1 to B8, M1 to M6). Each bug has a class; a code bug names the book row that is right; a book bug names why write-prd missed it, its change note and what stops a repeat; a code bug a person reported names the step that let it through and what stops a repeat; every similar miss is closed. A similar miss still open blocks, and the page says "not ready" |
| P14 | yes | every skill S1 to S9 left a row in `went-wrong.md`, and each todo id is a row of `<book>/data/lessons.json` (check-today's W5 rule, read from the book's data) |
| R01 | report | rows whose `last run` is a fail |
| R02 | report | hard parts left out of this slice |
| R03 | report | undo not tried on the test tenant |
| R04 | report | open one-way doors |
| R05 | report | rows write-back added after prove (run next slice) |
| R06 | report | rows that are `not run` |
| R07 | report | open review findings left for the person (`decisions-review.md`) |
| R08 | report | rules and rows that wait, with the question, or "the proofs step" |
| R09 | report | the skills changed during this slice: the slice files carry more than one `skill_version` |
| R10 | report | slice files with no `skill_version` stamp (older slices have none; never a block) |

**Waiting is not failing.** A slice with open one-way doors reaches "Ready to go live: **no** (not ready, waiting on: <question ids and open findings>; ...)" with `check.py` at exit 0. The rules and rows that wait are listed in section 5 as "waiting on <question>" or "waiting on the proofs step".

**Done means one thing.** A slice is done when every agreed row of it has `pass <date> <evidence>` and nothing waits. That is prove's `done` rule. `record_runs.py <book> <slice-dir>` writes `last run` from `proof-results.md` or `evidence.md`, and prints the same answer.

**A slice that is part way through the line** may still hold an old slice `proofs.md`. review-pack never reads it. Until `record_runs.py` has written a run to `<book>/data/runs.json`, every row is `not run` (R06) and the page says not ready. Nothing blocks.

**Skill versions.** Section 11 lists each slice file with its `skill_version` stamp (LINE.md). When the files carry more than one version, it says "The skills changed during this slice" in bold: steps made on older skills may need to run again (LINE.md lesson 8).

A failed proof does not block the page. The page exists so the person sees it. It does make the page say "Ready to go live: no". So do these:
- a `not run` row
- a rule or row that waits
- an open review finding
- a similar miss still open
- a skill with no went-wrong row
- a release `status` that is not `ready`

## Done

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| words on the page typed by an agent (P11) | only `summary.md` (P11 proves the rest) |
| similar misses still open (P13) | 0 |
| skills with no went-wrong row (P14) | 0 |

## Time

The scripts take under a minute each. The summary writer: about 10 minutes. The pack reader: about 20 minutes; it writes `review-notes.md` first with only its front matter and `status: started`, then fills it as it goes.
If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/review-pack/scripts/<script>.py ...` (macOS has no `timeout`).

## Stamp the skill version

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice>/review-notes.md`. `build_review.py` stamps `summary.md` itself before it builds the page: the page hashes `summary.md`, so a stamp after the build made P11 fail. Never stamp `review.md`: it is made by script, and a stamp would make it differ from a fresh build (P11).

## Who decides

- **Scripts decide:** what the page says, its order, "ready" or "not ready".
- **Agents decide alone:** the words of the title and the paragraph; which step a finding goes back to.
- **The person decides:** every open one-way door, and going live with a failed row or a row that is not run. Also leaving the hard parts to later slices, and go or no go.
- review-pack never changes a slice file, a decision or the book. It only reads and builds the page.

## Rules for every agent

- Every fact on the page comes from a slice file or a decision file. If it is not there, it is not on the page.
- Numbers, not adjectives. Never round.
- The worst thing still true is said, not hidden.
- Plain English. Short sentences. One idea per sentence.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill review-pack \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill review-pack`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
