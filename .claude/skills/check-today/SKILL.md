---
name: check-today
description: "Use when a bug fix or feature on an app with a product book starts, from a request (\"let people edit an archived project\") or from the gap rows of one slice made by scan-gaps, and you need to know what the code does now before anyone decides what to change. Writes today.md (what the code does, every claim with a code quote) and chg.md (a change note draft of the book rows to add, change or remove), step S1 of the line. It is the one way in for bugs and features: it refuses a feature whose rows are not in the book yet, makes every bug say if the book or the code was wrong, and for a book bug or a bug a person reported asks why we missed it and starts a hunt for similar bugs in the book and the code."
user-invocable: false
---

# check-today

Step S1 of the line (`skills/LINE.md`). It runs once per slice, before any decision.
It answers one question: **what does the code do today, for every row this change touches?**

Before it reads any code, it applies the owner's rules (LINE.md, "One way in for bugs and features"):
- the slice says if it is a **bug** or a **feature**;
- a feature's rows are in the book already (write-prd's way for a feature ran first);
- every bug has a class, and a **book bug** fixes the book first, says why the book missed it, and starts a hunt for similar bugs;
- a **code bug a person reported** says which step let it through, and starts the same hunt;
- no skill-todo line from an earlier run is still open and not filed as an issue.

In three sentences:
1. `find_touched.py` lists every book row, code file and JSON id path the slice may touch, from a few seed ids.
2. A reader agent re-reads the code (never trusting the book) and writes `today.md` and `chg.md`; a fresh checker re-opens every claim that disagrees with the book and 1 in 5 of the rest.
3. `check.py` fails until every touched row is accounted for, every quote is found in the highest saved version, every hidden-link kind is searched, and every change row says why.

Folder names in `<angle brackets>` come from `product-book.json` (see `SETTINGS.md`): `<book>/` is `folders.book`, `<work>/` is `folders.work`, `<as-built>/` is `folders.as_built`. `<plugin>` is the plugin folder, two folders above this skill's base directory. Run every command from the app repo root.

No code yet (no inventory, no code roots)? There is nothing to compare. Do not start the reader. Tell the person in one line: "no code yet, so every book row of this slice is a gap". scan-gaps then lists the rows, and the build starts from the book.

## What it reuses
- **write-prd's book reader.** `scripts/common.py` imports `parse.py`, `ids.py` and `md.py` from `../write-prd/book/scripts/`. If the book shape changes, this skill follows.
- **write-prd's ids and sources.** Book ids, `alias:path "quote"` sources and slice ids are the book's own.
- **write-prd's change note.** `chg.md` has exactly the shape of `write-prd/book/templates/change-note.md`, so write-back (S9) can move it into `<book>/changes/open/` unchanged. As LINE.md asks, it has front matter `slice:` and one `change` block whose `decisions:` starts as `[]`; make-decisions (S3) fills it.
- **decide-cases' page block.** An action the change adds gets a ```page block in `chg.md`, the shape decide-cases' `list_rows.py` reads.
- **scan-gaps' gap rows.** Input rows are read from `<book>/data/gaps.json` by `slice` and `status: confirmed`.
- **The inventory** from write-prd's code reader: its `sources` are the code roots, its `actions`, `automations` and `json_id_paths` are leads.

New here: the **claim** (one thing the code does, with a quote and a book id) and the **hidden-link row**. A gap row judges code against the target book. A claim states what the code does, and compares it with the book.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/find_touched.py` | lists touched book rows, code files and JSON id paths; writes `touched.json` |
| `scripts/check.py` | checks `today.md`, `chg.md` and (with `--final`) `today-check.md`; `--sample` prints the claims to re-open |
| `scripts/common.py` | shared: book reader import, file shapes, quote and version tests |
| `scripts/bugs.py` | the bug and feature gate (B, F and M checks), `merge` for similar misses, and the `closed` stage write-back and review-pack run |
| `scripts/skills_todo.py` | `add` and `none` (the last step of every line skill), `check` (W1 to W4), `ran` (W5, used by review-pack) |
| `scripts/test_check.py` | runs the scripts on a tiny fixture and plants 24 faults that must be caught, and 4 changes that must pass |
| `scripts/test_bugs.py` | plants 36 faults in the bug, similar-miss and lesson checks |
| `scripts/line_check.py` | checks LINE.md itself: one maker per slice file (L1, L2), no step reads a later step's file (L3) |
| `scripts/test_line.py` | runs `line_check.py` on the real LINE.md and plants 3 faults |
| `scripts/fixtures/` | a 2-thing sample book (projects and tasks), its code, an inventory, a good slice folder |
| `templates/` | `today.md`, `chg.md`, `today-check.md` |
| `agents/today-reader.md` | card for the agent that writes `today.md` and `chg.md` |
| `agents/today-checker.md` | card for the fresh agent that re-opens the sample |
| `agents/similar-finder.md` | card for each of the 3+ fresh agents that list places with the same kind of miss, in the book or the code |
| `agents/similar-judge.md` | card for the fresh agent that confirms or rejects each place |

## Inputs

| Input | Where | Needed |
|---|---|---|
| the ask | a request in words, or gap rows in `<book>/data/gaps.json`, or both | yes |
| book | `<book>/` (the target book; for an app with no target book yet, the as-built book) | yes |
| as-built book | `<as-built>/` | no; without it, claims are compared with `<book>` |
| inventory | `<work>/inventory.json`, from a code reader run today | yes |
| slice id | `slice.<thing>-<slug>`, from the book's `slices.md` or the gap rows | yes |
| feature: the book change | the change note write-prd's way for a feature wrote, in `<book>/changes/` | yes, for a feature |
| lessons | `<book>/data/lessons.json` (each skill's `skills_todo.py add` writes a row) | no; when present, it must be readable |

**Which book `agree` compares with.** With `--as-built`, a claim's `agree` compares the code with the **as-built** book: it says whether the book of today is right about the code. What the target book wants is not a disagreement; it goes in `chg.md` as a change. Without `--as-built`, `agree` compares with `<book>`.

Run the code reader again first if the inventory is not from today. `made_at` is in UTC, so do not read its date yourself: check.py's R6 gives the day it was made in the local time zone, and says whether that is the run day. The code changes during a run (write-prd lesson 3).

## Outputs

All in `<work>/slices/<slice-id>/`:

| File | Who writes it | What it holds |
|---|---|---|
| `touched.json` | `find_touched.py` | every book row, code file and JSON path the seeds reach |
| `today.md` | the reader | the ask, rows touched with a role, code read, claims, hidden links, disagreements, "already true?", open points |
| `chg.md` | the reader | change note draft: rows added, changed, removed, each with `why:`. When the target book already has the rows (a gap-driven slice), each row the slice builds is `changed`, its text copied unchanged, `what` says `target text kept; the code must follow it; why: <gap id>` |
| `today-check.md` | the checker | one row per sampled claim: opened, found, holds |
| `bugs.md` | the reader (bug slice) | one row per bug of the ask: class, why missed (and, for a reported code bug, the step that let it through), book change, stop repeat |
| `similar/<bug id>/` | finders, `bugs.py merge`, the judge | `finder-<x>.md` per finder, `similar-misses.md` (merged, judged) |
| `went-wrong.md` | every line skill's last step | one row per skill: what went wrong (a todo id) or `none` |

Every file has front matter `slice: <slice-id>` (LINE.md, "Shapes every slice file must have"); `touched.json` has a `slice` key.

## Step 0. Start checks, then bug or feature

A stop found in the middle of a run costs everything done before it. So these run first, before any agent:

```
python3 <plugin>/skills/check-today/scripts/start_checks.py <slice-dir> --book <book> \
    --automation <id>=<deployed version>,<newest saved version> ...
```

Read the two versions of each automation the fix edits from the tenant first (a read, never a save). It stops the slice when a saved version is newer than the deployed one (someone's work not deployed: a person decides), when the repo's export is behind the tenant, when another open PR changes the same automation, when the test sign-in cookie is missing, or when an open one-way question names a rule the slice changes. It also says whether the slice is light. A `not checked` line could not run (gh not signed in, versions not read from the tenant): it is never an ok, so run it again or check that thing by hand. Reproducing the bug on the tenant is fine at this step; saving or deploying is not, until S2 is done.

Lessons in `<book>/data/lessons.json` (`skills_todo.py check`, W1 to W4) no longer hold a slice: improve-loop files and fixes them every night (2 December 2026). Only W0, a lessons file that cannot be read, blocks.

Then say what the slice is, in `today.md` front matter `slice_kind`:
- **feature**: refuse to start unless write-prd's way for a feature has put its rows in the book (pages, rules, links, ripple, questions answered or decided). Write that change note's id as `book_change`. `chg.md` must add no row (F2): a row the feature needs and the book lacks goes back to write-prd.
- **bug** (gap rows are bugs): go on. The reader classes each bug in Step 2.

## Step 1. Seeds and the touched list

The reader picks the seeds (see its card). Then:

```
python3 <plugin>/skills/check-today/scripts/find_touched.py <book> --inventory <work>/inventory.json \
    --out <work>/slices/<slice-id> --slice <slice-id> \
    [--seed <id>,<id>] [--gaps]
```

A thing or action seed opens the whole thing: its links, states, part-way states, history and keep rows, every link pointing at it and the actions that change those links. A field, state or link seed adds only itself. A rule seed (or another row of an action page) adds itself, names its action and thing, and lists every book id its rule block names (uses, states, examples, questions, proofs) and every row that names it. Its code is the files its sources cite, its action's code, and the files that name its thing's table, as for an action seed. A change to one rule's text once had to list the whole action's links, states and history (#268). A slice already past this step keeps its `touched.json` and its table, and nothing runs again. If `find_touched.py` runs again for it, a table row it no longer lists either leaves the table or says `added by reader: <why>` (T6).
For code, it lists the automation and screen file of each seed action, and greps the code roots for the tables of the seed things and the ids of the seed automations. It follows the inventory one hop: every automation a seed automation `calls`, and every automation that `writes` a store the seed or called automations `reads` (a rebuild or reindex that keeps that store right). Older versions never count. Folders of notes and tests are skipped (`--skip-dirs`).

`find_touched.py` lists every row of each seed action, its screen text rows (`.t.`) too. For code it lists each seed action's own source file, so a record the frontend writes (no automation) still names the file that writes it. It searches the holder table of each link that points at a seed thing. It skips an automation that more than `--max-callers` (default 10) others call, such as a rights check, and prints how many it skipped: in the second run such gates added about 200 files nobody needed. With `--as-built`, check.py R4 lists claims whose book id only the target book has: `agree` compares with the as-built book.

## Step 2. Read and write

Start one reader with `agents/today-reader.md`. Brief:

```
Read <skill-folder>/agents/today-reader.md and follow it exactly.
Book: <book>. As-built book: <as-built or "same">. Inventory: <work>/inventory.json.
Slice: <slice-id>. Folder: <work>/slices/<slice-id>.
The ask: <request text> and/or gap rows of this slice in <book>/data/gaps.json.
Your name: <reader name>. Return: the claim counts by agree value, every disagreement, the "already true?" answer, every one-way-door open point.
```

The reader runs `check.py` (no `--final`) until every blocking count is 0.

A claim that the platform cannot do something is proven by one real call and its answer, never by a type or a doc alone (T14).

```
python3 <plugin>/skills/check-today/scripts/check.py <slice-dir> --book <book> --inventory <work>/inventory.json [--as-built <dir>]
```

Once the reader has written `chg.md`, list what the change reaches, for S2's sibling question:

```
python3 <plugin>/skills/ticket/scripts/reach.py <book> --slice <slice-dir> --inventory <work>/inventory.json \
    --automation <id of each automation the fix edits> [--pattern "<the wrong code shape, a few words>"]
```

It writes `<slice-dir>/reach.json`: every caller of the edited automation, and with `--pattern` every file with the same code shape. S2 answers each one (its check C15): does it still agree with the change on the same stored value? Give `--pattern` the wrong value as the code holds it (a status word, a field write), not a word that is also part of field names: a pattern that matched field names once gave 11 callers to drop by hand. Then run the start checks again: with `chg.md` written, they check the questions and the risk.

## Step 2b. Book bugs and reported bugs: say why we missed it, then hunt similar bugs

The reader classes every bug in `bugs.md` (card, method step 0):
- `code`: the book is right, the code is wrong. `book is right: <book id>`. Normal line.
  - **A person reported it** (source `request`): every step let it through. Add `; missed by <skill> [card or check]: <why>`, the line step that should have caught it (for example `write-proofs`, `agent-test`, `prove`). Add a skill-todo line or a book proof as `stop repeat` (B8). Then do steps 4 to 8 below.
  - The line caught it itself (a failed proof, a step that saw a wrong build): no hunt. write-back (S9) turns it into a check, a proof or a rule.
- `book`: the book is wrong or says nothing. Do these in order, before S2:
  1. Fix the book through write-prd (a change note in `<book>/changes/`). Name it in `book change`.
  2. Say which write-prd card, way step or check should have caught it: `write-prd <name>: <why>`.
  3. Stop a repeat: add a skill-todo line (`skills_todo.py add`, or a line in write-prd's notes file for write-prd), or a book proof. Name it in `stop repeat`.
  4. Name the **kind of miss** in one plain line. Example: "a link kept as an id inside JSON, with no link row".
  5. Start **at least 3 fresh finders** with `agents/similar-finder.md`, at the same time, each from its own angle: by thing, by link kind, by step kind, by code (or by screen, by history row). One angle is always `by code`: that finder walks the code roots, not the book (M6). Each writes `similar/<bug id>/finder-<x>.md`.
  6. Merge: `python3 <plugin>/skills/check-today/scripts/bugs.py merge <slice-dir> --bug <bug id>`. It writes `similar-misses.md` with every place once, and keeps judged cells if you merge again.
  7. Start **one fresh judge** with `agents/similar-judge.md`. It confirms or rejects every place, with evidence.
  8. Each confirmed place becomes a gap row in `<book>/data/gaps.json` and a proof or skill-todo line. Where the book is wrong or silent there, it also becomes a book change (or a question); a book bug's places always do. Fill `becomes` and `status`. This may run beside S2 to S8; the slice is not done until every row is `fixed`, `question` or `rejected` (M4, checked by write-back and review-pack).

`python3 <plugin>/skills/check-today/scripts/bugs.py check <slice-dir> --book <book>` must exit 0 before decide-cases runs. decide-cases checks it again (its C13).

## Step 3. Fresh check of a sample

```
python3 <plugin>/skills/check-today/scripts/check.py <slice-dir> --sample
```

It prints every claim whose `agree` is not `yes`, plus 1 in 5 of the rest (at least 1), picked by a hash of the slice and claim ids. Nobody chooses.
Only when the slice needs it (`check.py`'s `checker_reasons`, 2 December 2026): a claim that disagrees with the book, or a slice with risk. A light slice whose claims all agree skips this step, and `--final` passes with no `today-check.md`. In 110 legal-brain slices the checker reopened 475 agreeing claims and found 0 wrong.
Start one checker with `agents/today-checker.md`. It must be a new agent that wrote nothing in this slice.
Each `found: no` or `holds: no` goes back to the reader. The reader fixes `today.md`; the same checker re-checks those rows. At most 3 rounds. After that the row goes to the person in the review pack, with both views.
Then run `check.py ... --final`. It must exit 0.

## Step 4. If it is already true

If section 7 says `Answer: yes`, stop the slice. Tell the person in one line, with the claims. `chg.md` then holds only the book fixes (disagreements). Do not start decide-cases.

## The checks

| Check | Blocks | What it asks |
|---|---|---|
| T1 | yes | `today.md` front matter, 8 headings in order, whole table rows |
| T2 | yes | the request is quoted; every gap row is a confirmed row of this slice |
| T3 | yes | every claim has a `t.<nn>` id, a book id that exists (or `none` with `not-in-book`), and `agree` yes, no or not-in-book |
| T4 | yes | every claim and hidden link has a code source; the quote (3 or more words, or 2 when it is a code token with `:` `[` `(` `'` `.` `=` or `_`, like `"callWebhook: ['webhookId']"`) is in that file; the alias is a code root, never the book; the quoted line is code, not a `description`, `help`, `tooltip`, `summary`, `placeholder` or `hint` value (t.12 in the second run quoted help text). A quote may hold a `"` written as `\"`, for example `"{\"limit\": 50}"` |
| T5 | yes | every cited versioned file (`<name>_<n>.<ext>`) is the highest version on disk |
| T6 | yes | every row of `touched.json` is in the touched table with a role; rows with role `changes` cite a claim |
| T7 | yes | every code file of `touched.json` is in the code table, read at the highest version; every cited file is marked read |
| T8 | yes | all 6 hidden-link kinds searched; found counts match the rows; every JSON path named |
| T9 | yes | every claim that does not agree has a disagreement row, and the other way round |
| T10 | yes | "Already true?" answers yes, no or part and names claims |
| T11 | yes | open points have ids and say yes or no to one-way door |
| T12 | yes | every `t.`, `h.`, `d.`, `o.` id used is defined |
| T13 | yes | an open point marked one-way door `yes` never sits on a row an answered question or an agreed decision already names, with no exception (the code disagreeing is a section 6 disagreement; an ask to change the answer goes to write-prd). A point that is not a door is not held to it. A row an open question still names in `blocks:` is not settled. A decision of this slice (its `slice:`, or `chg.md` `decisions:`) and the questions it answers are left out: S3 made them after S1 |
| T14 | yes | a claim that the platform or an outside API cannot do something cites one saved real call, `call:calls/<name>.md "<words from the answer>"` (a file in the slice folder with a `request:` line and an `answer:` line). A type, a schema or a doc alone is not proof: such a claim starts `unproven:` and an open point names it. A team once built weeks of workaround on a type that had no field for X; the call took X all along |
| C1 | yes | `chg.md` has the change-note shape, front matter `slice:`, one `change` block with `decisions:` (decision ids only), and the block matches its rows |
| C2 | yes | changed and removed ids exist in the book; added ids are new, well shaped, on a thing that exists |
| C3 | yes | every row's `what` ends with `why:` and names a claim, hidden link, disagreement, gap id or `request` |
| C4 | yes | every row names the page that defines the id (added: a part that exists) |
| C5 | yes | every touched row with role `changes` is a row in `chg.md` |
| C10 | yes | a feature slice: every row its `book_change` note adds, changes or removes, and that the slice touches, is a row in `chg.md`. The note says what the slice builds, so the reader does not choose it. The one way out: another slice builds the row, and its touched row's `why` says `built by <slice id>`. As a report, the count rested on the reader's word |
| C6 | yes | every disagreement of kind wrong-fact, source-stale, missing-in-book, version-stale or unknown-settled (the book says unknown, and the code settles it) is named by a `chg.md` row |
| C7 | yes | every added action has a `page` block (id, thing, verb, touches, writes_fields, writes_history, edits_kinds), which decide-cases needs to list its rows |
| C8 | yes | every added or changed rule is written `#### <id> · <title>` with its sentence on the next line; every added or changed table row is written in full under the book's own table header; every `### <page>, <section>` line names a real section of that page (for example `6. Links it stores`, not `5. Links`), and each row sits under the line of its own page (LINE.md; hand-to-nebula reads them) |
| C9 | yes | a row that says its rule holds on every screen (not one action on one thing) is a `conv.<area>.r.<slug>` rule on a conventions page, `conventions/<area>.md`; the book had no such home before, so such a rule was recorded as a decision and no row carried it |
| K1 to K3 | yes, with `--final` | the checker is not the reader; every sampled claim re-opened; no claim of today's sample left with found or holds `no` |
| W0 to W4 | W0 only | `<book>/data/lessons.json` is read; no lesson from a run is open (filed ones are not); a fixed lesson's `fault` is in that skill's test; a `not fixing` lesson has a why of 3 or more words; every lesson names its skill, step, what, smallest fix and slice |
| B1 | yes | `today.md` says `slice_kind: bug` or `feature` |
| B2, B3 | yes | a bug slice has `bugs.md` in the 8-column shape; every bug has class `code` or `book` |
| B4 | yes | a code bug says `book is right: <book id>`, and the id is in the book |
| B5 | yes | a book bug says `write-prd <card, Way n step m, or check id>: <why>` |
| B6 | yes | a book bug names its change note, and it exists in `<book>/changes/` |
| B7 | yes | a book bug names a `todo.<n>` in `<book>/data/lessons.json`, or a `proof.<id>` in the book, that stops a repeat |
| F1, F2 | yes | a feature names its book change, and `chg.md` adds no row |
| M1 | yes | every book bug has 3+ finders, 3+ angles, one kind-of-miss line |
| M2 | yes | `similar-misses.md` holds every finder place once, and nothing else |
| M3 | yes | a fresh judge confirmed or rejected every place, with evidence |
| M5 | yes | every place is a book id |
| M4 | yes, at `--stage closed` (write-back, review-pack) | every similar miss is fixed, a question, or rejected |
| R1 to R3 | report | quotes longer than 12 words; changed rows the as-built book lacks; counts |
| R4 | report | with `--as-built`, claims whose book id only the target book has |
| R5 | report, with `--final` | old check rows with found or holds `no`, of claims that left the sample after the reader fixed them; the checker re-opens them next round |

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `check.py --final` exit code | 0 |
| rows of `touched.json` not in the touched table (T6) | 0 |
| code files of `touched.json` not in the code table (T7) | 0 |
| cited files that are not the highest version (T5) | 0 |
| hidden-link kinds not searched (T8) | 0 |
| claims re-opened by the checker (K2) | every disagreeing claim, and at least 1 in 5 of the rest |
| re-opened claims left with found or holds `no` (K3) | 0 |
| lessons file read (W0) | yes |
| bugs with no class (B3) | 0 |
| book bugs with no book change, why-missed line or stop-repeat (B5, B6, B7) | 0 |
| book bugs with fewer than 3 finders (M1) | 0 |
| similar-miss places not judged (M3) | 0 |
| rows a feature slice adds in `chg.md` (F2) | 0 |
| touched rows of a feature's book change that `chg.md` leaves out, with no `built by <slice id>` (C10) | 0 |

Also give the person, in this order:
- each bug's class, and for a book bug its why-missed line and similar misses found;
- the "already true?" answer, with its claims;
- every one-way-door open point;
- every disagreement between the book and the code;
- the count of `chg.md` rows by added, changed, removed.

## Who decides
- **Agents decide alone:** the seeds; every fact read from code; each row's role; each claim's `agree`; which hidden links matter; "already true?" when the code settles it.
- **The person decides:** nothing in this step, except through write-prd: a book bug's book fix that is a one-way door is asked there, before S2. Open points that are one-way doors (stored data shape, sends to real people, changes for people part way through, deleting data, money, law, privacy, permissions) go to decide-cases (S2) and make-decisions (S3), which ask.
- This skill never edits the book and never edits code. `chg.md` is a draft; write-back (S9) applies it.

## Rules for every agent
- Every claim cites the code, not the book: `alias:path "3 to 8 words"` (2 words only for a code token).
- Read the highest saved version of every automation. Read the code, not its description.
- One behaviour per claim. One fact, one home: a second mention says `see t.<nn>`.
- Plain English. Short sentences. One idea per sentence.

## Time and the skill version

The scripts take under 2 minutes each. The reader: about 2 minutes per claim. The checker: about 15 minutes; it writes `today-check.md` first, with only its front matter and `status: started`. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 600 python3 <plugin>/skills/check-today/scripts/<script>.py ...` (macOS has no `timeout`).
Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/today.md <slice-dir>/chg.md <slice-dir>/today-check.md` (and `bugs.md` in a bug slice). Every line skill uses this script; it lives here because check-today is the first step.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill check-today \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill check-today`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
