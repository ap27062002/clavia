---
name: hand-to-nebula
description: Use when a slice of the line has its tasks.md and its proofs agreed in the book's proofs.md, and the work must be handed to the UnifyApps Headless builder agents (objects, automations, code app or pages, UI tests). Writes nebula-brief.md in the slice folder - one brief per UnifyApps Headless agent call, in build order - and checks it before anything is sent to UnifyApps Headless.
user-invocable: false
---

# hand-to-nebula (line step S6)

This skill turns a slice's tasks into briefs that UnifyApps Headless's builder agents can build from.
One brief is one UnifyApps Headless agent call. Each brief says what to build, how to think about it, what to take care of, what not to touch, the proofs it must pass, and the read-back UnifyApps Headless must return.

In three sentences:
1. `draft.py` picks the UnifyApps Headless agent of each task, groups the tasks into briefs in build order, and copies in every book row and proof each brief must quote, word for word.
2. One brief-writer agent fills the parts a script cannot judge; a fresh brief-reviewer then tries to build each brief in its head and reports what a builder would get wrong.
3. `check.py` blocks until every task has one brief, every brief names its proofs, every quoted id is in the book, and no brief mixes frontend and backend agents.

`<plugin>` is the folder of the product-book plugin. The folders `<book>/`, `<work>/`, `<as-built>/`, `<backend>/`, `<frontend>/` and `<reference-docs>/` come from `product-book.json` in the app repo (`folders.*`, see `SETTINGS.md`). Paths in the table under "What is in this folder" are relative to this skill's folder.

## What it reuses

- **write-prd's book reader.** `<plugin>/skills/hand-to-nebula/scripts/common.py` imports `parse.py`, `ids.py` and `md.py` from `<plugin>/skills/write-prd/book/scripts/`. Rule text is read the way write-prd's answer pages read it: the sentence just above the rule block.
- **UnifyApps Headless's own task kinds and read-backs.** The agent for each kind, and the read each agent may use to prove its work, come from the UnifyApps Headless plugin (3.57.0): `skills/ua-change/references/task-kinds.md`. The agent of each entity kind lives in one place, `AGENT_OF_KIND` in plan-tasks' `scripts/common.py`; this skill imports it. If UnifyApps Headless changes them, change that table, and `KINDS_OF_AGENT` and `READS_OF_AGENT` in this skill's `scripts/common.py`.
- **UnifyApps Headless's builder report.** UnifyApps Headless builders already return `{"tasks":[{"id","status","readBack",...}]}`. This skill saves those reports and checks them. It invents no second report shape.
- **Agent cards in 8 parts**, and a fresh reviewer who wrote nothing, as in write-prd and scan-gaps.

One new thing: the **brief**. UnifyApps Headless's router writes its own builder messages from a UnifyApps Headless plan. A brief is what goes in before that: the book rules, ripple rows and part-way rows the build must keep, which a UnifyApps Headless plan does not hold.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/draft.py` | writes the first draft of `nebula-brief.md`, with `<fill: ...>` marks |
| `scripts/check.py` | checks `nebula-brief.md`; with `--results`, also the saved UnifyApps Headless reports |
| `scripts/common.py` | reads the book, tasks.md, the slice's proof rows, chg.md and the brief; holds the UnifyApps Headless facts. It imports the test agent rule (`test_agents`) and the slice's proofs (`slice_proofs`) through plan-tasks' `scripts/common.py`; it has no copy of its own |
| `scripts/test_check.py` | plants faults in a tiny fixture and fails unless each is caught |
| `scripts/fixtures/` | a one-thing billing book and one slice (`slice.invoice-void`) |
| `templates/nebula-brief.md` | the shape of the brief file |
| `templates/brief-review.md` | the shape of the reviewer's file |
| `agents/brief-writer.md` | card for the agent that fills the briefs |
| `agents/brief-reviewer.md` | card for the fresh agent that tries to break them |

## Inputs (in `<work>/slices/<slice-id>/`)

| File | Made by | What this skill reads from it |
|---|---|---|
| `tasks.md` | plan-tasks (S5) | the table with columns `id`, `task`, `side`, `entity`, `rows`, `proofs`, `needs`; also `agent` (a test task's agent) and `waits on` (the person's answers it waits for) when they are there |
| `<book>/proofs.md` | write-proofs (`/next-step`'s `proofs` step) | the slice's agreed rows (found by `slice_proofs`): each row's `expected`, quoted word for word |
| `chg.md` | check-today (S1) | rows the change adds or changes, in full, so their new text can be quoted |
| `cases.md` | decide-cases (S2) | ids only cases.md defines (other rows `<action>.k.<case>`, history rows `<action>~<history id>`); their text is the case's `answer: reason` |
| the proof rows' `oracle`, `setup` and `action` columns | write-proofs | which agent runs a test task (see "Which agent runs a test" below) |
| the book | write-prd | every id, and the text of each rule and row |

Also `<work>/tool-limits.md`, beside the slice folders. It is one lasting list of what a tool we do not own answers wrongly or leaves out. It has one table, `id | tool | wrong answer | date | do instead`. `tool` is a builder agent (`ua:automation-agent`) or a read one has (`inspect_workflow_run`, from `READS_OF_AGENT`). It lives across slices, so a limit found once is never found again at full cost. The file may be missing: then no brief carries a limit.

Column rules for `tasks.md`:
- `side` is `backend`, `frontend`, `test` or `move`. A task that needs both sides is two tasks. `draft.py` refuses it.
- A `move` task (a data move) gets its own brief, to fde-agent or automation-agent. The brief builds and saves the one-off and says "never run it". release-to-test (S7) runs it after the person's answer. H15 fails a move task whose report says it moved, updated or deleted rows.
- `entity` is `<kind>: <name>`. Kinds: object, record, env-variable, api, connector, governance, automation, ai-agent, dataset, metric, experiment (backend); code-app, app, page (frontend); test (test). A `|` in a name is written `\|`.
- `rows` are book ids (rules, ripple rows, part-way rows, screen text rows), ids `chg.md` adds, or ids `cases.md` defines.
- `needs` are task ids of this file, or `none`.

## Output

`nebula-brief.md` in the slice folder. Its shape is `templates/nebula-brief.md`:
- front matter with `slice: <slice-id>`;
- a build order table and a task map, under bold labels, not headings;
- a `Known hazards` table (`id | hazard | search`) when something is known to go wrong before the split. Every brief carries every hazard, not only the briefs whose files are thought to have it;
- in each brief's care table, one row per `tool-limits.md` row whose tool is the brief's agent or one of its reads. `draft.py` writes it: care = the limit id, for this build = `<wrong answer> Do instead: <do instead>`, source = `tool-limits.md, <date>`;
- **one `## brief.<n> · <title>` heading per UnifyApps Headless agent call.** Every `##` heading in the file is a brief, so review-pack can count calls;
- under each brief, a ```brief block (id, agent, side, wave, tasks, proofs, waits_on, and `questions` when a task waits on a person's answer) and six `###` sections, in this order: What to build, How to think about it, What to take care of, What not to touch, Proofs it must pass, Read-back evidence to return.

Also `brief-review.md` (the reviewer) and, after the build, `build/<brief-id>.json` (each UnifyApps Headless report as it came back).

### How tasks become briefs (draft.py, no judgement)

| Entity kind | UnifyApps Headless agent | Side |
|---|---|---|
| object, record, env-variable, api, connector, governance | ua:fde-agent | backend |
| automation | ua:automation-agent | backend |
| ai-agent, dataset, metric, experiment | ua:agent-builder | backend |
| code-app | ua:code-app-agent | frontend |
| app, page | ua:app-agent | frontend |
| test, the screen | ua:test-author-agent, UnifyApps Headless kind `test-scenario` | test |
| test, a test run | ua:automation-agent, UnifyApps Headless kind `test-run` | test |

#### Which agent runs a test

A test task goes to the `agent` its tasks.md row names. plan-tasks picked it and its P04 checked it. With no `agent` cell, draft.py picks by the same rule, from plan-tasks' `test_agents`. Split the proof's `oracle` cell on commas (write-proofs joins parts, as in `api, stored, screen`). Then:

1. Only a `screen` part, and a setup a person can make on the screen: `ua:test-author-agent`.
2. A `stored`, `api` or `run` part, or a setup or action that needs a backend call, the engine, a timer or a worker: `ua:automation-agent`, as a test run.
3. Both: two test tasks, one per agent, each naming the proof. Or one automation-agent task, when the screen part only reads a value the API also returns.

A UI test author cannot write rows, start a rebuild or put people part way through a flow. A proof that needs both agents and has no `agent` cell goes back to plan-tasks.

- A task waits one wave for every task of **another** agent it needs. Tasks of the same agent may share a wave and a brief, because one agent does its list in order.
- One brief per (wave, agent). A code app brief holds one app. A test brief holds one test task, because UnifyApps Headless starts one test-author-agent per scenario, and a test run proves one proof.
- A task's `waits on` cell (the `q.` ids of a person's answer) goes into its brief's `questions` key, with one line under "What to build": do not build it until the answer is in the book.
- Under "How to think about it", every row a task names is a `build` row. Every other ripple and part-way row of each action those rows belong to is added as a `keep` row: the build must not break it (P14).

The backend is the UnifyApps Headless solution folder `<backend>/`. If the frontend `<frontend>/` is a Code Builder code app (it has `src/data/bindings.ts` and `callables.ts`), frontend tasks go to `ua:code-app-agent`, never to `app-agent`.

## Step 1. Check the inputs are ready

- Every rule the slice touches has an agreed row in `<book>/proofs.md`. `draft.py` stops, and says "run the proofs step for the feature first", while a row is `draft` or a rule has no row. A rule that waits on an open question needs no row yet.
- Every decision `chg.md` names exists. A one-way door with no person's answer stops here.
- Run the code reader again if the inventory is older than the slice's `today.md`. A brief built on old code tells UnifyApps Headless wrong facts.

## Step 2. Draft

```
python3 <plugin>/skills/hand-to-nebula/scripts/draft.py <work>/slices/<slice-id> --book <book>
```

It prints the number of briefs, tasks and waves. If it refuses a task, send that task back to plan-tasks with the printed reason. Do not edit tasks.md here.

## Step 3. Fill the briefs

Start one brief-writer agent with `agents/brief-writer.md`. One agent owns the whole file, so no two agents write it at once.

```
Read <skill-folder>/agents/brief-writer.md and follow it exactly.
Also read <skill-folder>/templates/nebula-brief.md.
Book: <book>. Slice folder: <work>/slices/<slice-id>. Code roots: <from the inventory's sources>.
Fill every <fill: ...> mark in nebula-brief.md. Do not change any text in the book column or the proof column.
Write notes to <slice folder>/notes/brief-writer.md.
Return: briefs filled, cares that are not n/a, every task you think is split wrong, every fact you could not find in the code.
```

## Step 4. Check

```
python3 <plugin>/skills/hand-to-nebula/scripts/check.py <work>/slices/<slice-id> --book <book>
```

| Check | Blocks | What it asks |
|---|---|---|
| H01 | yes | every task is in exactly one brief |
| H02 | yes | every brief names at least one proof |
| H03 | yes | every proof a brief names is an agreed row of the book's proofs.md for this slice, and its `expected` is quoted word for word |
| H04 | yes | every proof of a task is in that task's brief; every task names a proof |
| H05 | yes | every id under "How to think about it" is in the book, chg.md or cases.md, and its text is quoted word for word |
| H06 | yes | every row a task names is in its brief as `build`; a task that builds an action (names it, or one of its own rows) brings every ripple and part-way row of it; a task that names only `<action>~<holder>` rows brings only the action's rows at those holders |
| H07 | yes | one agent per brief; every task's side is the brief's side, and one the agent takes (frontend-only work never goes to a backend agent; the automation agent also takes test briefs) |
| H08 | yes | each UnifyApps Headless kind is one the agent builds; no deploy, publish or code-publish (release-to-test does those) |
| H09 | yes | a brief comes in a later wave than every brief it needs, and `waits_on` names them |
| H10 | yes | the six cares are answered; a care that is not `n/a: <reason>` has a code quote or `see <book id>` |
| H11 | yes | every task has a read-back row, read with a tool its own agent has; a read-back made only of `deliver_steps` or `get_element` never says the proof passed, and never stands for a stored, api or run proof (`deliver_steps` is a write: it shows the test case is saved) |
| H12 | yes | shape: sections in order, every `##` is a brief, no blank cell, no fill mark, sentences under the thinking table |
| H13 | yes | one test task per test brief; one app per code app brief |
| H16 | yes | a test brief's agent is the one the tasks.md row names; a proof with a `stored`, `api` or `run` part, or a setup needing the engine, a timer or a worker, has a test brief for automation-agent; a proof with no screen part has none for test-author-agent. It reads the files itself and never calls `test_agents` (`<plugin>/skills/LINE.md`, lesson 9) |
| H17 | yes | every `q.` id a task waits on (tasks.md `waits on`) is in its brief's `questions` |
| H18 | yes | every brief carries every row of the file's `Known hazards` table as a care row: the hazard id, its text word for word, and `search: <the exact search>` |
| H19 | yes | every brief carries, word for word, each `tool-limits.md` row whose tool is its agent or one of that agent's reads |
| H14 | yes | the build order table and task map match the brief blocks |
| H15 | yes, with `--results` | every build task (side backend, frontend or move) has a saved UnifyApps Headless report, saved with our task id, with status ok, a read-back line and an answer for each known hazard (`hazards: {<id>: <what the search returned>}`); a move task's read-back never says rows were moved. Test tasks only with `--after-release` |
| R01 | report | agreed proof rows of the slice that no brief names (plan-tasks left them without a task) |
| R02 | report | backend briefs where every care is n/a |
| R03 | report | build rows whose book status is unknown or conflict |
| R04 | report | blocking review findings still open: status not `fixed`, `fixed by writer: <brief, row, what changed>` or `sent to <step>: <why>` |

Send each failure back to the brief-writer. Run again until the exit code is 0.

## Step 5. Fresh review

Start one brief-reviewer with `agents/brief-reviewer.md`. It must be a new agent that wrote no brief.
It writes `brief-review.md`. Each blocking finding goes back to the writer (or to plan-tasks, when the task is split wrong). Then run step 4 again.
When no round 2 runs, the writer closes each finding it fixed: status `fixed by writer: <brief, row, what changed>`. A finding that went back to an earlier step gets `sent to <step>: <why>`. Only a reviewer writes a bare `fixed`. R04 counts every other blocking row as open.
If round 1 has more than 1 blocking finding per 3 briefs, run round 2 with a new reviewer. At most 3 rounds. After round 3, open blocking findings go to the person with their evidence.

## Step 6. Hand over to UnifyApps Headless

This skill never calls the tenant itself. The main session sends the briefs, wave by wave.

**The order is fixed:**
1. Build briefs (side `backend` or `frontend`) go to UnifyApps Headless now. `check.py --results` must exit 0 for them.
2. release-to-test (S7) puts the build on the test tenant. It needs only the build reports.
3. Test briefs (side `test`) go to UnifyApps Headless after S7. Then run `check.py --results <build dir> --after-release`. It must exit 0 before prove (S8).

A builder may not deploy here, and a callable runs its deployed version. So a builder test-runs each changed automation on its own. A read-back that goes through a call from one automation to another (for example, a Task delete automation calling a new Task used by automation) waits for S7. The brief asks for it as a test brief, or S7 asks for it after the release; a build brief never asks for it.

Steps:

1. Open the UnifyApps Headless solution folder `<backend>/`. Load `ua:ua-change`.
2. For each brief of the wave (all briefs of one wave at once), give ua-change this text:
   ```
   Build brief <brief id> of <slice folder>/nebula-brief.md with <agent>, one UnifyApps Headless task per row of its "What to build" table.
   Copy into each task, word for word: its "done when", the brief's "How to think about it" table and sentences,
   "What to take care of", "What not to touch", its proofs, and its read-back row as the task's proof.
   Do not deploy or publish. Return each builder report as JSON.
   ```
3. Save each report as it came back to `<slice folder>/build/<brief id>.json`, with each entry's `id` set to our task id.
4. A test brief for `ua:test-author-agent` goes through `ua:app-test-author`, which starts one test-author-agent per scenario. A test brief for `ua:automation-agent` asks for a test run that makes the setup, does the action and reads the result against each row's `expected`. Send test briefs only after release-to-test (S7) has put the build on the test tenant.
5. When a wave of build briefs is back, run `check.py ... --results <slice folder>/build`. After the test briefs, add `--after-release`. A failed task goes back to its brief once with its error in `Last attempt`; a second failure goes to the person.

## Done

Report each line as a number.

| Measure | Must be |
|---|---|
| `python3 <plugin>/skills/hand-to-nebula/scripts/test_check.py` | passes |
| `check.py` exit code | 0 |
| tasks in tasks.md with a brief | 100% |
| briefs with at least one proof | 100% |
| fill marks left | 0 |
| build and move briefs the fresh reviewer built in its head | 100% |
| test briefs: read-back rows read / built in the head | 100% / at least 1 in 3, and every one with a stored, api or run proof |
| R04 blocking review findings open | 0 |
| after the build briefs: `check.py --results` exit code | 0 |
| after S7 and the test briefs: `check.py --results --after-release` exit code | 0 |

Also give the person: the build order (waves and agents), every care that is not n/a, every R03 row, and every `keep` row the reviewer thought a build could break.

## Who decides

- **Scripts decide:** the agent of each task, the waves, the grouping, which book rows and proofs each brief quotes, and "done".
- **Agents decide alone:** how each row reads for this build, the cares and their sources, what not to touch, the read-back line to ask for, and brief titles.
- **The person decides:** any deploy, publish or delete (UnifyApps Headless asks for their yes; release-to-test sends releases); any change to stored data shape, sends to real people, changes for people part way through, money, law, privacy or permissions that a brief turns out to need but no decision covers. Then stop and send it back to make-decisions (S3). Never write such a choice into a brief.

## Rules for every agent

- Never retype a book text or a proof. `draft.py` copies them. `check.py` compares them.
- A brief holds one side. Work that needs a backend change and a screen change is two briefs, the screen one waiting on the other.
- Every care line has a source. No source, no line: write `n/a: <reason>` instead.
- Read the highest saved version of every automation. The inventory names it.
- Plain English. Short sentences. One idea per sentence.

## Time and the skill version

`draft.py` and `check.py` take under a minute. Each UnifyApps Headless call: up to 15 minutes. The brief reviewer: about 2 minutes per brief; it writes `brief-review.md` first, with its front matter and `status: started`. If a script may hang: `perl -e 'alarm shift; exec @ARGV' 300 python3 <plugin>/skills/hand-to-nebula/scripts/<script>.py ...` (macOS has no `timeout`).
Before you hand on: `python3 <plugin>/skills/check-today/scripts/skill_version.py stamp <slice-dir>/nebula-brief.md <slice-dir>/brief-review.md`.

## Last step. What went wrong in this run

Do this before you hand on, every run (`<plugin>/skills/LINE.md`, "Skills learn from each run").
For each problem with **this skill** (not slice work), add one line with `skills_todo.py add` below, never by hand. It writes the one row shape in `<plugin>/skills/LINE.md` rule 8.

```
python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice <slice-id> --skill hand-to-nebula \
    --step "<step or card>" --what "<what went wrong, one line>" --fix "<smallest fix>"
```

If nothing went wrong, say so: `python3 <plugin>/skills/check-today/scripts/skills_todo.py none --work <work> --slice <slice-id> --skill hand-to-nebula`.
A skill problem is: a check that fired wrongly or missed a fault, a card that says two things, a file another step could not read, a step done by hand, a wait on a later step's result.
A wrong claim you fixed inside the slice is slice work, not a skill problem.

A tool we do not own that answered wrongly in this run (said it did work it did not do, warned about a correct edit, left out a detail a measurement needs) is neither. Add one row to `<work>/tool-limits.md`: the tool, the wrong or missing answer, today's date, and what to do instead. If the file is new, start it with the header `| id | tool | wrong answer | date | do instead |`. Then the next brief that uses the tool carries it (H19). Also file the cause against the tool's own tracker through `improve-loop` (`tool: <word>`).
The next slice cannot start (check-today W1) until each line is closed or filed as an issue (LINE.md rule 9).
