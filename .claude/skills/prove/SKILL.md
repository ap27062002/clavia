---
name: prove
description: Use when a slice of the line has been built and released to the test tenant, and its locked proofs must be run. Runs every proof in the slice's proofs.md, plus the old proofs of every rule the change's ripple rows reach, and writes proof-results.md with pass or fail and evidence for each. Step S8 of the line.
user-invocable: false
---

# prove

This skill runs the locked proofs of one slice against the test tenant.
It writes `proof-results.md`: for each proof, pass, fail or not-run, with the evidence.
It is step S8 of the line (`skills/LINE.md`). S7 (`release-to-test`) comes before it. S9 (`write-back`) reads what it writes.

Run every command from the app repo root. `<plugin>` is this plugin's folder. `<book>`, `<work>`, `<as-built>`, `<backend>` and `<frontend>` are the folders named in the app's `product-book.json` (see `SETTINGS.md`).

## What is in this folder

| Path | What it is |
|---|---|
| `agents/prover.md` | card for the fresh agent that runs the proofs and writes the evidence |
| `agents/result-checker.md` | card for a second fresh agent that re-reads every fail and a sample of passes |
| `templates/proof-results.md` | the file this skill writes |
| `templates/evidence.md` | one evidence file per proof per round, in `<slice-dir>/evidence/` |
| `templates/proofs.md` | the shape of the `proofs.md` this skill reads (written by `write-proofs`, S4) |
| `scripts/start.py` | checks the proof lock, finds the old proofs, and writes the first `proof-results.md` |
| `scripts/check.py` | checks `proof-results.md`; exit 1 on a blocking fault |
| `scripts/lock.py` | prints the hash of each proof; `write-proofs` uses it to lock, this skill to check |
| `scripts/pick_sample.py` | picks the passes the result checker must re-read |
| `scripts/test_check.py` | plants faults in a copy of `scripts/fixtures/` and fails unless `check.py` catches each |
| `scripts/fixtures/` | a made-up Taskboard book and one slice (`slice.label-delete-in-use`) that the tests use |

## Words

- **Proof**: one locked expected result. It names the rule it proves, how to set it up, the action, and what must be seen.
- **Oracle**: where the result is seen. `stored` (rows read back from storage), `screen` (text a person sees), `api` (the reply of a call), `run` (an automation run's status and node output).
- **Lock**: the hash of each proof row, written by `write-proofs` when it locks the file (`python3 <plugin>/skills/prove/scripts/lock.py <proofs.md>` prints the rows). A proof whose hash changed needs a row in "Changed after lock" with a reason and who decided.
- **proofs.md columns**: at least `id | rule | kind | expected` (LINE.md). This skill also reads `oracle`, `setup` and `action` when they are there. Without `oracle`, `check.py` cannot ask for evidence of each oracle, so `write-proofs` should always write it.
- **Old proof**: a proof in the book's `proofs.md` for a rule that one of the change's ripple rows reaches. It must still pass (pain point P14: a change breaks old things).
- **Evidence**: one thing read back on the tenant, written as an `evidence` block: the tool, the call, and the exact text seen. This block is the line's one record of a reading: plan-tasks cites it for a figure too.
- **Control**: the same probe run on a subject that breaks the claim, written as an `evidence` block with `control: <the reading's id>`. A reading counts only when its control saw something else. A blind probe and a probe that saw "nothing there" give the same reading, so without a control they cannot be told apart. The blocks of one proof in one round live in `<slice-dir>/evidence/r<round>-<proof slug>.md`. The result row's `evidence` cell is that path (LINE.md: a path inside the slice folder, or a link).

## Who runs it

- **The prover must be a fresh agent that built nothing in this slice.** It did not write a UnifyApps Headless brief, and it was not a UnifyApps Headless builder agent. Its name goes in `run_by`. The names of the builders go in `built_by`. `check.py` fails if they meet.
- The main session only starts agents, runs scripts, and runs the Test Studio loop for screen proofs (it asks questions, so it cannot run inside an agent).
- Nothing in this skill changes the app. The prover reads. The only writes on the tenant are test data the proof's setup names, and Test Studio cases for screen proofs.

## Steps

### Step 1. Check the inputs

The slice folder is `<work>/slices/<slice-id>/`. It must hold `proofs.md` (S4), `cases.md` (S2), `chg.md` (S1) and `release.md` (S7).
Stop if `release.md` is missing, its front matter is not `status: ready`, or it does not say the build is on the test tenant (`start.py` refuses these). Proofs run against a build that is not there prove nothing.
Stop if the tenant in `release.md` is a live tenant. UnifyApps Headless refuses production (`PRODUCTION_BLOCKED`); so does this skill.

### Step 2. Check the lock and write the first results file

```
python3 <plugin>/skills/prove/scripts/start.py <book-dir> <slice-dir> --run-by <prover name> --built-by <name,name> --tenant <host>
```

It does four things:
1. It works out the hash of every proof in `proofs.md` and compares it with the lock table.
2. **If any proof changed after the lock with no reason, it refuses.** It prints the proof ids, writes nothing, and exits 1. Send the slice back to `write-proofs`. The prover never runs a proof that someone changed without saying why. A builder who loosens a proof to make it pass is the fault the lock exists to catch.
3. It finds the old proofs: every rule named by a ripple, part-way, step-kind or history row in `cases.md` (through the book's row and the row's source), then every proof in the book's `proofs.md` that proves one of those rules.
4. It writes `proof-results.md` from the template: the lock check table filled in, one result row per proof (new and old) with result `todo` and its evidence file path, and the rules that ripple rows reach but no proof covers. It makes the `evidence/` folder.

### Step 3. Run the proofs

Start one prover agent with `agents/prover.md`. Brief:

```
Read <plugin>/skills/prove/agents/prover.md and follow it exactly.
Slice folder: <slice-dir>. Book: <book-dir>. Test tenant: <host>.
Your name: <prover name>. You built nothing in this slice.
Fill <slice-dir>/proof-results.md and write the evidence files it names. Do not edit proofs.md, the book, or any app part.
Return: counts of pass, fail and not-run, and the screen proofs you need the main session to run.
```

The prover runs `stored`, `api` and `run` proofs itself, with the read tools in its card.
For `screen` proofs it writes one scenario per proof into `<slice-dir>/screen-scenarios.md`, with the proof's words unchanged.
The main session then runs `/ua:app-test-create-loop` with those scenarios as the whole scope. Each becomes a Test Studio case. The main session puts the cases in a suite named `<slice-id> proofs`, runs it with `run_test_suite`, and gives the prover the case ids and execution ids.
The prover reads each execution (`get_test_suite_execution`, `fetch_test_case_last_execution`) and writes the evidence.
Old screen proofs already have a Test Studio case id in the book's `proofs.md`. Put them in a suite `<slice-id> old proofs` and run it the same way.

Before each later round, run `python3 <plugin>/skills/prove/scripts/lock.py <slice-dir>/proofs.md --check` again. Exit 1 means a proof changed: stop and go back to step 2.

### Step 4. Check the results

```
python3 <plugin>/skills/prove/scripts/check.py <book-dir> <slice-dir>
```

It prints `<CHECK-ID> <block|report> <count> <first 5 failing ids>`. Blocking checks: P01 shape (including the bug cell: `none` for a pass, `bug: bug.<slug>: <what>` for a fail, `not-run: <reason>` for a not-run), P02 lock check skipped or out of date, P03 a proof changed with no reason, P04 a proof (new or old) with no result, P05 a pass with no evidence of its oracle, P06 a fail with no rule id, bug note or evidence, P07 a not-run with no reason, P08 the prover also built, P09 ids that do not exist, P10 evidence read with a tool that cannot show its kind, P11 a rule reached with no proof not listed, P12 a pass the result checker's newest row for that proof disagrees with (an older round's disagree no longer counts). Report only: R01 fails, R02 not-runs, R03 rules with no proof, R04 fails the checker has not read, R05 old proofs run.
Send each blocking line back to the prover, except P12: only the result checker clears P12, with a newer `agree` row after the prover's redo. Up to 3 rounds.
P14 blocks a pass whose reading has no control block that saw something else, and an injected fault or navigation with no single `only:` target or no `after:` state. P05 also blocks a proof that reads a value `every <n> ms for <m> ms` when no evidence block holds m / n readings (at least 3).
P13 blocks two rows of one proof in one round, and a row whose evidence file is from another round: a redo adds a row with `round` one higher and a new `r<round>-` file (in the second run a redo wrote over round 1's evidence). P05 also blocks evidence read before `release.md` `released_at`, or with no `at` time.

### Step 5. Second fresh agent

Run `python3 <plugin>/skills/prove/scripts/pick_sample.py <slice-dir>`. It lists every fail, every not-run, and 1 in 5 passes (at least 2), picked by hash.
Start one result checker with `agents/result-checker.md`. It must not be the prover and must not be a builder.
It re-reads the evidence of each listed proof on the tenant and writes its findings into section 4 of `proof-results.md`.
A finding that says a pass is not proved does not edit section 2. The prover redoes that proof as a new row with `round` one higher (step 3, those proofs only), then the checker reads it again.

### Step 6. Hand on

- Each `fail` goes back to the step that made the fault: a build fault to `hand-to-nebula` (S6) with the bug note; a wrong proof to `write-proofs` (S4); a missed case to `decide-cases` (S2).
- **The rule lacks the step.** The build follows the book rule, but the step the proof expects lives only in a hard part (the second run: `proof.approval-check-reads-the-header`). That is a book bug: class `book` in `bugs.md`, and the slice goes to `decide-cases` (S2), which changes the rule through write-prd. Do not send it to the builder.
- Every fail has a `bugs.md` row with the same `bug.<slug>` id as its `bug` cell (LINE.md).
- After a fix, run again from step 2 with `round` one higher. Keep the rows of earlier rounds; `write-back` reads them to turn each failure into a check.
- When every proof passes, `write-back` (S9) runs.

## Time

`start.py` and `check.py` take under a minute. The prover: about 5 minutes per stored, api or run proof. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/prove/scripts/<script>.py ...` (macOS has no `timeout`).

## Stamp the skill version

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/proof-results.md <slice-dir>/screen-scenarios.md`.

## Done

Report each as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| `start.py` lock result | 0 proofs changed with no reason |
| proofs in `proofs.md` with no result row | 0 |
| old proofs found with no result row | 0 |
| `pass` rows with no evidence file, or no evidence of the proof's own oracle | 0 |
| readings a pass rests on with no control that saw something else (P14) | 0 |
| `fail` rows with no rule id or no bug note | 0 |
| `run_by` names that are also in `built_by` | 0 |
| fails and not-runs the result checker re-read | 100% |
| passes the result checker re-read | at least 20%, and at least 2 |
| result checker findings still open | 0 |
| `fail` and `not-run` rows in the last round | 0 before `write-back`; else the person decides |

Also give the person: the rules that ripple rows reach but no proof covers (section 3), so `write-back` can add proofs for them.

## Why S7 (release-to-test) is not in this skill

S7 moves old data and releases the build to the test tenant. Moving stored data is a one-way door, and its undo needs its own test.
That is a different job with different checks, so it is its own skill. This skill only reads `release.md` and stops if the build is not on the test tenant.

## Who decides

- **The prover decides alone:** which read proves an oracle; pass or fail from the evidence; the rule a fail breaks; the bug note.
- **The prover never decides:** to change a proof, to skip one, or to call a pass from a reply alone when the oracle is `stored` or `screen`.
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
The next slice cannot start (check-today W1) until each line is fixed, with a planted fault in this skill's test, or marked `not fixing: <why>`.
