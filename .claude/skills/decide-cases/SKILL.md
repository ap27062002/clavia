---
name: decide-cases
description: Use when a change note (chg.md) for one slice exists and you must list every grid row the change touches - ripple, people part way through, step kinds, history, links that depend on a field - give each an answer or a question, and find the hard parts of this exact change. Step S2 of the line, after check-today and before make-decisions.
user-invocable: false
---

# decide-cases

This skill is step S2 of the line (`skills/LINE.md`).
It takes one slice's change note and writes two files in the slice folder:
- `cases.md`: every grid row the change touches, each with an answer from the fixed list and a reason, or a question.
- `hard-parts.md`: the hard parts of THIS change, found by five finders who each read a different source, merged by a judge.

In three sentences:
1. `list_rows.py` reads the change note and the book, and lists every required row, with what the book says today.
2. A case decider answers each row; five finders, each reading one source, list hard parts; a judge merges them and turns each one into a row, a question, a proof or an out-of-slice note.
3. `check.py` fails until every required row has an answer with a reason or a question, every one-way row has a question, and every finder row is in the merged list.

Folder names in `<angle brackets>` come from `product-book.json` (see `SETTINGS.md`): `<book>/` is `folders.book`, `<work>/` is `folders.work`, `<reference-docs>/` is `folders.reference_docs`, `<backend>/` is `folders.backend`. `<plugin>` is the plugin folder, two folders above this skill's base directory. Run every command from the app repo root.

## What it reuses

- **write-prd's book reader.** `scripts/common.py` imports `parse.py`, `ids.py` and `md.py` from `../write-prd/book/scripts/`. It never reads a book page itself.
- **The book's grid rules.** The required rows are the ones write-prd's checks ask for (K15, K15b, K18, F1 to F4 in `write-prd/book/scripts/check.py`), worked out only for the actions this change touches.
- **The book's ids and shapes.** Row ids are book ids (`<action>~<link>`, `<action>~<state>`, `<action>~<kind>`, `<action>.k.<case>`). Question blocks are the book's question block. The answer list is the book's.
- **The book's change note** (`write-prd/book/templates/change-note.md`) is the input.

New things, and why the old ones did not fit:
- **The cases file.** The book's grid lives across many action pages. A change needs one place that holds only its own rows, with the answer after the change next to what the book says today.
- **The hard-parts file.** Nothing in the book holds "what can go wrong with this change". It is per change, not per thing.
- **One id shape that is not a book id:** a history row is `<action>~<history id>`. The book keeps history rules on the thing, not per action. This id lives only in `cases.md`.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/list_rows.py` | step 1: writes `cases.md` with every required row, and the empty `hard-parts.md` and `finders/` |
| `scripts/find_limits.py` | step 1: writes `limits.md`, every read limit in the code the change touches (files cited on the touched pages, and every file in `today.md` section 3), for the scale finder. Each row says which touched action runs it (`yes`, `same file`, `not shown`); `yes` rows come first |
| `scripts/check.py` | checks `cases.md`, `hard-parts.md` and `finders/` |
| `scripts/test_check.py` | runs the scripts on a tiny fixture and plants 34 faults; fails if any is missed |
| `scripts/common.py` | shared: reads the change note and the cases file, works out the required rows |
| `prompts.md` | the prompt list the finders start from. A prompt, never the answer |
| `templates/` | `cases.md`, `hard-parts.md`, `finder.md` |
| `agents/case-decider.md` | answers each row |
| `agents/hard-part-finder.md` | one card for all five finders; the brief names the source |
| `agents/hard-part-judge.md` | merges the finders' rows |
| `agents/case-reviewer.md` | a fresh agent that re-checks one-way rows and every 5th row |
| `scripts/fixtures/slice.label-untag-all/` | a small worked example on the Taskboard sample book |

## Inputs

| Input | Where | Needed |
|---|---|---|
| the book | `<book>/` (the target book) | yes |
| change note | `<work>/slices/<slice-id>/chg.md`, from check-today (S1) | yes |
| today file | `<work>/slices/<slice-id>/today.md`, from check-today (S1) | yes for the decider |
| findings folder | `<work>/findings/` | for the findings finder |
| reference docs | `<reference-docs>/`, if the app has any | for the reference finder |

### What chg.md must hold
- One ```change block in the book's shape: `id`, `why`, `added`, `changed`, `removed`, each a list of book ids.
- For an action the change adds (not yet in the book): a ```page block with `id`, `thing`, `verb`, `touches`, `writes_fields`, `writes_history`, `edits_kinds`. Without it, `list_rows.py` cannot list that action's rows. It writes the verb as `todo`; fill it in section 2 of `cases.md` and run `list_rows.py` again.

### Which actions a change touches (worked out by script)
| An id in chg.md | Touches |
|---|---|
| an action, or one of its rules, examples, cases, ripple or part-way rows | that action |
| a thing rule | every action page that points at it |
| a field | every action that writes it |
| a link | every action that names it, every delete, archive or merge of its target, every copy of its holder. A **changed** link row written in full in `chg.md` is compared with the book: if only its `if target deleted`, `if target archived`, `if target merged`, `if holder copied` or `source` cells change, only the actions of those columns are touched (changing "if target deleted" of `task.l.step-webhook` touches the webhook delete, not `task.save`) |
| a part-way state | every action on a thing whose reach row names it |
| a kind | every action that edits its list, and every action it calls |
| a history rule | every action it names |

An agent may add an action to the table in section 2 when the change reaches it in a way the book does not show. Then run `list_rows.py` again.

### The required rows (worked out by script, per touched action)
| Row kind | Id | One row for each |
|---|---|---|
| `ripple` | `<action>~<link>` | link in the action's `touches` |
| `end-of-life` | `<action>~<link>` | link pointing at the thing, when the verb is delete, archive or merge |
| `copy` | `<action>~<link>` | link the thing holds, when the verb is copy |
| `field-link` | `<action>~<link>` | link whose "depends on" is a field the action writes (fix 3) |
| `part-way` | `<action>~<state>` | state named in a reach row of the action's thing |
| `step-kind` | `<action>~<kind>` | kind with an outside effect in a list the action edits (fix 4) |
| `fires-again` | `<action>.k.fires-again` | action that writes a history kind a trigger listens to (fix 1) |
| `history` | `<action>~<history id>` | history rule that names the action; "book says" lists copied and personal fields (fix 2, P9) |
| `json-id` | `<action>.k.json-<holder>-<field>` | id of the action's thing kept inside JSON (a filter's rule tree, a header id in a transition rule), from the inventory's `json_id_paths`. The book has no link row for these, so the grid missed them (the second run: K-18, K-40, P10) |
| `other` | `<action>.k.<case>` | added by the judge from a hard part (a race, a timer) |

## Step 0. Is S1 done?

```
python3 <plugin>/skills/check-today/scripts/bugs.py check <slice-dir> --book <book>
```
It must exit 0. A bug slice waits until every bug has a class, and every book bug has its book fix, its why-missed line and a judged similar-misses list. A feature waits until its rows are in the book. `check.py` C13 blocks the same thing.

## Step 1. List the rows

```
python3 <plugin>/skills/decide-cases/scripts/list_rows.py <book> <slice-dir> [--inventory <work>/inventory.json]
python3 <plugin>/skills/decide-cases/scripts/find_limits.py <book> <slice-dir> [--alias be=<backend root>]
```
It prints the touched actions and the count of required rows by kind. A new row's source is `todo`, never `see <its own id>`: the decider writes a code quote, or `see <id>` (its own id only when the answer is what the book says). Read the touched actions. If one is missing, add it to section 2 with why, and run `list_rows.py` again. It keeps every answer already written.

## Step 2. Answer rows and find hard parts, at the same time

**Work follows risk** (2 December 2026). `list_rows.py` says whether the slice is **light** (`common.risk_of`): no door word, screen id or part-way row in `chg.md`, no confirmed gap row whose severity is not `normal`, and no door the book's shape shows in `cases.md`: no touched action that deletes, archives or merges, no step kind row, and no history row that copies a personal field. A light slice starts one decider and one code finder. The code finder writes `finders/code.md` and then `hard-parts.md` itself. No judge, no second pass, no review (C14 passes with no review file). A slice with risk does all of steps 2 to 5 below. A row the decider marks one-way, or a row that names a screen, makes a light slice need the review after all.

**The sibling question.** S1 writes `reach.json`: every caller of the changed automation and every file with the same code shape (`ticket/scripts/reach.py --pattern`). Once the fix shape is known, the code finder asks of each one: does it still agree with the change on the same stored value? Each gets a hard part. Kept when it must change too (it becomes a row, a proof, or `out of slice`), dropped with the reason when it still agrees. C15 counts this. In LB-1028 the sibling was listed at minute 50, the regression was named at minute 82, and the fix had been live on QA since minute 48. No build starts before this step passes.

Start, all in one message:
- **One case decider** per touched action with more than 40 rows, else one for all. Card: `agents/case-decider.md`.
- **Five finders**, one per source: `book`, `code`, `reference`, `findings`, `scale`. Card: `agents/hard-part-finder.md`. They must not see each other's files or the decider's answers.
  `list_rows.py` prints `finder agents to start`. A slice with fewer than 5 required rows gets 1 finder: it reads the five sources one after another and writes each source's file. Four more agents would only read a slice that small four more times. H01 still asks for the five files.

Brief:
```
Read <skill-folder>/agents/<card>.md and follow it exactly.
Book: <book>. Slice folder: <slice-dir>. Your source (finders only): <source>.
Aliases for quotes: <alias = path, from the book README, plus findings = <work>/findings (so a quote is `findings:<file>.md`) and each alias in `reference.aliases` = <reference docs>>.
Write only: <the file the card names>.
Return: counts, and every row you could not answer.
```

If the app has no reference docs, the reference finder writes 0 rows and says why. The row stays in section 1.
If the app has no code yet, the code and scale finders write 0 rows and say "no code yet". The book, reference and findings finders still run.

## Step 3. Judge

Start one judge with `agents/hard-part-judge.md`. It must not be a finder.
It writes `hard-parts.md`, adds `other` rows and questions to `cases.md`, and tells the decider which answers a hard part changes.
Check the judge's work with `python3 <plugin>/skills/decide-cases/scripts/check.py <book> <slice-dir> --judge ...`: its new `other` rows may still say `todo` in answer and door (R05 lists them). Without `--judge` the judge could never pass C05 and C09 on its own rows, and would guess a door.
Then run `list_rows.py` once more and start the decider's **second pass**, after the judge: it reads `hard-parts.md` and fills the new `todo` rows (answer and door), and changes any answer a hard part changes. In the second run the decider ran beside the finders and never saw the hard parts, so 3 of its answers were wrong.

## Step 4. Check

```
python3 <plugin>/skills/decide-cases/scripts/check.py <book> <slice-dir> --findings <work>/findings/ --alias <reference alias>=<reference docs>
```

Repeat until every `block` count is 0. Only C14 waits for step 5: it blocks until the fresh review is written and holds.

| Check | Blocks | What it asks |
|---|---|---|
| C00, C01 | yes | the three files exist; `cases.md` has its front matter, headings and table headers |
| C02 | yes | every action the change touches is in the table, with a verb |
| C03 | yes | every required row has a row |
| C04 | yes | row ids used once, row kinds from the list, each in its section |
| C05 | yes | every answer is from the list; no `todo` |
| C06 | yes | `unknown` names a question; any other answer has a reason or a question |
| C07 | yes | every question named exists (a row may name more than one, split by `; `); every question block has ask, 2+ options (read by write-prd's `md.split_options`, the one reader: split by ` | ` when the list uses it, else `;`), default, door, who, blocks |
| C08 | yes | "book says" matches the book |
| C09 | yes | a row that changes what people part way through get, a new cascade, a personal field copied into history, or a changed row whose reason names a door word (stored data rewritten, a data move, personal or private data, a right or role, lost history, a send that leaves the app (email, SMS, an app that sends again, a webhook call, a write to an outside system): `DOOR_WORDS` in `../make-decisions/scripts/common.py`) is one-way; every one-way row names a question; rows that share a question share a door. A step-kind row no one can be part way through yet (a kind no run has reached) is not a change for people inside it, when section 1 of `cases.md` has the line `<row id> is two-way: no one is part way through, <why, 4+ words>`. The line names a step-kind row, and that row's reason must not say someone is at the step now ("runs already waiting at this step"): then the line is a fault. Under `--judge`, the judge's new `todo` rows may say door `todo` |
| C10 | yes | every row has a code quote, or `see <id>` with an id the book or `cases.md` has (its own id only when the answer is what the book says); every rule, condition, link, field, question, decision or grid row id named in a reason exists |
| C11 | yes | every other end is a book id or an id chg.md adds |
| C12 | yes | every open point `today.md` marks one-way door `yes` is named (`o.<nn>`) in the reason or question of a one-way row, or `cases.md` has a line `o.<nn> is two-way: <why>` |
| C07 (added) | yes | an open one-way question marks a recommended option (`recommended:`, or an option ending `(recommended)`), the same as write-prd K49. Its default is the safe option: `wait`, or keep today |
| C13 | yes | S1 is done (check-today `bugs.py check --stage start`): the slice says bug or feature; every bug has a class; a book bug has its book fix, its why-missed line, its stop-repeat and a judged similar-misses list; a feature adds no row the book lacks. No case work starts before this |
| H01 | yes | 5 finder files listed (one finder writes all five on a slice with fewer than 5 required rows); each file is `done`; row counts match; every file has front matter `slice: <slice-id>` |
| C15 | yes | every caller and sibling in `reach.json` (S1) is named by a hard part, by its path, its file name (any version) or its id in backticks: kept if it must change, dropped with the reason it still agrees on the same stored value |
| C14 | yes | only for a slice with risk (`common.risk_of`). `review-cases.md` (step 5) is `done`; its front matter `checked:` names every one-way row, every row the `no one is part way through` line names, and every 5th other row (number 1 when there are fewer than 5). Round 1 fixes that sample: a later round must name round 1's `checked:` rows that `cases.md` still has, so a door the decider changes never moves it; earlier rounds are kept as `review-cases-round-<n>.md`; no blocking finding is `open`. After round 2, an open finding may say `question: <q id>`, a question in `cases.md` for make-decisions. Waits under `--judge` |
| H02 | yes | every finder row is in exactly one hard part: the kept part's `found by` lists every finder row of its fault (an older merged row counts with its kept part) |
| H03 | yes | every kept hard part has evidence: a quote found again, or a book id; findings quotes are found in the findings file; every finder quote uses a known alias (one of `reference.aliases` for the reference docs, as the book does) |
| H04 | yes | no kept hard part is only a word from the prompt list |
| H05 | yes | every hard part becomes a row, a question, a proof, or `out of slice: <slice id>`, or more than one of these split by `; `, each checked; merged and dropped say why |
| H06 | yes | every prompt names hard parts, or says why it does not apply |
| R01 to R04 | report | rows of actions not in the table; row quotes not found again; one-way rows; kept hard parts |
| R05 | report | with `--judge`: the judge's new rows still `todo`, for the decider's second pass |

## Time

`list_rows.py`, `find_limits.py` and `check.py` take under a minute. A decider: about 1 minute per row. A finder: about 20 minutes. The judge: about 20 minutes. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/decide-cases/scripts/<script>.py ...` (macOS has no `timeout`).

## Step 5. Fresh review

Start one reviewer with `agents/case-reviewer.md`. It answered no row and judged nothing.
It checks every one-way row and every 5th other row, and writes `review-cases.md`.
It writes `review-cases.md` first, with only its front matter and `status: started`. Round 2 renames round 1's file to `review-cases-round-1.md`.
Send blocking findings to the decider, then run step 4 again. Only for a slice with risk. At most 2 rounds. After round 2, open findings go to make-decisions (S3) as questions: write the question in `cases.md` section 8, and set the finding's status to `question: <q id>`. C14 counts all of this by script.

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/cases.md <slice-dir>/hard-parts.md <slice-dir>/review-cases.md`.

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| required rows with a row (C03) | 100% |
| rows still `todo` (C05) | 0 |
| one-way rows with a question (C09) | 100% |
| finder files `done` (H01) | 5 of 5 |
| finder rows in the merged list (H02) | 100% |
| one-way rows the reviewer checked (C14, a slice with risk) | 100% |
| callers and siblings answered (C15) | 100% |
| sampled other rows the reviewer checked, fixed in round 1 (C14) | 100%, at least 1 |
| blocking review findings open (C14) | 0 |

Also give the next step (make-decisions) and the person:
- the one-way rows first (check.py R03), with their questions;
- the kept hard parts, and what each became;
- every `out of slice: <slice id>` hard part: a risk left for later, for scan-gaps or that slice.

## Shapes other line skills read

These follow `skills/LINE.md`, "Shapes every slice file must have". review-pack (S10) reads them. Do not rename the headers.
- Every file this skill writes has front matter `slice: <slice-id>`: `cases.md`, `hard-parts.md`, `finders/*.md`, `limits.md`, `review-cases.md`.
- `cases.md`: the row header `id | row kind | other end | book says | answer | reason | question | door | source`, and the questions as book `question` blocks in section 8. make-decisions (S3) takes the one-way rows and their questions.
- `hard-parts.md`: the header `id | hard part | why it is hard for this change | found by | evidence | becomes | status`. A risk left for later is a kept hard part with `becomes: out of slice: <slice id>`. A test to write is `becomes: proof: <what>`; the proofs step's writer turns it into a row of `<book>/data/proofs.json`.

## Who decides

- **Agents decide alone:** answers of two-way rows that match the target book; keep, merge or drop of hard parts; adding an action or an `other` row.
- **The person decides (through make-decisions):** every one-way row: changes for people part way through, deleting data, personal data in history, stored data shape, sends to real people, money, law, permissions.
- decide-cases never edits the book and never changes code.

## Rules for every agent

- Every answer is "after the change", not "today". "book says" is today.
- Every row has a source. No source, no answer.
- A fixed list of hard parts is never the answer. The prompt list starts the thinking; only hard parts with evidence from this change are kept.
- Scripts count. An agent's word that a row is done is never enough.
- Plain English. Short sentences. One idea per sentence.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill decide-cases \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill decide-cases`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
