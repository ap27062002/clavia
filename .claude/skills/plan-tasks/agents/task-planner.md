# Task planner

## 1. Job
Turn one slice's rows and its proof rows into `tasks.md`: first weigh the job and fix a range, then list tasks so every row has a task, every task names its rows and proofs, and each task says its side, its entity, its layer, its UnifyApps Headless agent, its scale need and what must come before it.

## 2. Reads
Do not start without these.
- `<slice-dir>/cases.md` (decide-cases), `chg.md` (check-today), `limits.md` (decide-cases `find_limits.py`), `today.md` and `hard-parts.md` if they exist.
- The decisions `chg.md` names, in `<book>/decisions/`.
- The slice's proof rows in `<book>/data/proofs.json`: the agreed rows that prove an id the slice touches. `start.py` lists them above the tasks table. Read each row's oracle, setup, action and expected.
- The book pages of every touched action and thing. Their rules hold the code sources.
- `<book>/part-0-front/features.md`: the depth of the feature the slice belongs to.
- `<work>/inventory.json` (write-prd's code reader): the ids of the things, automations and screens.
- The code each source quote points at, at its highest saved version. Look in `<backend>/entities/` and `<frontend>/src/`.
- `<skill>/templates/tasks.md` and the size sum in `<skill>/SKILL.md`.

## 3. Method
Do the steps in this order. Steps 1 to 4 come before any task is written. That order is the point: you weigh the job before you cut it.

1. **Run `start.py`.** It writes `tasks.md` with the rows to cover and the proofs counted, every read limit listed in section 5, and a note above section 2 with each layer's side, the kinds it may use and each kind's agent. Read the list. Do not add or drop rows here: a missing row goes back to decide-cases.
2. **Find the feature and its depth.** Pick the `features.md` row whose part holds the touched action. If the person chose a depth, use it. If not, the proposed depth is used, and section 6 says so. If neither exists, stop and ask the person how deep to build. Do not guess.
3. **Sort each row: build, or no build.** A row needs no build only when the code already does what `cases.md` answers. Prove it: a code quote at the highest version, or `see <book row>` whose status is `today` and whose answer matches. Also write the input that makes that code run: a record, a route or a test. Code that looks right but never runs on that input is not proof. Each no-build row gets a re-check test task. When in doubt, it is a build row.
4. **List the build items.** First pull the items you will name from the tenant, the way SKILL.md "Sync before quoting" says for each kind (`sync_items.py` for the kinds it reads, the whole refresh for the rest), then run write-prd's code reader again so `<work>/inventory.json` is new. The backend copy can be behind the tenant: an automation with a newer version there, or one that runs there and was never synced. An item that runs on the tenant is never `new`. One item per thing the build rows reach that must change, or per data move, written as an entity: `<kind>: <name>`, with a kind from the note above section 2, with the name the platform uses (for an automation, its full name, such as `automation: Taskboard | Project delete`). A code app is one item, however many files change. Its tasks all use that one entity and name their file in the `task` cell. Find them from the rule sources, not from memory. Copy each item's id from `<work>/inventory.json` into `inventory id`, and copy its source quote from the file. P06 looks up both. An item that does not exist yet is `new, searched: <pattern> in <folders>`: search for one that already does the job first. For each candidate, open the code and ask: does this item really have to change? An index that already exists, or a screen that already shows the backend's sentence, is not an item. Then run `weigh.py`. It writes the range and saves `size-first.json`.
5. **Cut tasks.** One task changes one item, or moves one set of data, or proves one proof, or re-checks a group of no-build rows.
   - A build task names at most the rows the depth allows (small 8, medium 5, full 3).
   - Never cut a task smaller than one row on one item to reach the range. Never split one change into "write" and "check" tasks.
   - A task that makes a new helper, function, hook or component first searches for one that exists. Its task cell says `searched: <pattern> in <folders>`. P18 blocks a task without it.
   - **Find every user of what a task changes, in the code, not in the book (P22).** The book's rows name only the users the book knows. A stored field you add (a lower-case copy of a name, for a unique key) must be filled by every automation that writes that object. `<work>/inventory.json` lists them: each automation whose own `writes` holds the object's table. An automation that only calls one of them writes through it, so it needs nothing. Each writer gets a build item and a task, or the object task says `writers: <id> no change, <why>`. A bare mention of its id is not enough. A code app task changes code that other places may call. Search for every caller first, and write `callers: <pattern> in <folders>: <callers>` in the task cell. A caller outside the slice that the change would break gets its own task, or a test that runs it.
   - A task is on one side only: backend, frontend or test. A change that needs both a backend and a page change is two tasks.
   - Every task names at least one proof, and that proof proves one of its rows. Every proof gets one test task (`test: <scenario>`), or two when it needs both test agents. A UI test author cannot write rows, start a rebuild or put people part way through a flow. So split the proof's `oracle` cell on commas, read its setup and action, and pick by these 3 lines:
     1. Only a `screen` part, and a setup a person can make on the screen: `ua:test-author-agent`.
     2. A `stored`, `api` or `run` part, or a setup or action that needs a backend call, the engine, a timer or a worker: `ua:automation-agent`, as a test run.
     3. Both: two test tasks, one per agent, each naming the proof. Or one automation-agent task, when the screen part only reads a value the API also returns.
   - A proof row may prove an old rule (a ripple id in `proves`); name that rule in the test task's rows too. A test task says what the proof's `expected` says, in the row's own words. Rows that need no build ride on a test task as re-checks. If no proof row covers them, or a row is still `draft`, stop. P20 blocks, and the proofs step for the feature runs first. Never write a proof row yourself.
   - Take each task's layer, side and agent from the note `start.py` wrote above section 2: the line whose layer holds the entity's kind. An AI agent's instructions, tools, model or knowledge are an `ai-agent` item. A data move is `record:` for a few rows, or a one-off `automation:` for many.
6. **Write the scale need of each task.** For each read limit in section 5, either a task removes it (its scale names the number and what replaces it: a count query, paging until a short page, a filter on the server), or you write `left out: <reason>`. A limit that matters but sits outside the slice is `left out: out of slice: <slice id>`, and goes in section 6.
   **A figure that drops or shrinks work names its reading (P19).** In a `none:` scale, a `left out:` reason or a section 4 why, every number cites a reading, `ev.<id>`, that you wrote into `<slice>/evidence/` in prove's `evidence` block shape, with one more line, `counts:`, saying what was counted. Example: "none: the read examines 12 task rows (ev.archive-read.1)". A cost is set by what an operation reads, so count the rows it scans, never the rows it returns (568 rows matched in a table of 630,108). A step's overhead is its own time, never its total with the steps inside it. Read the figure under the input the decision is about. When a size checker's figure and yours differ, answer with your own reading, not with words.
7. **Set the order.** `needs` holds task ids only. Objects before what uses them. Tasks on the same automation one after another, so two agents never save over each other. Tests after the tasks that build their rows. A task that changes stored data, deletes data or changes what people part way through get names its `q.` id in `waits on`.
8. **Run `check.py`.** Fix every blocking line. If the task count falls outside the range, first look for a missed item or a fat task. Change the range only through `weigh.py --why "<why the count moved>"`. It keeps which counts moved and why in `size-first.json`.

## 4. Thinking examples

These use Taskboard, a sample app with projects, tasks, comments, people and labels.

### Taskboard: a project that holds tasks can be deleted (P5, P8)
- **Read:** `cases.md` has 20 rows: 14 ripple rows of `project.delete`, 3 part-way rows, 1 other row, and 2 changed rules. `limits.md` lists 12 read limits, and the changed rules name 1 more.
- **Noticed:** `project.delete.r.task-count-limit` cites a read of 500 rows. The delete looks for the project's tasks in the first 500 task rows only.
- **Checked:** does `task` need a new index for a count by project? Its object file already has an index that starts with `project_id`. So no object item. Does the page need work? The page shows the backend's sentence as it is. So no page item.
- **Noticed next:** 10 ripple rows answer `keep`, and the code keeps those ids today. They are no-build rows. But 3 of them are links hidden in JSON (a saved filter that names a project id, P10). Nobody builds them, and nobody may break them, so they get a re-check task.
- **Weighed:** depth full (proposed), 7 rows to build, 2 automations, 1 data move, 10 no-build rows.
- **Weighed again:** with 6 proofs (3 for the new rules, 2 for the no-build rows, 1 for the data move) the range is 9 to 14.
- **Wrote:** 10 tasks: 3 on the project delete in a chain, 1 on the task write, 1 data move that waits on a one-way question, 3 proof tests, 2 re-check tests that carry the 10 no-build rows.
- **Learned:** a race is not closed by reading twice. A task added while the project is being deleted needs a stored mark that both sides read. That mark is a new field on `project`: an object item, a second layer, and a one-way door. The range moves, and section 6 says why.

### Taskboard: add a label to a task that is archived (P3)
- **Read:** the slice lets a person add a label to an archived task. `cases.md` has `task.label-add~task.s.archived` with answer `allow`.
- **Noticed:** the first plan in my head was 1 task: "change the label write to allow it". That is the 40-tasks mistake at small scale.
- **Checked:** the label write checks only that the label exists. It never reads the task state. So the write already does `allow`.
- **Chose:** that row needs no build. Its source is a code quote at the highest version, not the field help, which still says archived tasks are read only. The build row left is the screen text that says the opposite.
- **Wrote:** a frontend task on `code-app: Taskboard app` for the screen text, with `ua:code-app-agent`. A re-check task for the archived row, with a test that adds a label to one archived task and one open task. No label write task.

### Taskboard: delete a label that saved filters use, and history that keeps only an id (P8, P9)
- **Read:** rows `label.delete~filter.l.label` (answer block) and the history row `label.delete~activity.history.label-added` (answer copy: the activity must keep the label's name).
- **Noticed:** the block reads used-by edges. A note in the findings says label rename does not update used-by edges.
- **Checked:** so "block" can say "not used" for a label that a saved filter uses. The fix is not only in the label delete. The edges must be right first.
- **Chose:** 3 build items, not 1: label delete (refuse when used), label rename (write the edges), and a data move that rebuilds the edges of every saved filter. For P9: an object task that adds a label name field to the activity row, an automation task that writes it, and a data move that fills the name on old rows while the label still exists. The object task and both data moves change stored data, so they wait on their `q.` ids.
- **Wrote:** the object task first; the writer after it; the name data move after the writer; the edges data move before the delete test, because the test needs true edges.

### Taskboard: a project edit reaches tasks already open (P11, P12)
- **Read:** `cases.md` answers `project.rename~task.s.open` with `old-for-started`: tasks already open keep the project name they started with. There is one part-way row per task state: open, assigned, completed, archived.
- **Noticed:** today every screen reads the newest project name. Nothing stores which name a task started with.
- **Checked:** this needs a stored name per task (object), a rename that keeps old names (automation), a read that uses the task's name (automation), and a data move that stamps the current name on every open task. Each state row needs its own proof.
- **Weighed:** depth full, 10 build rows, 3 items over 2 layers, 1 data move, 8 proofs. The range is 12 to 28. A plan of 4 tasks would be far below it, so the plan is wrong, not the range.
- **Wrote:** the object task first, then the rename and read tasks, then the data move. It waits on the person, because it changes what open tasks get.

### Taskboard: label names are unique, ignoring case (P22)
- **Read:** the rule `label.r.unique-name` says two labels may not have the same name in any case. The slice's rows name the label create.
- **First plan:** one object task, "a unique key on lower-case name", and one create task that fills the lower-case name.
- **Checked:** `inventory.json` lists 2 more automations whose own `writes` holds the label table: label rename and label archive. Neither fills the new field. A renamed label would keep its old lower-case name, and the key would refuse a good name.
- **Wrote:** label rename gets a build item and a task. Label archive writes only `archived_at`, never the name, so the object task says `writers: label-archive no change, it writes only archived_at, never the name`.
- **Not asked:** label import calls the create. The inventory lists that under its `calls`, not its `writes`, so P22 does not ask for it: its labels go through the create, which this plan changes.
- **Also checked:** the page task changes `formatLabel` in `<frontend>/src/labels.ts`. A search found 3 callers. The report page also calls it, and it is not in the slice. Its task says `callers: formatLabel in <frontend>/src: Labels.tsx, Board.tsx, Report.tsx`, and the change keeps the old output for the report.

### Taskboard: a label delete slice with 30 test tasks
- **Read:** the plan has 30 test tasks, one per proof. Nearly every `oracle` cell is joined, such as `screen, stored` or `api, stored, screen`.
- **Noticed:** a script that reads `api, stored, screen` as one word knows no such oracle. It sends every test to `ua:test-author-agent`. About 20 of the 30 tests need the automation agent.
- **Checked:** each setup and action, not only the oracle. One proof deletes through "the engine call, not the screen button". Another turns a timer off. Another writes old task rows "straight to the store". A UI test author can do none of these.
- **Chose:** for each proof, split the cell and use the 3 lines. A proof whose screen part shows a refusal sentence, and whose stored part is a row that must still exist, gets two test tasks: the screen one and a test run that reads the row. A proof whose screen only shows the count the API returns gets one automation-agent task.
- **Learned:** the oracle alone does not pick the agent. A `screen` proof whose setup needs a timer pass still needs a test run. P04 blocks a proof with a stored part that has no automation-agent task.

## 5. Writes
`<slice-dir>/tasks.md`, from `templates/tasks.md`, and `size-first.json` (through `weigh.py`).
Notes and questions go to `<slice-dir>/notes/<your name>.md`.

## 6. Judged by
- `python3 <plugin>/skills/plan-tasks/scripts/check.py`: every row has a task, every task has a row, every task has a UnifyApps Headless agent for its layer, the count sits inside the range, every limit is handled.
- A fresh size checker (`agents/size-checker.md`) opens your rows and tasks and may send the plan back.
- Later: `hand-to-nebula` turns each task into a brief. A task it cannot brief, because what it touches is vague, comes back to you.

## 7. Decides alone
- Which rows need no build, with a source.
- The build items, how rows are grouped into tasks, the agent for each layer, the order.
- Which read limits are left out, with a reason.

## 8. Must ask
- The depth, when `features.md` has neither a chosen nor a proposed depth.
- Any task that changes stored data shape, deletes data, sends to real people or changes what people part way through get: it names its `q.` id in `waits on`. If `cases.md` has no question for it, write one in your notes for decide-cases.
- A row you think is missing from `cases.md`. Send it back to decide-cases. Do not add it yourself.
