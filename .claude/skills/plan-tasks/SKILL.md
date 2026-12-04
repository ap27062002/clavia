---
name: plan-tasks
description: Use when one slice of an app with a product book has its cases.md and decisions ready and its proofs agreed in the book's data/proofs.json, and you need the task list for the UnifyApps Headless builders (line step S5). Writes tasks.md in the slice folder, sized against the feature's depth, where every row and proof has a task and every task names its rows, proofs, side, entity, UnifyApps Headless agent, scale needs and order.
user-invocable: false
---

# plan-tasks

This skill turns one slice's rows and proofs into a task list that UnifyApps Headless's builder agents can run.
It is step S5 of the line (`<plugin>/skills/LINE.md`). It reads what S1 to S3 wrote, and the slice's proofs in `<book>/data/proofs.json`. S6 (`hand-to-nebula`) reads what it writes.

In three sentences:
1. Before any task is listed, a script counts the rows and proofs, and the planner weighs the job: the feature's depth, which rows need no build, and which objects, automations, pages and data moves the rest reach; `weigh.py` turns that into a range of tasks and saves it.
2. The planner then cuts tasks so every row and proof has one, each with a side, an entity, a layer, a UnifyApps Headless agent, its scale need and its order.
3. `check.py` fails on any row with no task, any task with no row, any task with no UnifyApps Headless agent, or a count outside the range; then a fresh size checker opens a sample and passes the plan or sends it back.

`<plugin>` is the folder of the product-book plugin. The folders `<book>/`, `<work>/`, `<as-built>/`, `<backend>/`, `<frontend>/` and `<reference-docs>/` come from `product-book.json` in the app repo (`folders.*`, see `SETTINGS.md`). Paths in the table under "What is in this folder" are relative to this skill's folder.

## Why sizing comes first (P7)

An agent that plans "build YouTube" in 40 tasks did not weigh the job. The same mistake at slice size is "fix project delete: 1 task".
So the range is fixed **before** the tasks, from things a planner cannot cut smaller: rows, build items, layers, data moves, proofs.
A fixed task count per size does not work: an agent can hit any count by cutting tasks smaller. So the range has two guards. A task may not be too big (rows per task by depth). A task may not be too small (the fresh checker looks for padding).

### The size sum

| Input | What it counts | Who counts it |
|---|---|---|
| depth | the feature's depth in `features.md`: small, medium or full; the proposed one if the person has not chosen. A depth marked `(default ...)` in its depth or why cell is proposed, not chosen | `weigh.py` |
| cap | most rows one build task may name: small 8, medium 5, full 3 | fixed |
| rows to build | rows to cover minus rows that need no build | `start.py`, `weigh.py` |
| rows that need no build | section 4 of `tasks.md`; they ride on test tasks as re-checks | the planner, with a source each |
| build items | objects, automations, AI agents and pages that must change (section 2) | the planner |
| layers | how many of the build layers (`BUILD_LAYERS` in `scripts/common.py`) the items cover | `weigh.py` |
| data moves | data move items (section 2) | the planner |
| proofs | agreed rows of `<book>/data/proofs.json` that prove an id the slice touches | `start.py` |

```
build tasks   from max(build items, ceil(rows to build / cap))  to  max(build items, rows to build x layers)
data moves    exactly one task each
proofs        one test task each; the high end counts two for a proof that needs both test agents
              (rows that need no build are re-checked inside these tests)
range         the sum of the three lows  to  the sum of the three highs
```

### Which agent runs a test

Split the proof's `oracle` cell on commas. write-proofs often joins parts, as in `api, stored, screen`. Then:

1. Only a `screen` part, and a setup a person can make on the screen: `ua:test-author-agent`.
2. A `stored`, `api` or `run` part, or a setup or action that needs a backend call, the engine, a timer or a worker: `ua:automation-agent`, as a test run.
3. Both: two test tasks, one per agent, each naming the proof. Or one automation-agent task, when the screen part only reads a value the API also returns.

The rule lives in one function, `test_agents` in `scripts/common.py`. hand-to-nebula imports it. P04 checks it from the cells of the book row, without calling it (`<plugin>/skills/LINE.md`, lessons 3 and 9).

`weigh.py` writes the range into `tasks.md` and keeps the first one in `size-first.json`. A later range that differs is added to the `moves` list of `size-first.json`, with the counts that moved (old and new). Run `weigh.py --why "<why>"` so the move says why; P14 blocks a move with no why.

## What it reuses

- **write-prd's book reader** (`parse.py`, `ids.py`, `md.py`) for the book. plan-tasks never reads a book page itself.
- **decide-cases' reader** (`read_cases`, `read_change`) for `cases.md` and `chg.md`, and its `find_limits.py` output `limits.md`. If decide-cases changes its shapes, plan-tasks follows.
- **prove's `slice_proofs`** (`prove/scripts/common.py`) for the slice's proofs: the agreed rows of `<book>/data/proofs.json`, the draft ones, and the rules with no agreed row. plan-tasks never reads the proof rows itself.
- **scan-gaps' source reader** (`aliases`, `quote_found`) to find each code alias and look for each quote in its file.
- **dev-loop's `sync_items.py`** to pull the items section 2 names from the tenant before they are quoted.
- **UnifyApps Headless's builder agents and kinds** (`ua-change/references/task-kinds.md`). The layers, their sides, the kinds each layer may use and the agent of each kind live in one place, `SIDE`, `KINDS` and `AGENT_OF_KIND` in `scripts/common.py`. hand-to-nebula imports them. `start.py` writes them into `tasks.md` as a note above section 2, so no page types them by hand. A `test` goes by "Which agent runs a test" above (a UI test author cannot make rows, rebuild runs or people part way through a flow).
- **prove's `evidence` block** as the one record of a reading. A figure that drops work cites one by its `ev.` id; plan-tasks adds one line to it, `counts:`, which says what was counted. `readings` in prove's `common.py` reads them.
- **The line's task shape** (`<plugin>/skills/LINE.md`, S5): the first 7 columns of the task table are `id | task | side | entity | rows | proofs | needs`. hand-to-nebula reads them.
- **write-prd's way of working:** 8-part agent cards, scripts count, a fresh checker that wrote nothing.

One new thing: the **task row**. UnifyApps Headless's own task graph (`t1`, `t2` in a plan) is made per UnifyApps Headless session from a spec. A task row here is made per slice from book rows, and must name the rows it serves, so `check.py` can prove coverage. `hand-to-nebula` turns task rows into UnifyApps Headless briefs.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/start.py` | counts rows and proofs, lists read limits, writes `tasks.md` from the template |
| `scripts/weigh.py` | works out depth, counts and range; saves `size-first.json` |
| `scripts/check.py` | the checks below |
| `scripts/common.py` | shared readers, the layers and agents, the size sum |
| `scripts/test_check.py` | runs the scripts on `scripts/fixtures/` and plants faults |
| `templates/tasks.md`, `templates/tasks-review.md` | the two files this skill writes |
| `agents/task-planner.md` | card for the agent that weighs and cuts |
| `agents/size-checker.md` | card for the fresh agent that checks the size |
| `scripts/fixtures/` | a sample book and a sample slice for Taskboard, used by the test |

## Inputs

All in `<work>/slices/<slice-id>/` unless said.

| Input | Written by | Needed |
|---|---|---|
| `cases.md` | decide-cases (S2) | yes |
| `chg.md`, with `decisions:` in its change block | check-today (S1) | yes |
| decisions named in `chg.md` | make-decisions (S3), in `<book>/decisions/` | yes, when named |
| `<book>/data/proofs.json`: the agreed rows that prove an id the slice touches (found by `slice_proofs` in prove's `common.py`) | write-proofs, in `/next-step`'s `proofs` step | yes; `start.py` stops without them, and P20 blocks |
| `limits.md` | decide-cases `scripts/find_limits.py` | yes; `check.py` blocks without it |
| `today.md`, `hard-parts.md` | S1, S2 | read by the planner, not by scripts |
| the book, with `part-0-front/features.md` | write-prd | yes |
| `<work>/inventory.json` | write-prd's code reader | yes; P06 blocks without it (`--inventory <path>` points elsewhere) |

**Rows to cover** are counted by `start.py`, never typed: every row of `cases.md` sections 3 to 7, every row id in `chg.md` (added, changed, removed) that is a rule, ripple, part-way, field, link, state, condition, history, keep, case or screen-text row, and the same from the `changes` of the slice's own decisions (see "Which rows a decision brings").

## Outputs

| File | Who writes it | What it holds |
|---|---|---|
| `tasks.md` | `start.py`, then the planner, then `weigh.py` | size, build items, tasks, rows that need no build, read limits, notes |
| `size-first.json` | `weigh.py` | the first range, kept; then one `moves` row per later range: the counts that moved and why |
| `tasks-review.md` | the size checker | verdict, the count and range it saw, the rows it opened |
| `notes/<agent>.md` | each agent | questions and rows to send back |

### The task row

```
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
| task:project-delete-count-every-task | the delete counts every task row of the project, with one count query ... | backend | automation: Taskboard \| Project delete | project.delete.r.task-count-limit | proof.project-delete-counts-every-task | none | automation | ua:automation-agent | count query on task by project_id replaces the read of 500 rows | none |
```

The first 7 columns are the line's shape (`<plugin>/skills/LINE.md`, S5). The last 4 are plan-tasks' own; hand-to-nebula ignores them.

- `id` is `task:<plain words>`. The colon keeps it apart from book ids (a book can have a thing called `task`).
- `task`: what must be true when it is done, in one sentence. A test task says what its proof's `expected` says, in the row's own words.
- `side`, `layer`, the kind in `entity`, and `agent` come from one line of the note `start.py` writes above section 2 (made from `SIDE`, `KINDS` and `AGENT_OF_KIND` in `scripts/common.py`). P04 holds each task to it.
- `side`: one side only. A change on both sides is two tasks. A data move has its own side because hand-to-nebula (S6) builds the one-off but never runs it; only release-to-test (S7) runs it, after the person's answer (a move put in a build brief would run in S6, before S7).
- `entity`: `<kind>: <name>`, with a kind from the note. A build or data move task uses an entity from section 2, word for word. Several tasks on one code app all use the same entity (`code-app: Taskboard app`); name each task's file in its `task` cell ("in `<frontend>/src/pages/Projects.tsx`, ..."), never in the entity. hand-to-nebula puts the tasks of one code app in one brief by this entity.
- **Who else uses what a task changes (P22).** The book's rows name the users the book knows. The code can have more. A stored field the change adds must be filled by every automation that writes the object, not only by the one the row names. A shared function changed for one page also runs for every other caller. So a task on an object names each writer that has no task of its own: `writers: <automation id> no change, <why>`. A code app task names the search it ran and the callers outside the slice: `callers: <pattern> in <folders>: <callers>`. A caller the change would break gets its own task, or a test that runs it.
- `rows`, `proofs`, `needs`: ids split by `, `, or `none`. **Every task names at least one proof**, and that proof proves one of the task's rows. `needs` holds task ids only. A case row the slice added (not a book id until write-back) goes in `rows` with the rule its `source` names, since the proof proves that rule.
- `layer`: a task that moves or fixes old rows is layer `data move`, even when its entity is an automation (section 2 names it as `data move`, and P06 holds the task to it).
- `agent`: the agent of the entity kind, from the note. A `code-app` task changes the code under `<frontend>/src`. A `test` goes by "Which agent runs a test": `ua:test-author-agent` for the screen, `ua:automation-agent` for a test run on the test tenant. hand-to-nebula sends each test task to the agent this cell names.
- `scale`: paging, a tree read, a limit number and what replaces it, or `none: <reason>`.
- `waits on`: `q.` ids of a person's answer the task waits for, or `none`. They stay out of `needs`, so hand-to-nebula's order sees task ids only.

## Step 1. Start

```
python3 <plugin>/skills/plan-tasks/scripts/start.py <book> <slice-dir> --planner <agent name>
```

It prints the counts of rows, proofs, decisions and read limits. While the slice's proofs are not agreed (a rule with a draft row or no row, or no agreed row at all), it writes nothing, exits 1 and names the proofs step: a plan made then could never pass P20 or P05. Run `/next-step`'s `proofs` step for the feature, then start again. If `limits.md` is missing, run decide-cases first:
`python3 <plugin>/skills/decide-cases/scripts/find_limits.py <book> <slice-dir> [--alias be=<backend>]`.

## Step 2. Weigh, then plan

Start one planner with `agents/task-planner.md`. It fills section 1 (feature), section 4, section 2, runs `weigh.py`, and only then section 3, section 5 and section 6.

**Sync before quoting.** Before section 2, the planner pulls the items it will name from the tenant, then runs write-prd's code reader again. The backend copy can be behind the tenant, with an older version of an automation, or none at all for one that runs there. Quoting that copy plans against old code, and calls an item that exists `new`.

- An item of a kind dev-loop's `sync_items.py` reads (the top of the script lists them, and it refuses any other kind): `python3 <plugin>/skills/dev-loop/scripts/sync_items.py --only <kind>:<id>,...`.
- A `record`: sync the object whose rows it holds (`object:<id>`).
- A kind `sync_items.py` refuses (an environment value, a connector, a dataset): run the whole refresh in the backend folder, `node "<nebula plugin>/scripts/nebula.mjs" solution refresh` (the path is in that folder's `CLAUDE.md`). It reads every item the solution links.

```
Read <skill-folder>/agents/task-planner.md and follow it exactly.
Also read <skill-folder>/SKILL.md (the size sum) and <skill-folder>/templates/tasks.md.
Book: <book>. Slice folder: <slice-dir>. Your name: <agent-name>.
Run: python3 <skill-folder>/scripts/weigh.py <book> <slice-dir> after sections 1, 2 and 4, before section 3.
Return: the range, the task count, the tasks that wait on a q. id, the read limits left out, and rows you think are missing.
```

For a large slice (more than 60 rows to cover), still one planner. The range and the coverage are one judgement.

## Step 3. Check

```
python3 <plugin>/skills/plan-tasks/scripts/check.py <book> <slice-dir>
```

| Check | Blocks | What it asks |
|---|---|---|
| P01 | yes | front matter (`slice:` included), headings and table headers are right |
| P17 | yes | every task id is `task:<plain-words>` and used once |
| P02 | yes | every row to cover has a task: a build or data move task names it, or section 4 names it with a test task that names it too |
| P03 | yes | every task names at least one row or proof, and only rows of this slice and its agreed proof rows. A proof row may prove an old rule that is not a row to cover; a task that names the proof may also name that rule |
| P04 | yes | every task has a layer, the side of that layer, an entity kind that layer may use, and the UnifyApps Headless agent of that kind; each proof's test tasks go to the agents "Which agent runs a test" needs, read from the book row's cells |
| P05 | yes | every task names a proof that proves one of its rows; every proof has one test task, or two when it needs both test agents; a test task proves one proof |
| P06 | yes | every entity is `<kind>: <name>`; a build or data move task's entity is in section 2; every section 2 entity has a task. Each section 2 `inventory id` is an id of that kind in `<work>/inventory.json` (or `new`), and each source quote is found in its file. A kind the code reader does not list (an AI agent, an environment value) names its id as a whole part of its source's path: the item's saved file `<id>_<version>.json`, or a folder named `<id>`. A name typed from memory fails here, not at build time |
| P07 | yes | the task count is inside the range; the size table matches what the script counts |
| P08 | yes | no build task names more rows than the depth allows; no re-check more than twice that |
| P09 | yes | no two tasks build the same row on the same item. For a code app, the item is the entity and the file its `task` cell names, so one row may be built in two files of one code app |
| P10 | yes | `needs` has no loop and names only tasks; object tasks come before tasks that share their rows; tests come after the tasks that build their rows; every `waits on` id is a question; every data move task waits on a one-way question (a data move rewrites stored rows: always a one-way door). With none, the slice goes to make-decisions (S3): the planner cannot add a question |
| P11 | yes | every task has a scale need; every limit in `limits.md` and in the covered rules' sentences has a row in section 5, handled by a task whose scale names the number, or left out with a reason |
| P12 | yes | the feature exists, its depth is known (chosen or proposed), and its part holds the slice's rows |
| P13 | yes | every section 4 row says why, with a code quote found in its file or `see <book id>`, and the input that makes that code run (a record, a route or a test). Code read alone is not proof |
| P14 | yes | `size-first.json` exists; every row in its `moves` list has a why (`weigh.py --why`); an older file with no `moves` needs `range changed: <why>` in section 6 |
| P21 | yes | no section 2 item is marked `new` when `<work>/inventory.json` has an item of that kind with that name: it exists, so sync it and write its id |
| P18 | yes | a task that makes a new helper, function, hook or component, and a section 2 item marked `new`, says `searched: <pattern> in <folders>` |
| P22 | yes | a change reaches every user of what it changes, not only the users the book's rows name. Each automation whose own `writes` in `<work>/inventory.json` holds a section 2 object's table is a section 2 item too, or a task on that object says `writers: <id> no change, <why>`. A bare mention of the id does not count. An automation that only calls a writer writes through it, so P22 does not ask for it. Each code app task says `callers: <pattern> in <folders>`, the search it ran for every caller of the code it changes |
| P19 | yes | every number in a `none:` scale, a `left out:` reason or a section 4 why cites a reading `ev.<id>` in `<slice>/evidence/` (prove's `evidence` block, with `counts:` saying what it counted); for a cost, the reading counts what the operation reads, not what it returns; an overhead is a step's own time, not its total |
| P16 | yes | every row from `chg.md` and the decisions is in the book or added by `chg.md`; every decision `chg.md` names exists |
| P20 | yes | every rule the slice touches has an agreed row in `<book>/data/proofs.json`. A `draft` row, or a rule with no row, stops the step. Run the proofs step for the feature it names: the feature of the rule, or of the row's rules. A rule with an open question needs no row yet, and R04 reports it. A rule whose row the proofs step does not write for this slice now stops nothing, and R05 reports it: a rule of another feature that a `cases.md` row only cites in its source or reason, or a rule at a level its feature has not opened (an `edge` rule at depth `small`). Its agreed row, if it has one, still runs. A rule the book marks removed (`parse.is_removed`) is not one the slice touches, and needs no row. prove's `slice_proofs` makes this choice for every step that reads the slice's proofs |
| P15 | with `--final` | `tasks-review.md` says pass, by an agent that is not the planner, for this task count and range, with its `cost:`; in every round's file, a send-back line that rests on a number cites its reading |
| R01 | report | rules to build that no proof proves |
| R02 | report | depth only proposed |
| R03 | report | tasks that wait on a person's answer |
| R04 | report | rules that wait on an open question and so have no proof row yet |
| R05 | report | rules the slice touches whose row the proofs step does not write for it now, and why |

The planner fixes every blocking line, up to 5 rounds.
A slice whose `tasks.md` was made before P22 existed fails it when `check.py` runs again. The planner adds the `writers:` and `callers:` parts to the task cells, or a task for a writer that must change, and runs `weigh.py` and `check.py` again.

## Step 4. Fresh size check

**Only when the plan needs one** (`common.size_check_reasons`, 2 December 2026): a slice with risk (a door word or screen in `chg.md`, a one-way or screen row in `cases.md`) or more than 3 build items. A light slice of 1 to 3 build items is checked by `check.py` alone, and P15 passes with no `tasks-review.md`.

Start one size checker with `agents/size-checker.md`. It must be a new agent that wrote no task.
It writes `tasks-review.md`. On `send-back`, rename that file to `tasks-review-round-<n>.md` so the history stays; the planner fixes `tasks.md`, runs `weigh.py` and `check.py` again, and a **new** size checker reviews it. At most 2 rounds. After that, the faults go to the person.
Then run `python3 <plugin>/skills/plan-tasks/scripts/check.py <book> <slice-dir> --final`. It must exit 0.

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `check.py --final` exit code | 0 |
| rows to cover with no task (P02) | 0 |
| tasks with no row and no proof (P03) | 0 |
| tasks with no UnifyApps Headless agent for their layer (P04) | 0 |
| task count (P07) | inside the range |
| read limits with `todo` (P11) | 0 |

Also give the person:
- the range and the task count, and the first range if it changed, with why;
- the depth used, and whether the person chose it or it is only proposed;
- every task that waits on a `q.` id, one-way doors first;
- read limits left out as `out of slice`, with the slice they belong to.

## Who decides

- **Agents decide alone:** which rows need no build (with a source), the build items, how rows group into tasks, the agent for each layer, the order, which read limits are left out (with a reason), pass or send back.
- **The person decides:** the feature's depth; every task that changes stored data shape, deletes data, sends to real people, or changes what people part way through get (it names its `q.` id in `waits on`); faults still open after 2 size-check rounds.
- plan-tasks never builds, never edits the book, and never adds rows to `cases.md`. A missing row goes back to decide-cases.

## Rules for every agent

- Every task names its rows. A task that serves no row is not written.
- Never cut a task smaller than one row on one item to reach the range. Never widen the range by hand.
- Read the highest saved version of every automation before you say a row needs no build.
- Plain English. Short sentences. One idea per sentence.

## A fault only an earlier step can fix

The size checker writes `goes_to: <decide-cases | make-decisions | write-proofs>` in `tasks-review.md` when a fault is one the planner cannot fix (for example, a data move with no question uses both rounds). P15 then names the step. The slice goes back there, and the review rounds start again after it (LINE.md lesson 7).

## Which rows a decision brings

`start.py` pulls in every row a decision changes only when the decision is this slice's: its `slice:` key names the slice, or it answers one of the slice's questions. An old decision with no `slice:` key counts as the slice's when `chg.md` names it. A book decision that only shares a row with the slice brings none of its other rows, and nor does an older slice's decision that `chg.md` names because the change reuses it (pulling those in adds rows the slice does not own).

## Time and the skill version

`start.py`, `weigh.py` and `check.py` take under a minute. The planner: about 1 minute per row. The size checker: about 15 minutes; it writes `tasks-review.md` first, with its front matter and `verdict: started`. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/plan-tasks/scripts/<script>.py ...` (macOS has no `timeout`).
Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/tasks.md <slice-dir>/tasks-review.md`.

## Last step. What went wrong in this run

Do this before you hand on, every run (LINE.md, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill plan-tasks \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill plan-tasks`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.
improve-loop closes or files each line every night (LINE.md rule 9); it no longer holds the next slice.
