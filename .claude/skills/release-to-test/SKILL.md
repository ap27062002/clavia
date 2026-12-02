---
name: release-to-test
description: Use when UnifyApps Headless has built a slice of the line (every task in build/ is ok) and the build must go onto the test tenant before its proofs run. Step S7 of the line. Releases the build, moves old rows to the new shape with counts, tests the undo, and writes release.md.
user-invocable: false
---

# release-to-test (line step S7)

This skill puts one built slice onto the test tenant, safely.
It writes `release.md`: what was released, which old rows moved and how they were counted, how to undo every part, and what to watch.

In three sentences:
1. `draft.py` lists what to release and move from `tasks.md` and the build reports; one writer agent plans the moves, writes the undo before anything runs, and writes one UnifyApps Headless brief per call.
2. UnifyApps Headless does every write (counts, dry runs, deploys, moves, the undo test), and the writer copies each count from UnifyApps Headless's read-back into a run log; the person says yes before a real move on a shared tenant.
3. `check.py` blocks until the counts add up, every move had a dry run first, every item and the data written while live have an undo step, the undo ran ok, and the build is back on the tenant.

`<plugin>` is the folder of the product-book plugin. The folders `<book>/`, `<work>/`, `<as-built>/`, `<backend>/`, `<frontend>/` and `<reference-docs>/` come from `product-book.json` in the app repo (`folders.*`, see `SETTINGS.md`). Paths in the table under "What is in this folder" are relative to this skill's folder.

## What it reuses

- **write-prd's readers** (`md.py`, `parse.py`), through `scripts/common.py`. Book ids mean the same here as in the book.
- **The line's `release.md` shape (`<plugin>/skills/LINE.md`)**: front matter `released_to`, `released_at`, `undo_tested`, and sections 1 to 4. review-pack reads them (its check P12) and prove reads `released_to`.
- **hand-to-nebula's build reports** in `build/<brief id>.json`, and its rule that releases and old-data fixes wait for this step.
- **plan-tasks' `layer` column**: a task with layer `data move` is a move here.
- **UnifyApps Headless's own report** `{"tasks":[{"id","status","readBack",...}]}`. Release reports are saved as `release/<rb id>.json`, each entry's `id` set to the run id. No second report shape.
- **The book's `question` block** for the person's yes, in the slice's `questions.md`.
- **The check output shape** of the other line skills: `<CHECK-ID> <block|report> <count> <first 5 failing items>`.

New things, and why:
- **`release-brief.md`**: one brief per UnifyApps Headless call. hand-to-nebula's briefs say "do not deploy, do not move data", so the release calls need briefs of their own. One brief is one UnifyApps Headless call, and one call may hold many runs. Join runs into one brief unless the person's yes, or a run of another agent, must come between them. A usual slice needs about 6 to 10 briefs: the counts and dry runs; the releases; each real move (after its yes) with its count after; the live write and the undo steps of one agent; the release and move again. A slice with 23 briefs of the same shape is too many to read and check.
- **Section 5 of `release.md`, the run log**: one row per UnifyApps Headless run, in time order, with its count and report. Without it a script cannot tell that the dry run came before the move, or that the undo really ran.
- **Front matter `status` and `shared_tenant`**: `status: ready` is what the next step waits for; `shared_tenant` decides whether the person's yes is needed for a move.
- **Front matter `backend_refreshed`**: write-back (S9) must quote the newest code of each changed automation. Nothing else in the line pulls the released versions from the tenant into `<backend>/`, so this step does it and records when.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/draft.py` | writes the first `release.md` and `release-brief.md`, with `<fill: ...>` marks |
| `scripts/check.py` | checks both files and the saved reports; exit 1 on a blocking fault |
| `scripts/common.py` | reads the slice folder, the book and the reports |
| `scripts/test_check.py` | plants faults in a copy of `scripts/fixtures/` and fails unless each is caught; also runs `draft.py` with no data move, `--plan`, two build reports for one item, a list-only move (must pass, and 3 faults) and R03 on talk about deletes |
| `scripts/fixtures/` | a projects-and-tasks book and one released slice (`slice.task-event-label-name`) |
| `agents/release-writer.md` | card for the agent that plans, writes the briefs and fills the files |
| `agents/release-reviewer.md` | card for the fresh agent that tries to break the plan and the evidence |
| `templates/` | `release.md`, `release-brief.md`, `move-question.md`, `release-review.md` |

## Inputs (in `<work>/slices/<slice-id>/`)

| File | Made by | What this skill reads from it |
|---|---|---|
| `tasks.md` | plan-tasks (S5) | `id`, `task`, `side`, `entity`, `rows`, and `layer` when it is there |
| `build/<brief id>.json` | hand-to-nebula (S6) | each task's status and read-back |
| `nebula-brief.md` | hand-to-nebula (S6) | each brief's `read-limit` care |
| `<book>/data/proofs.json` | write-proofs (`/next-step`'s `proofs` step) | the slice's agreed proof ids (found by prove's `slice_proofs`), for the `[proof]` undo step |
| `chg.md`, `questions.md` | check-today (S1), make-decisions (S3) | rule ids the change adds; the decisions on stored shape |
| the book | write-prd | every id a move or a watch row names |
| `.nebula/solution-chart.md` of the UnifyApps Headless solution folder | UnifyApps Headless | the tenant host |

## Outputs

- `release.md`: front matter `slice`, `released_to`, `shared_tenant`, `released_at`, `undo_tested`, `status`, `backend_refreshed` (and `made_up: yes` only for a test run with no real build); sections `## 1. What was released`, `## 2. Old data moved`, `## 3. How to undo`, `## 4. Watch after release`, `## 5. Run log`. The column lists are in `templates/release.md`.
- `release-brief.md`: one `## rb.<n> · <title>` per UnifyApps Headless call, each with a ```` ```release-brief ```` block (`id`, `agent`, `tenant`, `runs`, `writes`).
- `release/<rb id>.json`: each UnifyApps Headless report as it came back.
- `release-review.md`: the reviewer's findings.
- `questions.md`: one more question block per move on a shared tenant (`asked_by: release-to-test`).
- `bugs.md`: one row per fault a read-back shows.

### Undo steps

Section 3 is numbered steps only. Each step starts with a tag:
- `[rel.<n>]` one per row of section 1;
- `[move.<n>]` one per row of section 2;
- `[live]` the data the new version wrote while it was live: which tables, how to count it, what to do with it;
- `[proof]` the proof to run after the undo.

## Step 1. Check the inputs

1. Run `python3 <plugin>/skills/hand-to-nebula/scripts/check.py <slice-dir> --book <book> --results <slice-dir>/build`. Exit 0 means every build task (`side` backend or frontend) was built ok. Test tasks (`side` test) have no report yet: their briefs run after this step (Step 11). Otherwise stop and send the slice back to S6.
2. Every stored-shape change has a decision in `chg.md`'s `decisions:`, and a one-way door has the person's answer. Otherwise stop and send it back to S3. `draft.py` warns on each open one-way question, and `check.py` L18 blocks the release while one is open.
4. **Data move tasks** have `side: move` in `tasks.md` (`<plugin>/skills/LINE.md`). S6 built the one-off but did not run it. Only this step runs it, after the person's answer to the question in its `waits on` (L19).
3. Read the tenant from the solution chart. If it looks like production, stop. Set `--shared yes` when other people use it.

## Step 2. Draft

```
python3 <plugin>/skills/release-to-test/scripts/draft.py <slice-dir> --tenant <host> --shared <yes|no>
```

It prints the counts of released items, moves, undo steps and watch rows. It never overwrites a file without `--force`.
When one built thing came from two briefs (one code app built in brief.2 and brief.4), its `build report` cell lists both, joined by `, `. L04 checks each.

Once the writer has filled the plan (Step 3), check its shape before anything runs:

```
python3 <plugin>/skills/release-to-test/scripts/check.py <slice-dir> --book <book> --plan
```

`--plan` runs only the checks that need no run (L01 without fill marks and blank cells, L02, L03, L08, L11, L12, L19; L18 as a report). Without it, the 39 "not run yet" lines of an empty run log hide the real faults.

## Step 3. Plan

Start one writer with `agents/release-writer.md`:

```
Read <skill-folder>/agents/release-writer.md and follow it exactly.
Also read <skill-folder>/templates/release.md and templates/release-brief.md.
Book: <book>. Slice folder: <slice-dir>. Tenant: <host>, shared: <yes|no>.
Fill sections 1 to 4 of release.md. Write release-brief.md up to the first write (counts and dry runs).
Return: the moves with their filters, the order of release and move, and every choice you made alone.
```

## Step 4. Review the plan (round 1, before anything writes)

Start one reviewer with `agents/release-reviewer.md`. It must not be the writer or a builder. It writes `release-review.md`. Each blocking finding goes back to the writer, or to the step it names.

## Step 5. Count and dry-run

This skill never calls the tenant itself. The main session sends each brief, in run order:

1. Open the UnifyApps Headless solution folder `<backend>/`. Load `ua:ua-change`.
2. Give it this text:
   ```
   Run brief <rb id> of <slice-dir>/release-brief.md with <agent>, one UnifyApps Headless task per run it lists.
   Copy into each task, word for word: its "What to do" line, "What to take care of", "What not to touch", and its read-back row.
   Return the builder report as JSON, each entry's id set to the run id.
   ```
3. Save the report to `<slice-dir>/release/<rb id>.json`. The writer adds the runs to section 5.

## Step 6. Ask the person

- **A move on a shared tenant.** The writer appends a question from `templates/move-question.md`, with the dry run count. The main session asks it with AskUserQuestion, and writes the person's words, name and date into `answer:`. A "no" stops the move: send the slice back to make-decisions (S3).
- **A deploy or publish on a shared tenant.** UnifyApps Headless asks in its own release dialog (`plan confirm`). The writer writes who said yes in section 1.
- **A delete.** UnifyApps Headless answers `CONFIRM_REQUIRED (d_...)`. Ask with AskUserQuestion, with that id in the question. A yes typed in chat does not unlock it.

## Step 7. Release and move

Send the release brief, then the move brief, in the order the plan says. Most often the release goes first, so the fixed writer makes no new bad rows. Count again after each move.

## Step 8. Test the undo

1. One live write with the new version, on your own test data, that sends to nobody.
2. Each undo step, in order.
3. A count of each move's rows: the old rows must be back.
4. The `[proof]` proof.
5. The release and the move again, so the build is back on the tenant. On a shared tenant, read `open_workflow` again first: someone may have saved since. Stop and ask only when it shows a version **newer than the undo's own save**. After the undo test the newest version is always the undo's save, so "newer than this slice's build" always fires.
6. Set `released_at` to the time the build went live again (the re-release). The `[live]` window counts from it (L15).

Then set `undo_tested: yes`.

## Step 9. Put the new code into `<backend>/`

The automations are now deployed on the test tenant, but `<backend>/` still holds the old versions.
write-back (S9) quotes code from `<backend>/`, so refresh it now:

1. Pull only what this slice released:
   `python3 <plugin>/skills/dev-loop/scripts/sync_items.py --only automation:<id>,...`. Never `solution refresh`: it can pull hundreds of files, many of them other people's (dev-loop says the same).
2. It exits 0 when each item was read. L14 then finds each released automation's export in `<backend>/` dated on or after the refresh.
3. Each released automation now has `<backend>/entities/WORKFLOW_DEFINITION/<id>_<version>.json` for its new version.
   write-back reads that file; it is the "newest saved version" its WB02 asks for.
4. Set `backend_refreshed: yes <yyyy-mm-dd hh:mm>` (the sync's end time). With no automation released, write `n/a: <reason>`.
5. If the as-built book is kept, write-back runs the code reader again on these files (its Step 4).

A test run with no real build sets `made_up: yes`. L14 then does not block, and write-back reports code it cannot quote instead of blocking.

## Step 10. Check, fresh review, ready

```
python3 <plugin>/skills/release-to-test/scripts/check.py <slice-dir> [--book <book>] [--test-tenant <host>] [--backend <solution folder>]
```

| Check | Blocks | What it asks |
|---|---|---|
| L01 | yes | shape: front matter keys, the 5 sections in order, table columns, no blank cell, no fill mark |
| L02 | yes | `released_to` is the test tenant and not production; every brief names the same tenant; no report holds `PRODUCTION_BLOCKED` |
| L03 | yes | every built task is in section 1; every data move task is in section 2; no test task is released |
| L04 | yes | every released item has an ok build report (a list `a, b` when two briefs built it; each must be saved), an ok release run (for kinds that need one), and a yes on a shared tenant: `person: <name, date, where>`; "not asked yet", "none", "made up" are not a yes |
| L05 | yes | every move has whole-number counts: `moved + left + gone = before`, `after = left`, and no more moved than the dry run said. A list-only move (`dry run` is `list only: <saved file>`) has moved 0 and its list saved in the slice folder |
| L06 | yes | runs in time order, each with an ok report; a count and a dry run before the first move (none for a list-only move, whose list run counts `left`); a count after; each count seen in its read-back |
| L07 | yes | on a shared tenant, each move's yes is an answered one-way question, answered by a person, that gives the dry run count; a list-only move may say `not needed: <why>` |
| L08 | yes | an undo step per released item and move, a `[live]` step, and a `[proof]` step naming an agreed proof row of the slice in `<book>/data/proofs.json` |
| L09 | yes | `status: ready` needs `undo_tested: yes`; `undo_tested: yes` needs an ok undo run per step, after an ok release or move of its item, and a count after each move's undo |
| L10 | yes | `status: ready`: after the undo test, each item was released and each move run again, and that last run is ok |
| L11 | yes | every move and every read limit of the briefs has a watch row with a source |
| L12 | yes | every book id, task and brief named exists |
| L13 | yes | release briefs: one per call, a UnifyApps Headless builder agent, `writes` right, a dry run never in the same call as its move |
| L14 | yes | `status: ready` with an automation released: `backend_refreshed: yes <time>`, not before the last release run; with `--backend`, its `sync.json` is ok on or after that day. Off when `made_up: yes` |
| L15 | yes | `released_at` (where the `[live]` window starts) is after the undo test and not after any item went live again |
| L16 | yes | every ok release run's read-back names a version the build report tested: the re-released code is the tested build |
| L17 | yes | every file a report (`files`, `saved`, or a `release/...` path in its read-back) or an undo step names exists in the slice folder |
| L18 | yes (report with `--plan`) | every one-way question in `questions.md` is answered by a person before release |
| L19 | yes | every data move task has `side: move` and a one-way question in `waits on`; a move run needs that question answered |
| R01 | report | rows left without the move |
| R02 | report | rows that left the filter during the move |
| R03 | report | undo steps that tell an agent to delete rows (`delete_records`, or "delete" as the verb of a sentence with rows or records as its object); talk about deletes ("Email deletes that went through", "a deleted campaign") does not count |
| R04 | report | moves whose count after the undo differs from before |
| R05 | report | released to a shared tenant |
| R06 | report | `made_up: yes`: a test run with no real build |

Send each blocking line to the writer. Then start a new reviewer for round 2, on the evidence. At most 3 rounds. After round 3, open blocking findings go to the person.
When check exits 0 and no blocking finding is open, the writer sets `status: ready` and `released_at` to the time of the last release run.

## Time

`draft.py` and `check.py` take under a minute. Each UnifyApps Headless call: up to 10 minutes. The reviewer: about 20 minutes per round; it writes `release-review.md` first with only its front matter and `status: started`.
If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/release-to-test/scripts/<script>.py ...` (macOS has no `timeout`).

## Stamp the skill version

Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/release.md <slice-dir>/release-brief.md <slice-dir>/release-review.md`.

## Step 11. Hand on

prove (S8) runs next. It reads `released_to`. Test briefs of hand-to-nebula (UI scenarios) are sent now, because they are written against the running app.

## Done

Report each as a number.

| Measure | Must be |
|---|---|
| `check.py` exit code | 0 |
| built tasks in no row of section 1 or 2 (L03) | 0 |
| moves whose counts do not add up (L05) | 0 |
| moves with no dry run before them (L06) | 0 |
| released items and moves with no undo step (L08) | 0 |
| undo steps not run ok on the test tenant (L09) | 0 |
| items whose last run is the undo (L10) | 0 |
| released automations not exported into `<backend>/` (L14) | 0 |

Also give the person: the rows left (R01) and why, every undo step that deletes (R03), and the watch table.

## Who decides

- **Scripts decide:** what to release and move (from `tasks.md`), whether the counts add up, whether the order is right, and "ready".
- **Agents decide alone:** the filter of each move, the agent that runs it, the order of release and move, the words of the undo, the watch numbers.
- **The person decides:** every real move of stored rows on a shared tenant; every deploy or publish on a shared tenant; every delete; any live write that could send to a real person; going on with rows the book says must change but that could not be moved.
- **Nobody here touches production.** UnifyApps Headless refuses it, and `check.py` blocks a production host.

## Rules for every agent

- A count is a number from a saved read-back. Never type one from memory, never round.
- Write the undo before the first write.
- A dry run writes nothing. A `workflow_test` run writes for real; it is never a dry run.
- An undo of a move uses the ids the move saved, never a filter that also catches rows written while live.
- Plain English. Short sentences. One idea per sentence.

## Last step. What went wrong in this run

Do this before you hand on, every run (`<plugin>/skills/LINE.md`, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill release-to-test \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill release-to-test`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
