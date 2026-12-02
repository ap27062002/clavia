---
name: prove
description: Use when a slice of the line has been built and released to the test tenant, and its proofs must be run. Runs every agreed row of the book's proofs page that proves what the slice touches. Writes proof-results.md with pass or fail and evidence for each row, then each row's last run into the book. Step S8 of the line.
user-invocable: false
---

# prove

This skill runs the agreed proofs of one slice against the test tenant.
The proofs are rows of `<book>/proofs.md`, the one test store. They were written from the book, before any code.
It writes `proof-results.md`: for each proof, pass, fail or not-run, with the evidence.
It is step S8 of the line (`skills/LINE.md`). S7 (`release-to-test`) comes before it. S9 (`write-back`) reads what it writes.
A slice is done when every one of its rows has `last run` = pass with evidence that exists (`record_runs.py` writes it and checks it).

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>`, `<work>`, `<as-built>`, `<backend>` and `<frontend>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What is in this folder

| Path | What it is |
|---|---|
| `agents/prover.md` | card for the fresh agent that runs the proofs and writes the evidence |
| `agents/result-checker.md` | card for a second fresh agent that re-reads every fail and a sample of passes |
| `templates/proof-results.md` | the file this skill writes |
| `templates/evidence.md` | one evidence file per proof per round, in `<slice-dir>/evidence/` |
| `scripts/start.py` | finds the slice's proofs in the book, and writes the first `proof-results.md` |
| `scripts/check.py` | checks `proof-results.md`; exit 1 on a blocking fault |
| `scripts/pick_sample.py` | picks the passes the result checker must re-read |
| `scripts/record_runs.py` | writes `last run` and `test case` of each row in the book, and says if the slice is done |
| `scripts/all_rows.py` | every agreed row of the book, not one slice: `plan` the cases to make and run, write new case ids (`cases`), and `record` a run's results as each row's `last run`. lead-loop's nightly run (N4) and step 3 here use it |
| `scripts/common.py` | `slice_proofs` (the one reader of a slice's rows) and `done` (the one done rule) |
| `scripts/test_check.py` | plants faults in a copy of `scripts/fixtures/` and fails unless `check.py` and `start.py` catch each |
| `scripts/test_all_rows.py` | the same for `all_rows.py`, with fake Test Studio replies in the app-testing MCP's shapes |
| `scripts/test_runs.py` | the same for `slice_proofs`, `done` and `record_runs.py` |
| `scripts/fixtures/` | a made-up Taskboard book (its `proofs.md` holds the agreed rows) and one slice (`slice.label-delete-in-use`) that the tests use |

## Words

- **Proof**: one row of the book's `proofs.md`. It names what it proves, how to set it up, the action, and what must be seen. A slice's proofs are the rows with status `agreed` whose `proves` names an id the slice touches (`slice_proofs` in `scripts/common.py`). This skill never reads a row any other way.
- **Oracle**: where the result is seen. `stored` (rows read back from storage), `screen` (text a person sees), `api` (the reply of a call), `run` (an automation run's status and node output).
- **Proof columns**: `id | proves | setup | action | expected | oracle | status | last run | test case | source`. `setup`, `action` and `expected` are in double quotes. `expected` holds `screen:`, `stored:`, `api:` or `run:` parts, then `fail if:`. This skill never edits `expected`. It writes only `last run` and `test case`, through `record_runs.py`.
- **Old proof**: a row for a rule that the change does not add or change, but that one of its ripple or part-way rows reaches. It runs with the rest and must still pass (pain point P14: a change breaks old things). Its result row has kind `ripple`.
- **A rule that needs no row now**: a rule the slice touches whose row the proofs step does not write for this slice now (`slice_proofs`' `not_needed`). That is a rule of another feature that a `cases.md` row only cites in its source or reason ("see <rule>"), or a rule at a level its feature has not opened (an `edge` rule at depth `small`; `needs_row`, which write-proofs also uses, decides it). Its agreed row runs as an old proof. With no row, or only a draft one, it stops nothing. Every step that reads `slice_proofs` gets this from the one function. A stop names the feature whose proofs step writes the row (`feature_of`).
- **A removed rule**: a rule or row the book marks `status: removed`, or one on a page marked so (`parse.is_removed`, write-prd's one test). The book keeps it only for its history, so the slice does not touch it: `slice_proofs` leaves it out of every list, and no step asks a row of it.
- **Evidence**: one thing read back on the tenant, written as an `evidence` block: the tool, the call, and the exact text seen. This block is the line's one record of a reading: plan-tasks cites it for a figure too.
- **Control**: the same probe run on a subject that breaks the claim, written as an `evidence` block with `control: <the reading's id>`. A reading counts only when its control saw something else. A blind probe and a probe that saw "nothing there" give the same reading, so without a control they cannot be told apart. The blocks of one proof in one round live in `<slice-dir>/evidence/r<round>-<proof slug>.md`. The result row's `evidence` cell is that path (LINE.md: a path inside the slice folder, or a link).

## Who runs it

- **The prover must be a fresh agent that built nothing in this slice.** It did not write a UnifyApps Headless brief, and it was not a UnifyApps Headless builder agent. Its name goes in `run_by`. The names of the builders go in `built_by`. `check.py` fails if they meet.
- The main session only starts agents, runs scripts, and runs the Test Studio create loop for screen proofs. The loop starts helper agents of its own, so it runs in the main session. Its run contract answers its questions.
- Nothing in this skill changes the app. The prover reads. The only writes on the tenant are test data the proof's setup names, and Test Studio cases for screen proofs.

## Steps

### Step 1. Check the inputs

The slice folder is `<work>/slices/<slice-id>/`. It must hold `cases.md` (S2), `chg.md` (S1) and `release.md` (S7). The rows are in `<book>/proofs.md`.
Stop if `release.md` is missing, its front matter is not `status: ready`, or it does not say the build is on the test tenant (`start.py` refuses these). Proofs run against a build that is not there prove nothing.
Stop if the tenant in `release.md` is a live tenant. UnifyApps Headless refuses production (`PRODUCTION_BLOCKED`); so does this skill.

### Step 2. Find the proofs and write the first results file

```
python3 <plugin>/skills/prove/scripts/start.py <book-dir> <slice-dir> --run-by <prover name> --built-by <name,name> --tenant <host>
```

It does three things:
1. It finds the slice's proofs. These are the agreed rows of the book's `proofs.md` that prove an id the slice touches. That means an id `chg.md` adds or changes, an id in a `cases.md` row, or a rule those rows reach.
2. **If a row of the slice is not agreed yet, or a rule the slice touches has no agreed row, it refuses.** It prints the ids, writes nothing, and exits 1. Run the proofs step for the feature first (`/next-step`, `proofs`). A rule whose status is `unknown` is printed as "waiting on <question>": it gets a row after the question is answered. The prover never runs a row that nobody agreed.
3. It writes `proof-results.md` from the template. Each proof gets one row with result `todo` and its evidence file path. The kind is `new` when a rule it proves is in `chg.md`'s added or changed ids, else `ripple`. The `rule` cell holds the rules the row proves. It makes the `evidence/` folder.

### Step 3. Run the proofs

Start one prover agent with `agents/prover.md`. Brief:

```
Read <plugin>/skills/prove/agents/prover.md and follow it exactly.
Slice folder: <slice-dir>. Book: <book-dir>. Test tenant: <host>.
Your name: <prover name>. You built nothing in this slice.
Fill <slice-dir>/proof-results.md and write the evidence files it names. Do not edit the book (step 7 writes `last run` later) or any app part.
Return: counts of pass, fail and not-run, and the screen proofs you need the main session to run.
```

The prover runs `stored`, `api` and `run` proofs itself, with the read tools in its card.
For `screen` proofs, the main session makes and runs the Test Studio cases the way lead-loop's nightly run does (lead-loop SKILL.md, "N4 rows", steps 1 to 3), with no person:
`python3 <plugin>/skills/prove/scripts/all_rows.py plan --book <book-dir> --out <slice-dir>/rows --slice <slice-dir>` writes `cases-to-make.md`, the slice's agreed screen rows with no case, word for word. `/ua:app-test-create-loop` takes it as its case source; its run contract answers every question. `all_rows.py cases` writes each new case id into its row. Then one `run_test_cases` call runs every case id of the slice, and `fetch_run_executions` is saved as `<slice-dir>/rows/executions.json`.
The main session gives the prover the case ids and that file. The prover reads each execution and writes the evidence. A row that already has a case keeps it.

**The siblings' rows too** (2 December 2026). S1's `<slice-dir>/reach.json` lists every caller and sibling of the changed automation. Run the test rows of each one that is an automation, with no agent: `python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode draft --automation <id>` per id. A red row there is a regression this slice made, and it goes back to the build like a red proof (step 6). For a sibling S2 kept (it changed too), the slice also has one row that runs the same input through both automations and compares the stored value. In LB-1028 the sibling's regression sat on shared QA for 54.5 minutes, and only a run of both automations shows it for sure.

Before each later round, run `start.py` again (step 2). It refuses if a row stopped being agreed.

### Step 4. Check the results

```
python3 <plugin>/skills/prove/scripts/check.py <book-dir> <slice-dir>
```

It prints `<CHECK-ID> <block|report> <count> <first 5 failing ids>`. Blocking checks:
- P01 shape, including the bug cell: `none` for a pass, `bug: bug.<slug>: <what>` for a fail, `not-run: <reason>` for a not-run.
- P04 a proof of the slice with no result.
- P05 a pass with no evidence of its oracle. The oracle is the book row's `oracle` cell.
- P06 a fail with no rule id, bug note or evidence.
- P07 a not-run with no reason.
- P08 the prover also built.
- P09 a proof that is not a row of the book's proofs page, or a rule id that does not exist.
- P10 evidence read with a tool that cannot show its kind.
- P11 a rule reached with no agreed row (it lost its row after `start.py`) that section 3 does not list.
- P12 a pass the result checker's newest row for that proof disagrees with. An older round's disagree no longer counts.

Report only: R01 fails, R02 not-runs, R03 rules with no proof, R04 fails the checker has not read.
Send each blocking line back to the prover, except P12: only the result checker clears P12, with a newer `agree` row after the prover's redo. Up to 3 rounds.
P14 blocks a pass whose reading has no control block that saw something else, and an injected fault or navigation with no single `only:` target or no `after:` state. P05 also blocks a proof that reads a value `every <n> ms for <m> ms` when no evidence block holds m / n readings (at least 3).
P13 blocks two rows of one proof in one round, and a row whose evidence file is from another round: a redo adds a row with `round` one higher and a new `r<round>-` file (in the second run a redo wrote over round 1's evidence). P05 also blocks evidence read before `release.md` `released_at`, or with no `at` time.

### Step 5. Second fresh agent

Run `python3 <plugin>/skills/prove/scripts/pick_sample.py <slice-dir>`. It lists every fail, every not-run, and 1 in 5 passes (at least 2), picked by hash.
Start one result checker with `agents/result-checker.md`. It must not be the prover and must not be a builder.
It re-reads the evidence of each listed proof on the tenant and writes its findings into section 4 of `proof-results.md`.
A finding that says a pass is not proved does not edit section 2. The prover redoes that proof as a new row with `round` one higher (step 3, those proofs only), then the checker reads it again.

### Step 6. Hand on a fail

- Each `fail` goes back to the step that made the fault. A build fault goes to `hand-to-nebula` (S6) with the bug note. A wrong or missing proof row goes to the proofs step (write-proofs, feature mode). A missed case goes to `decide-cases` (S2).
- **The rule lacks the step.** The build follows the book rule, but the step the proof expects lives only in a hard part (the second run: `proof.approval-check-reads-the-header`). That is a book bug: class `book` in `bugs.md`, and the slice goes to `decide-cases` (S2), which changes the rule through write-prd. Do not send it to the builder.
- Every fail has a `bugs.md` row with the same `bug.<slug>` id as its `bug` cell (LINE.md).
- After a fix, run again from step 2 with `round` one higher. Keep the rows of earlier rounds; `write-back` reads them to turn each failure into a check.
- When every proof passes, run step 7. `write-back` (S9) runs after it.

### Step 7. Write the runs into the book

The main session runs this, or tells the prover to (`agents/prover.md` step 10), after the result checker agrees (no open P12) and with no `fail` or `not-run` left:

```
python3 <plugin>/skills/prove/scripts/record_runs.py <book-dir> <slice-dir> --check
```

It writes each row's `last run` (`pass <date> <evidence>`, the evidence path is from the repo root) and `test case` into the book's `proofs.md`. It keeps a `test case` id unless the evidence block names a new one (`test_case: <id>`). It then checks the one done rule. Every row of the slice must have a pass with evidence that exists. No row may be a draft or missing. Exit 0 means the slice is done. Exit 1 prints each row that is not.

## Time

`start.py` and `check.py` take under a minute. The prover: about 5 minutes per stored, api or run proof. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/prove/scripts/<script>.py ...` (macOS has no `timeout`).

## Stamp the skill version

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/proof-results.md`.

## Done

Report each as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| `start.py` | wrote the file (no draft row, no rule with no row) |
| agreed rows of the slice with no result row (P04) | 0 |
| `pass` rows with no evidence file, or no evidence of the proof's own oracle (P05) | 0 |
| readings a pass rests on with no control that saw something else (P14) | 0 |
| `fail` rows with no rule id or no bug note (P06) | 0 |
| `run_by` names that are also in `built_by` (P08) | 0 |
| fails and not-runs the result checker re-read (R04) | 100% |
| passes the result checker disagrees with (P12) | 0 |
| `fail` and `not-run` rows in the last round (R01, R02) | 0 before `write-back`; else the person decides |
| `record_runs.py --check` exit code | 0 |

Also give the person: any rule in section 3 (it lost its row after `start.py` ran), so the proofs step writes it.

## Why S7 (release-to-test) is not in this skill

S7 moves old data and releases the build to the test tenant. Moving stored data is a one-way door, and its undo needs its own test.
That is a different job with different checks, so it is its own skill. This skill only reads `release.md` and stops if the build is not on the test tenant.

## Who decides

- **The prover decides alone:** which read proves an oracle; pass or fail from the evidence; the rule a fail breaks; the bug note.
- **The prover never decides:** to change a proof row or to skip one. It never calls a pass from a reply alone when the oracle is `stored` or `screen`.
- **The person decides:** a proof that needs a send to real people outside the test tenant, deleting data that is not the proof's own test data, a proof the tenant cannot run (it stays `not-run` with the reason), and going on to `write-back` with any `fail` or `not-run` left.

## Rules for every agent

- A result needs evidence read on the tenant now, in this round. A build agent's report is not evidence. An old run is not evidence.
- A probe is evidence only after it is shown to see: its control on a breaking subject saw something else.
- Read each effect on its own surface. A call that answered `ok` proves the call returned. It does not prove a row was stored.
- Write what you saw, exactly: the row's fields, the screen words, the reply's status. Do not write "looks right".
- Make your own test data, with a unique name per run, and remove it after when the proof says so. Never depend on a row someone else made.
- Plain English. Short sentences.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill prove \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill prove`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
