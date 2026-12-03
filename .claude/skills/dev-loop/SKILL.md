---
name: dev-loop
description: Use when a developer picks up one Atlas ticket in Dev Todo and must take it to Dev Review — a frontend PR in the frontend folder, a backend change through UnifyApps Headless, or both. Backend changes are tested by test rows a script runs (run_tests.py), UI changes in a real browser; the loop ends when the PR is open, and In QA tickets are picked up later in bulk (qa). Subcommands pick, build, test, review, qa, book-error, ask-pm, unblock, one per stage. A ticket that is 1-3 gaps, severity normal, no open PM question and no stored-data or part-way change takes the short path (pick -> build -> review -> test -> write-back, with no S2-S5 council; its tests are still the book's proof rows); anything bigger or riskier runs the full line (check-today through plan-tasks) before build starts.
---

# dev-loop

Folders in this file (`<book>/`, `<work>/`, `<backend>/`, `<frontend>/`) come from
`product-book.json`, as `<plugin>/SETTINGS.md` says. Run commands from the app repo root.
`<plugin>` is this plugin's folder.

Takes one Atlas ticket from Dev Todo to Dev Review. Subcommands, one per stage: `pick`, `build`,
`test`, `review`, then later and in bulk `qa`; `book-error` stops a ticket. Each stage has its own
check; a script count decides pass, never an agent's word (`<plugin>/skills/LINE.md` rule 3).

## Statuses

Every move between statuses, and the script or step that makes it, is in
[ticket-statuses.md](ticket-statuses.md).

| Atlas status | What happens |
|---|---|
| PM Todo | a PM answer is owed. `ask-pm` moves a ticket here from In Dev; `answer.py record` (pm-loop) moves it back to the same dev |
| Dev Blocked | a stage stopped on something it cannot fix and the PM cannot fix either. A ticket that needs the PM goes to PM Todo instead. `unblock` moves it back to In Dev once the reason is gone, and that stage runs again |
| In Dev | `build`: the change, plus its test rows in `tests/automations/<automation id>.json` for a backend change |
| Dev Testing | `test`: each kind of change the ticket holds is tested its own way (the table below) |
| Dev Review | `review`: the PR is open and reviewed. **The loop's work on this ticket ends here.** |
| after merge | each kind's "after merge" cell in the table below. A ticket of two kinds goes to **In QA** when either kind's cell says so |
| Done | `qa` passed every In QA check of the ticket's kinds, or a `ui`-only PR merged |

### How each kind of change is tested

This table is the one place that says which kind of change is tested how, before and after merge.
The Statuses table, the `test` stage, its "Judged by", the review's "After merge", `qa` and the skill's
own "Judged by" all point here. A ticket of two kinds runs both ways,
and both must pass. A kind is the `work` of a group in `batch.json`, and `pick.py`'s `WORK_KINDS`
lists them. A gap row of a kind with no row here is not placed: its ticket goes to `ungrouped` with the
kind named. So a new kind of change gets its row here first, and never quietly takes the test of the
kind nearest to it.

| kind | how it is known | `test` runs | judged by | after merge |
|---|---|---|---|---|
| `automation` | `work` in `batch.json` | `run_tests.py --mode draft --automation <id>`: every row of the automation, not only this ticket's | exit 0 (exit 2, nothing ran, is a fail) | **In QA** once deployed; `qa` runs `run_tests.py --mode deployed` |
| `new backend item` | `work` in `batch.json` | as `automation`. Before that, each row ran once on a planted wrong version and failed (`build`) | exit 0; a row never shown failing is "proved by code read", not a pass | as `automation` |
| `object` | `work` in `batch.json` | `run_tests.py --mode draft --ticket <key>`: the ticket's rows, which read the object | exit 0 | as `automation` |
| `ui` | `work` in `batch.json` | each book row with a `screen:` part, in a real browser | `check_ui_evidence.py --book <book> --slice-dir <dir>` exit 0 | **Done**: its browser check already ran in Dev Testing. In a ticket that goes to In QA, `qa` runs the ticket's screen check too, if "How to check it" names one |
| `ai agent` | the ticket's parent is the ticket in `atlas.ai_agent_parent` | the `agent-test` skill | `python3 <plugin>/skills/agent-test/scripts/check.py <slice-dir>` exit 0 | **In QA** once deployed; `qa` runs `agent-test` again on the deployed agent version, a different pinned model record from the draft's |

Why test rows and a script: an agent running tests by hand was the slowest and costliest part of a ticket (one trace:
57 test runs, 1.7M characters of run output re-read on every later turn). A test row is
written once and a script runs it in seconds, every time the automation changes again.

Why `ai agent` has its own way: its output is not the same each time. The same question can
produce different wording, a different number of tool calls or a different field choice, so a
pass or fail on exact output is either flaky or empty. `agent-test` checks what does not change:
the tools offered, the arguments they were called with, and the evidence shown. Everything else
in this skill is the same for it.

## The main thread only hands out work; scripts do the lookups

In the first measured batch the main thread was 37% of all tokens: it looked things up by hand
inside a day-long session, so each turn re-read about 448k tokens. Now (the rule: subagents,
not a separate `claude -p` process):
- **Scripts do every lookup.** `pick.py` writes `batch.json`, `sync_items.py` pulls only
  the batch's items, and `action_steps.py` cuts each brief down to one action's steps
 . The main thread reads `batch.json` and the agents' short reports, nothing bigger.
- **Agents do the work.** Test writers, builders and the reviewer are subagents, each briefed
  from its own group in `batch.json`.
- **A follow-up goes to a NEW agent** with a short brief (the finding, the automation, the
  version), not by resuming a long one: the resumed snippet builder ran at 260k tokens per turn.
- **`measure_run.py` checks it** at the end of every batch (`improve`): a main thread over 30% of
  the run is a slow-or-costly finding, and gets an issue.

### Scripts for a batch

| script | what it does | in which stage |
|---|---|---|
| `<plugin>/skills/dev-loop/scripts/pick.py --tickets <rows.json> --in-progress <rows.json> --filed <rows.json> --out batch.json` | groups the tickets' gap rows by the backend item a builder changes (`work`: `automation`, `object`, `new backend item` for one that does not exist yet, or `ui`), one group per item. Each group has the tickets, the rules with their book text, the gap rows (each with its own `work`, `target_says` and gap row id), the action values, the app's call shape and the existing test rows and setups. A ticket it cannot place goes in `ungrouped`, whole, with the reason. | `pick` |
| `<plugin>/skills/dev-loop/scripts/sync_items.py --only <kind:id>,...` (`automation:<id>`, `object:<name>`) | pulls only these items from the tenant (`entity read`), then runs `one_version.py --fix` and `repoint_quotes.py --fix`. Never `solution refresh` in a batch: it can pull hundreds of files, many of them other people's. The export holds only the deployed version, so an automation's line also names a saved version that is not deployed: "entities +0" then does not mean nothing was built. | `build`, before the briefs and after each save |
| `<plugin>/skills/dev-loop/scripts/backend_age.py` | the PR check: fails when the last committed whole refresh (`<backend>/.nebula/sync.json`) is older than `backend_copy.max_age_days`, did not finish, or failed on any item. A ticket's own commit never counts. Off with no limit set | every PR |
| `<plugin>/skills/dev-loop/scripts/action_steps.py <automation id> --action <value>` | prints only the steps one action uses: the common start, the gate, and its branch, with shared steps marked. 2.5k-7k characters instead of the whole 110k-540k export. Prints only when a gate or switch case names that value (EQUAL or IN); inside the branch it keeps both paths of every other test, so no step is missing. Exits 2 otherwise: an action handled only by an else branch, a value no gate names, or an automation with no input action field (most of them). On exit 2 the builder reads the automation with `open_workflow`, as before. | `build`, in each brief |
| `<plugin>/skills/dev-loop/scripts/check_pr_slice.py --body-file body.md --files-file files.txt` | the PR check's "slice path" job: a PR that changes code or test rows, or closes a gap row, names its slices, ticks short or full, and commits that path's files in each slice folder (the app's `.gitignore` must keep them). | CI, on every PR |
| `<plugin>/skills/dev-loop/scripts/write_short_slice.py --batch batch.json` | writes `chg.md` for each short-path slice in the batch, so write-back can read it. Writes no proof file: the tests are the book's rows. Never overwrites a file. | `pick`, after `pick.py` |
| `<plugin>/skills/dev-loop/scripts/check_ui_evidence.py --book <book> --slice-dir <dir>` (`--before-build` before the build) | reads the ticket's agreed rows from `<book>/data/proofs.json`. Refuses a row still `draft` and a rule with no agreed row. Also refuses a screen row with no run in `evidence.md`, and a run with no address or no text seen. A pass whose text does not hold the row's `screen:` part fails too, and so does a pass of a row that reads or writes stored data with no `backend call`, a failed call or OPTIONS alone. A row whose browser check could not run is `blocked` and exits 3; a result that is not pass, fail or blocked is refused. So does a state table with no answer on the page's selector and on first use, or a named state run only one way. `--done` is for the later re-check of a Done ticket, which may have no such table or column. | `build`, before it starts; `test`, after the browser check |
| `<plugin>/skills/prove/scripts/record_runs.py <book> <slice-dir> --results <work>/test-runs/latest/results.json --check` | the one done rule. Writes each row's runs (`<book>/data/runs.json`) and `test case` (`<book>/data/proofs.json`) from `evidence.md` and the test rows' results. Exits 0 only when every row of the ticket has a pass with evidence that exists. A `draft` row, or a rule with no row, also stops it. | `test`, last; batch step 5 |
| `<plugin>/skills/dev-loop/scripts/check_review.py --slice-dir <dir> --results <results.json> --thread <thread.txt> --changed <file> ...` | refuses a committed `evidence.md` with no result or one that disagrees with the newest run, a result stated only in the PR thread, two notes giving one row two results, a changed script with a home-folder default path, and code keyed on another package's own names (`other-package-names:`) with no test of the installed package. Also an `evidence.md` with no `first use` row, whatever the ticket changed, or one whose `first` or `second` names a run that does not exist or did not pass. Also a changed code file with no passing run of the real app (a unit test is none), and a `siblings:` search that finds a file the PR left alone with no reason. | `review`, before ready or merge |
| `<plugin>/skills/dev-loop/scripts/sync_atlas.py` (`plan-feature`, `ticket`, `comment`, `decision`, `audit`) | the one script that writes tickets (`<plugin>/skills/LINE.md` rule 16). `plan-feature` prints the tracker calls for one feature: the feature ticket, and one ticket per slice under it. Every slice ticket is filed this way. A slice whose rows name no feature is in no feature's plan. So `plan-feature` refuses while one exists, and names its rows (the list scan-gaps check R3 prints). Give each row a feature with scan-gaps, or pass `--no-feature-group "<name>"` to file them under one ticket by that name. A ticket's text keeps what a person wrote: see lead-loop's stage 2. `atlas_common.py` holds the tracker settings and the gaps reader it shares with pm-loop, lead-loop and doctor-prd. Tested by `test_sync_atlas.py` on `fixtures/sync-atlas/`. | lead-loop stage 2; every stage that files or moves a ticket |
| `<plugin>/skills/write-prd/book/scripts/check.py <book> --changed-since <ref>` | the book check on changed pages only (about 9 s); the full run is about 20 s and is still the rule before a PR. | `pick`, `review` |

## Test rows: `tests/automations/` and `scripts/run_tests.py`

Each backend automation has one test file, `tests/automations/<automation id>.json`; values shared
by every file (the test workspace, the test user) are in `tests/automations/_vars.json`. A row
names the book rule it checks, the calls to make, and what each answer must hold; the row shape is
in `run_tests.py`'s header. **The file only grows**: a row written for one ticket stays, so every
later change to that automation runs it again and an old fix cannot quietly break.

```
python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode draft --automation <id>     # Dev Testing: the saved, undeployed version
python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode deployed --automation <id>  # qa: what callers really get
python3 <plugin>/skills/dev-loop/scripts/run_tests.py --mode draft --ticket TB-12       # only one ticket's rows
```

- `draft` runs through UnifyApps Headless's own script tool (`tool-calls.mjs`, from `<backend>/`, after
  `/ua:privacy-check`); `deployed` through the app's endpoint with `<frontend>/.env.local`'s test
  sign-in. Both refuse anything that is not a test tenant.
- The agent reads the one-line-per-row table; every call and answer goes to
  `<work>/test-runs/latest/results.json` (not committed), read only to explain a failure.
- Rules for a row: every book rule the ticket touches gets at least one row; a row that makes a
  record names it `QA ${run} ...` and deletes it in `cleanup`; a row checks the answer's fields, never
  only `status: ok`; a refusal row checks the reason's words.
- A run that checked 0 rows exits 2 and never counts as a pass. So does a row of the wrong shape, such
  as `leaks` given as a string; the refusal names the row.
- **An automation no one calls** (a timer, an event) answers null, because its finishing step takes no
  output. A call step on it names the step that decides, `"answer_node": "<step name>"`, and the row
  checks that step's output. So a tick is tested by the script, not checked by hand.
- **Shared setups** (`tests/automations/_setups.json`): test data made the same way every time,
  for example `approved-email-template` or `landing-page-using-snippet` (`needs: sid`). A row uses
  `{"setup": "<name>"}`; the setup's saved values join the row and its cleanup runs after the
  row's. A test writer looks there first, and adds a setup when it works out a new way to make
  data, so the next writer does not learn it again (a test writer once spent 81
  turns on exactly this). Setups name their records with `${run}` and `${row}`, because rows run
  4 at a time.
  A setup checks the **records it promises** (a `read` step per record, with its fields). Of the
  call that makes them, it checks only that the call was accepted. Records some calls make are
  permanent, so the second run's creating call answers with a conflict per record, which is
  correct. A setup that checked `status: ok` and zero conflicts once failed 12 of 14 rows on
  its second run. Before a new setup is used, `run_tests.py --mode draft --check-setup <name>`
  runs it twice in a row and must exit 0.

**Thinking example (a first suite).** A "new project" rule says a new project starts with 3
default labels: To do, Doing and Done. A weak row checks `status: ok` and passes even when the
labels are wrong. The real row checks each label by position and that there are exactly 3, then
deletes the project. The duplicate-name row creates "QA <run> Same Name", then asks for
"qa <run> same name", and expects `status: invalid` with the word "name" in the reason, so a
case-blind name check is proved, not assumed.

`dev-loop` does not redo S1-S5 of `<plugin>/skills/LINE.md` when they already ran upstream (an earlier batch, or the PM
loop): if `tasks.md` and `nebula-brief.md` already exist in the slice folder,
`pick` reads them and skips straight to `build`. When they do not exist yet — the common case for
a ticket filed straight from a gap row — `pick` decides,
by script, whether this ticket takes the **short path** or the **full line**.

## Short path vs. full line (decided by script, not by feel)

`<plugin>/skills/dev-loop/scripts/size_slice.py` reads the ticket and its gap rows and answers one of two words:

- **short**, when all of these hold:
  1. the slice has 1 to 3 gap rows (from `<book>/data/gaps.json`, `status: confirmed`, this slice),
     or every row it holds is `dropped`: S1 runs first and may find a row was never a real gap, and
     then nothing is left to build,
  2. every one is `severity: normal` (not `high` or higher — read from the ticket's own Severity
     custom field, or the gap row if the ticket has none),
  3. no PM question is open for this slice (no `status: PM Todo` custom status, no
     unanswered `question` block on the slice's book pages),
  4. the change note (`chg.md`, which `pick` still writes — see below) touches no stored field
     shape, no send to a real person, and no one already-enrolled person's state — the same
     "door words" `make-decisions/scripts/common.py`'s `DOOR_WORDS` list uses. A text-only fix
     (a changed refusal message) always passes this; a field-shape or ripple change never does.
  5. no gap row is of kind `access` or `privacy`, whatever its severity,
  6. no automation the slice changes has 2 or more callers (automations or screen controls) in
     `<work>/inventory.json`.
- **full**, otherwise.

Rules 5 and 6 come from the 2026-11-03 UAT run. A workspace filter added to a shared email
automation (an `access` row marked `normal`) broke every save for 45 minutes. A refusal added to
the same automation for one caller broke another caller for 10 days. On the first app, rule 6
moves 171 of 467 short-sized slices to full, and rule 5 moves 22.

A short-path ticket still gets a `today.md` (what the code does now, with sources) — that is
non-negotiable, because a build must never start from a guess. It skips `cases.md`,
`hard-parts.md`, `decisions-review.md` and task sizing. Its tests are the agreed rows of
`<book>/data/proofs.json` that prove the ids in its `chg.md`, as for every ticket. A full-line ticket runs
every S1-S5 skill for real, in order, before `build` starts.

**Work follows risk inside the full line** (2 December 2026). A full-line slice is light when decide-cases'
`risk_of` finds no risk (no door word, screen or part-way row in `chg.md`; no gap row of a door severity; no delete, step kind or
personal history row in `cases.md`): S2 starts one code finder and no judge or review, S3 runs no reviewer when every pick is
two-way, and S5 runs no size checker for 1 to 3 build items. Rule 6 still sends a shared automation to the full
line, because that is where S2 asks the sibling question (its check C15): does each caller and sibling still
agree with the change on the same stored value?

**Nothing is built before S1 and S2 are done**, on either path. In LB-1028 the fix was deployed at minute 48,
before S1 and S2 ended, and the regression it made in a sibling stayed live on shared QA for 54.5 minutes.
Reproducing the bug on the tenant is fine; saving or deploying a change is not.

**Thinking example.** The ticket was "Name what really blocked a project delete, not always 'it has
tasks'": 1 gap row, severity normal, book already `decided` with no open question, and the fix is a
refusal string that never changes a stored field, never sends to a real person, never changes
anyone already enrolled. `size_slice.py` answers `short`. Contrast with "let people edit a
recurring task while it is running" (CLAUDE.md P3): that touches a part-way state (people already
inside) — one door word alone forces `full`, however small the ticket looks, because the
door-word list exists exactly to catch "this looks small but touches someone already inside."

## Subcommands

### `pick <ticket>`
- **Reads:** the Atlas ticket (`fetch_issue_details`); the slice's book pages; `<book>/data/gaps.json`
  for this slice; `tasks.md`/`nebula-brief.md` if they already exist.
- **Method:**
  1. Refuse if a PM question is open: ticket status `PM Todo`. `pick.py` refuses it too when an
     open one-way question blocks the slice's rules (a review finding left open is such a question:
     write-prd step 8), and when the slice reaches more than 10 book rules
     (`levels.py`): the ticket goes to `ungrouped` with the reason. State which one.
  2. Refuse if the book is not ready: run `check.py` on the book; refuse if any blocking count is
     not 0, or the slice's rules are not `decided` or `today` (an `unknown` rule with no answer
     blocks). CLAUDE.md "Nothing is built until the book is ready."
  3. Check the test app setup for the ticket's side (frontend: `<frontend>/.env` has `APP_AUTH_TOKEN`,
     not committed; backend: the UnifyApps Headless solution folder for this repo is bound — see Part 2 below).
  4. A ticket is Dev Todo work when `atlas_common.ticket_status_key` reads its status as `dev-todo`;
     an old status in `OLD_STATUS_KEYS` counts, so list by that key, never by one status name.
     Save the tickets' rows (`list_issues` with `fields: [customFields]`) to a JSON file and run `<plugin>/skills/dev-loop/scripts/pick.py --tickets <file> --out
     batch.json --in-progress <file> --filed <file>`, before any S1-S5 work, so no work is spent on a ticket that then leaves. After
     `batch_plan.py` (Batch mode, step 1) splits the tickets into batches, run `pick.py` again on
     each batch's own tickets: each batch gets its own `batch.json`, so a group never mixes
     tickets from two batches (a door ticket is always its own batch). Every
     later stage reads its group from `batch.json`; no agent looks up the automation, rule text,
     action value, call shape or test rows by hand. A ticket in `ungrouped` leaves the batch whole,
     with its reason, and stays in Dev Todo. `--in-progress` is required: a file of the Atlas rows, read the same way with
     `fields: [customFields]`, of every ticket In Dev, Dev Testing, Dev Blocked or Dev Review, whoever holds it, your
     other runs too (`[]` when there are none). Read it fresh for each call. A row read with no customFields stops `pick.py`.
     `--filed` is required too: the rows, read the same way, of every ticket of the team, whatever its status (the list
     this step already reads). A plain ticket whose edge ticket is on file holds main rows only, so `pick.py` must see an
     edge ticket that is In QA, Done or outside this batch. One read serves every `pick.py` call of a run.
     A ticket whose automation or object one of them holds is held back, naming that ticket, because two builders
     on one item at once collide, and one ticket's unfinished steps can stop the other's deploy. A UI row waits only
     on a ticket that holds that same row.
     **A ticket holds its backend items until In QA,** because its saved version may not be deployed before that.
     A blocked ticket that saved nothing gives them back by moving to Dev Todo.
     A batch with a `wait_for` starts only when those tickets have reached In QA.
     `batch.json`'s `in_progress_unknown` lists each ticket in progress that `pick.py` cannot fully read (filed by
     hand with no Book id, or a Book id no gap row has). Put them in the final report, and in every backend
     brief: a save conflict or a refused deploy may come from one of them.
     **Right after a batch's `pick.py`, assign each ticket left in it to the developer picking it up and
     move it to In Dev, before any more work.** In Dev is how every other run sees what this one builds.
     Each group's `work` says who builds it:
     - `automation`: a UnifyApps Headless automation builder changes that automation;
     - `object`: a UnifyApps Headless object builder (`ua:fde-agent`) changes that object;
     - `new backend item`: the automation or object does not exist yet; a UnifyApps Headless builder makes it;
     - `ui`: a frontend change in `<frontend>/`.
     A group may also hold a row with a frontend source (`is_ui`, `ui_tickets`): the same build
     stage makes that frontend change too, so no row is left without an owner.
  5. If `tasks.md` already exists: read it, confirm every row has a task naming a proof, done.
  6. Else, run `<plugin>/skills/dev-loop/scripts/size_slice.py <slice-id> --book <book> --chg <slice-dir>/chg.md --inventory <work>/inventory.json --out <slice-dir>/size.json` (always pass `--out`: the
     saved file is what `check_pick.py`'s P5 checks a plan's own `slice_kind` against, instead of
     trusting an agent's memory of what the script said). **short**: run `check-today` (S1) — write `today.md` and `chg.md`
     for real, through its own `check.py`, 0 blocking, then `write_short_slice.py` (see "Writes (short path)").
     Then start one code finder for all the batch's short slices together: decide-cases' `agents/hard-part-finder.md`,
     source `code`. It writes `finders/code.md` in each short slice folder (`status: done`, even with 0 rows).
     Every row goes into the batch's hazard list, so each build brief carries it and the builder answers it
     (edge-case line 6), and `review` blocks one left unanswered. The short path skips the other four finders,
     the cases grid, decisions and tasks, but not this one: in legal-brain PR #624 a short-sized slice hid
     the one bug that saved data onto the wrong document, and the code finder found its cause. **full**: run check-today through
     plan-tasks (S1-S5) for real, each through its own `check.py`, in order.
- **Writes:** `today.md`, `chg.md`, `size.json` (whenever step 6 runs size_slice.py; a full PR needs none); `finders/code.md` (short path); `cases.md`, `hard-parts.md`,
  `questions.md`, `tasks.md`, and a review file where the slice's risk needs one (full line only); Atlas assignee.
  The PR commits only `size_slice.FILES_BY_PATH`; the rest stays in the slice folder
  + status; `batch.json` (pick.py's own grouping, already saved as step 4's first action).
- **Judged by:** `check.py` of each line skill that ran, 0 blocking; `<plugin>/skills/dev-loop/scripts/check_pick.py` for the
  Atlas-side checks (assignee set, status is In Dev, no open PM question, and with `--size-json`/
  `--batch-json`: the plan's claimed sizing and grouping actually match what
  `size_slice.py` and `pick.py` really answered). P7 needs `--batch-plan <work>/batch-plan.json --ticket <key>`
  every time: the ticket is in exactly one batch of `batch_plan.py`'s saved output, on its own path.
  Run it before S2 starts, so a skipped batch plan stops the run at the start, not at the PR; no ticket that moved
  to In Dev is in `batch.json`'s `ungrouped`.
- **Decides alone:** short vs. full (a script decision, see above); which seeds to give
  `find_touched.py`.
- **Must ask:** never silently treat a `full`-shaped ticket as `short` — if `size_slice.py` and a
  reviewer disagree, `full` wins. A PM question always stops the stage; it is never answered here.
- **Stops on:** open PM question; book not ready; test app setup missing (see Part 2); a
  `tasks.md` row with no task; a ticket in `batch.json`'s `ungrouped` (that ticket only).

### `build <ticket>`
- **Reads:** `today.md`/`chg.md` (short path) or `tasks.md`/`nebula-brief.md` (full line); the ticket's agreed rows in `<book>/data/proofs.json`.
- **Method:**
  - **Every other use of what you change** (frontend and backend). A fix often goes only where the bug
    report pointed. Other controls or steps built on the same shared piece keep the bug. Before any edit,
    search for the shared piece the change touches: the function, the control, the field name, the old
    pattern the fix removes. Write each search in `evidence.md` as one line, `siblings: <regular expression>`.
    The line starts with `siblings:` in lower case, at the very start of the line. Any other line, like a
    sentence that starts "Siblings:", is only words.
    A full-line task's `callers:` search (plan-tasks P22) can be one of them. Fix every file it finds the
    same way, at the root, never a second copy of the same rule (CLAUDE.md P8; `copilot-fix`'s rule). A file the search finds
    that needs no change gets a row in `| sibling | why no change |`. `check_review.py` runs each search
    itself over the files git tracks in `<frontend>/` and `<backend>/`, so a file the search finds and no
    one answered is refused. Output that `.gitignore` leaves out (coverage, built files) is never read. A
    search stops after 20 s and is refused, so search for a plain name, not a repeat inside a repeat.
    Two kinds of changed file need no search: an image or a font (no text to find), and a package or lock
    file (`package.json`, `package-lock.json` and the like). A version bump changes no shared code, so the
    files that import the package need no change with it. Both still need a run (`test`, below).
    Once a fix reached only the operators the report named. Once a fix matched the field `due`,
    while a sibling control drew the same date box keyed on `dueDate`. Both shipped with the bug still live.
  - **Frontend task** (side touches `<frontend>/`): make the change in `<frontend>/`.
    Before you write a new helper, function, hook or component, search for one that already does the job
    (`grep -rn <pattern> <frontend>/src <backend>/`). Write the line `searched: <pattern> in <folders>`,
    and what it found, in the PR notes. A task in `tasks.md` that makes one already names its search (plan-tasks P18).
    **Code keyed on another package's own names** (its class names, data attributes, or markers
    found in its built files, not its public API) breaks with no error when that package changes,
    and then looks like a bug in the app. Such code carries one line
    `other-package-names: <package> <name> [<name> ...]`, and a test that reads the installed
    package (for example its files under `node_modules/`) and fails when any of those names is gone.
  - **Backend task:** hand to the UnifyApps Headless builder agent (`ua:automation-agent`,
    `ua:fde-agent` or `ua:app-agent`, by what the task touches), briefed from
    `nebula-brief.md` (full line) or directly from `today.md`'s claims and the ticket's book rows
    (short path). **Run every UnifyApps Headless command and builder agent with `<backend>/` as the working folder,
    never the repo root** — `<backend>/` is this repo's UnifyApps Headless solution root (it has `<backend>/.nebula`
    and its own guide in `<backend>/CLAUDE.md`); a worktree's own `<backend>/` copy is not
    automatically bound to a UnifyApps Headless session (its `.nebula/` cache is copied, but the CLI's session
    registry is keyed by exact folder path) — bind it once with
    `python3 <plugin>/scripts/nebula_cli.py` (Part 2: sign-in, "Backend") before any builder agent runs.
    A "UnifyApps Headless tools not available" error usually comes from running at the repo
    root, or from an unbound worktree `<backend>/`, not from UnifyApps Headless being unset up.
  - Short path: a builder agent edits the live automation/object/page directly, test-runs it
    against the bound tenant with a planted scenario matching the ticket's book rows, and reports the
    before/after diff and the test-run result — no deploy beyond what a normal save needs.
  - Full line: run `hand-to-nebula` (S6) then `release-to-test` (S7) unchanged.
  - Push the branch; open a **draft PR** with `.github/pull_request_template.md` filled: Book ids
    (the slice id and every rule id touched), "Found by the book, or missed?" (found — name the
    gap row), proofs linked (the ticket's rows in `<book>/data/proofs.json`, by id), and "Slice path"
    with one box ticked:
    ```
    ## Slice path
    - [ ] **short**: size_slice.py said short; S1 and the code finder ran (today.md, chg.md, size.json, finders/code.md)
    - [ ] **full**: S1 to S5 ran (today.md, chg.md, cases.md)
    ```
    Commit that path's files in each slice folder. The PR check (`check_pr_slice.py`, job "slice
    path") refuses a PR that changes code, test rows or gap rows and names no slice, ticks no path
    or two, ticks short where `size.json` says full, or lacks a file of the ticked path. The file
    list is `FILES_BY_PATH` in `size_slice.py`. Full on a short-sized slice is allowed; short on a
    full-sized one never is. A PR that changes nothing the book records, such as styling only, has
    no slice. Do not write it up as one: a person who read the whole diff merges past the check, and
    the check's message says so.
  - **Deploys follow UnifyApps Headless's own rules.** An automation change only reaches callers after a deploy. When to
    deploy and publish is decided by `ua-change` § Releases, run from `<backend>/` (see `<backend>/CLAUDE.md`).
    If a UnifyApps Headless builder agent refuses to deploy, stop and report; never deploy past its refusal from another agent.
  - **Sync only the batch's items.** Before the briefs, and after each save, run
    `python3 <plugin>/skills/dev-loop/scripts/sync_items.py --only automation:<id>,object:<name>,...` with
    the automations and objects of the groups in `batch.json`. It runs the two steps below itself.
  - **One file per backend item.** After any UnifyApps Headless sync or export, run
    `python3 <plugin>/skills/dev-loop/scripts/one_version.py --fix --no-repoint` from the repo root. A sync writes the new
    version beside the old one (`<id>_7.json` next to `<id>_8.json`); `--fix` deletes every older
    file and keeps the highest version. Then commit only the files of this ticket's items; leave
    other people's synced items for a separate backend sync PR. `backend_age.py` fails every PR
    when that PR has not happened for too long.
    **Why `--no-repoint` here and `--repoint` everywhere else.** `--fix` refuses to delete a file the
    book still quotes unless told what to do about those quotes. Outside a batch the answer is
    `--repoint`. Inside one it is not: `--repoint` would scope the move to every item `one_version`
    cleaned, which is all of `<backend>/entities`, not this batch's ids — exactly the widening that
    made two batches rewrite a shared page's citation to two different numbers. So a batch says
    `--no-repoint` and runs its own scoped repoint in the next step.
  - **Then move the book's quotes.** Deleting `<id>_7.json` breaks every book quote that cites it (one run broke 84). Run
    `python3 <plugin>/skills/dev-loop/scripts/repoint_quotes.py --fix --scope <the batch's item ids>` (or let `sync_items.py`
    do it): each quote moves to the newest file and its new line;
    a quote whose words are no longer in the code is listed as CHANGED and left for write-back or a person, never hidden.
    A moved quote keeps its words, but the sentence above it may be false now. The script writes each file it moved
    into to `<work>/source-changes.json`, and write-prd's `check.py` R50 lists the rows that quote one, biggest change
    first. Read each listed row's sentence against the new file in the batch's own items. Fix a false one, then add
    `{"row": <id>, "source": <file>}` to that file's `read` list.
  - **Test rows first, by a test writer that does not build.** Before any build
    agent starts, a separate agent (Sonnet) adds rows to `tests/automations/<automation id>.json`:
    at least one per book rule the ticket touches, plus one "still works" row. It runs them with
    `run_tests.py --mode draft`; **every gap row must FAIL on today's code** (that proves the gap is
    real) and the "still works" row must pass. A rule that cannot be driven from outside (a race
    between two calls) gets no fake row; it is named as "proved by code read". `run_tests.py`
    refuses a row marked `"concurrent": true` (exit 2): it runs a row's steps one after another,
    so a race row would pass without testing the race. Only then does the
    build agent start, one per automation, all automations in parallel. This once
    caught a build that its own builder called done: the row still failed.
    A new automation has no today's code to fail on. After its build, each row is run once
    against a planted wrong version (a draft with that rule's check taken out) and must FAIL
    there, then pass on the real draft. A row never shown failing is "proved by code read", not a pass.
  - **Book rows first, no new test file.** A ticket's tests are the agreed rows of `<book>/data/proofs.json`
    that prove the rules it touches. The same test writer reads them before the build. It writes no
    screen file and no proof file. `python3 <plugin>/skills/dev-loop/scripts/check_ui_evidence.py --book <book> --slice-dir <dir> --before-build`
    exits 0 before the build starts. Exit 1 means a row of the ticket is still `draft`, or a rule it
    touches has no agreed row. Then the ticket waits for the proofs step of its feature, and `build`
    does not start. A rule with status `unknown` waits on its open question, and `pick` has already
    refused it. A message built from per-item outcomes is three rows in the book (all ok, some failed,
    all failed), so each gets its own run. The states a screen must answer (normal, empty, error,
    deleted-item, and long-content) are write-proofs' checks P25 and P28 on the proofs page, so nothing here checks them.
  - **Every build brief carries only the steps it needs.** For each action the group touches, paste
    the output of `<plugin>/skills/dev-loop/scripts/action_steps.py <automation id> --action <value>`, plus the group's
    rules, gap rows and call shape from `batch.json`. Paste the batch's hazard list into EVERY brief, not only the
    briefs whose files you think have it. The hazard list is everything known to go wrong before the split, each
    with the exact search that finds it (`grep -rn "limit: 100" <frontend>/src`). A full-line ticket's
    `nebula-brief.md` holds it as its `Known hazards` table, and hand-to-nebula's H18 checks every brief carries it.
    Also paste every row of `<work>/tool-limits.md` whose tool the brief's builder uses (the lasting list of
    tool limits, hand-to-nebula's "Inputs"). In `nebula-brief.md`, draft.py writes those rows and H19 checks them.
    If the script exits 2 for an action, the brief
    says so, and the builder reads that automation with `open_workflow` itself. The main thread
    never reads an automation. A gap row whose own `work` is `ui` inside a backend group was seen in
    `<frontend>/` code, but its fix may need the backend too (a save the server must refuse). It goes to
    BOTH: the UnifyApps Headless builder (backend part) and a frontend agent (the `<frontend>/` part), each told the
    other has it.
  - **Every build brief carries the edge-case checklist** (a fresh review once found 5
    blocking faults the builders' own runs passed). The builder answers each line in its report:
    1. *Revert paths*: if the change can undo a write (a second check, a race guard), does every
       record it touched go back to exactly its old value, and does nothing run after the revert?
    2. *Every state*: each state the book lists for the thing (for example `approved` and
       `approved_with_draft`), not only the common one.
    3. *Check order*: if the change adds a refusal, where it sits among the existing ones, and
       which refusal the book says wins when two apply.
    4. *Empty and top level*: a missing optional input, a move to the top level, an empty list.
       A guard keyed on an id says what it does before that id exists (the first message, the first
       record), and one test case runs it then. A chat's first message was once cancelled for a week,
       because the guard was only ever tested on a later message.
    5. *What it must not change*: the paths the brief did not name still behave as before. List every
       `keep_near` line of the group's gap rows (a guard, early return or why-comment near the quoted line)
       and say it is still there.
    6. *Known hazards*: for each hazard in the list, run its search and say what it returned in your files.
       "Not in my files" is an answer only with the search output behind it.
    7. *Other readers*: if you changed a list, a constant or what a function returns, search for every
       other place that reads it. Say what each one does now. The search is a `siblings:` line (above). A field list once grew for the picker, but
       the auto-match next to it still read the old list, so 2 of 3 columns opened unmapped.
    8. *Test data*: for each stored field your change reads, name the writer (the automation or
       app call) that writes it, with the search that found it. Make your test data by calling
       that writer, never by setting the field directly. If no writer writes the field, stop and
       report it: that is the finding, and the task does not go on. A builder once set a
       task's `reminder_status` by hand; no writer ever writes it (the read joins it in), so 10
       test runs passed and the live screen answered zero.
    9. *Every member*: if the change does the same job for each member of a set (each table a
       delete clears, each type of record a step reads), keep the members in one list and loop
       over it. Never write one call or one fixed key per member. What differs per member (the
       field that holds its value) is a cell of that list, not an `if` or a fixed name. Check the
       list against the book's own list (its kind table or its links table), and name any member
       the book has and the list lacks. If one call can take fewer records than there may be,
       loop until none are left. A delete once cleared 3 history tables with 3 calls, so a 4th
       table would be skipped with no error. A step once blanked a value by one fixed key, so a
       new type that keeps it under another name would never be blanked.
  - **One builder per automation at a time, and re-open before save.** Two builds of
    Project CRUD from different versions both saved; the later one silently dropped the other's
    deployed fix. Inside a batch, `pick.py` makes one group per automation,
    and one group gets one builder. Between batches of one run, `batch_plan.py`'s `wait_for` puts them in
    order. Across runs and people, `pick.py --in-progress` holds back a ticket whose
    item another ticket holds. The real fix is UnifyApps Headless issue #389 (refuse a save made
    from an old version). Every build
    brief says: just before `compile_and_save_workflow`, run
    `open_workflow` again; if the saved version is newer than the one you started from, stop and
    re-apply your change on top of it. If a deploy is refused for a step this ticket did not change, stop.
    Name that step in the report, and do not fix or guess at another ticket's work.
  - **Test writers copy the app's own call.** A test row calls an automation with the input shape
    the app sends (`<frontend>/src/data/*.ts`), never a guessed one: once a row sent
    `page_snippet_ids` where the app sends `body.page_snippet_refs`, and cost a builder round.
  - **Builders test only on records they create.** A build agent's own test run writes only to
    records it made in this task, named "QA ...", and removes them. Once 3 builders
    acted on existing records (a delete tried on a built-in template, a snippet unapproved, a
    template moved). Say it in every build brief. UnifyApps Headless has the same rule.
  - **The build agent cannot run `run_tests.py`** (UnifyApps Headless's guard blocks a builder from scripts
    that call the tenant). The main session runs it after each build reports.
  - **Review the draft, then deploy.** The fresh review (`review`)
    runs on the saved draft, before any deploy. Only when the rows pass AND the review has no
    blocking finding is the builder told to deploy. Once the review came after the
    deploy, so 2 automations were built and deployed twice.
- **Writes:** the code change; for backend, the exported automation code under `<backend>/entities/`
  (committed, per `<backend>/CLAUDE.md` being "committed in full"), one file per item; the test rows;
  the draft PR.
- **Judged by:** a script diff of changed files against the task's own file list (full line) or
  against `today.md`'s "Code read" table (short path) — any file outside that list fails the
  stage; for backend, the builder agent's own test-run result, read back, not claimed; and
  `one_version.py` (no `--fix`) exits 0 — any item with two export files, or an export file that is not valid JSON or holds a git conflict marker, fails the stage.
- **Decides alone:** the exact wording of a two-way-door text fix (no stored data, no send, no
  door word) — this is a two-way door, an agent may pick it, as long as it matches the book rule's
  intent and does not regress an unrelated case (see the short-path example above).
- **Must ask:** any one-way door found mid-build goes to `book-error`, never decided here. So does any
  rule the book and the decisions do not name: a new cap, quota, threshold, approval step, timeout,
  default value or filter. Never add one because it seems safe.
- **Stops on:** a build brief whose task names no proof; release aimed at a live/shared tenant
  (hard refusal, `ua-safety`'s production-tenant check); a UnifyApps Headless tool refusing (privacy
  check, folder not bound, no tenant) — stage stops, ticket -> Dev Blocked, never worked around.
  Rows not agreed (`check_ui_evidence.py --before-build` exits 1) also stop it. The ticket waits for the proofs step.

### `test <ticket>` — Atlas status Dev Testing
- **Reads:** the ticket's side (backend, UI or both); its test rows; the ticket's agreed rows in
  `<book>/data/proofs.json` (the Atlas "How to check it" steps point to them; the stage runs the rows).
- **Method:** for each kind of change the ticket holds (its groups' `work` in `batch.json`, and `ai agent`
  when its parent is the ticket in `atlas.ai_agent_parent`), run that kind's row of "How each kind of change is tested". The notes below say how to
  run each way well; they never decide which way a kind gets.
  - **Backend kinds:** all rows of each changed automation run, not only this ticket's, so an older rule
    this change broke shows up here. Any FAIL or ERROR goes back to `build`, same branch.
  - **`ui`:** first run `run_tests.py --check-sign-in`; exit 2 stops the stage with its named
    reason (Part 2). It also confirms the target host is the test tenant, never production. Sign the
    browser in with `sign_in_browser.py` (Part 2). Then run
    each book row that has a `screen:` part for real in a browser (Claude in Chrome or Chrome DevTools MCP).
    The book holds no URL. The test author turns the `screen.` id in the row's action into a start
    address (the book's screens page, or opening the app once), and writes it in `evidence.md`.
    No address means stop and say so; never explore by clicking.
    - Make the row's own setup through the app before the run, as its setup cell says. Never run a row
      on another record you already have: a run on a stand-in is not that row's run, so it is not a pass.
      Only a row whose setup says `needs a second test user`, or that would write for good to shared data,
      stays blocked, with that reason.
    - Run each screen row against the live backend, never with mock or demo data on. A mock run shows a
      control the live app may hide. So a pass of a row that reads or writes stored data copies one call
      the page made during the run from the browser's network list (a fetch, XHR or WebSocket) into
      `backend call`, like `GET /api/labels 200`. `check_ui_evidence.py` refuses a pass with none, a 4xx
      or 5xx call, and an OPTIONS call alone. Any other row writes `-` or `none: <reason>`. A mock that
      runs in the browser (like MSW) still shows fetch rows, so the call proves live data only when it
      reaches the app's real backend host: check the host. On live data, a control
      a mock branch still hides is missing from `seen`, so its row fails. A mock branch in the code itself
      is a scan-gaps row, `seed:hazard-mock-gate@...`.
    - Set the window to a desktop width before the first read; a narrow window hides side panes.
    - Read the page text for the expected value; do not click to find your way. Click only the
      one control the row must open.
    - **Switch the page's selector.** A run sees only the state it started in. If the page has a control
      that picks what a changed read shows (a workspace, an account, a filter the page sets), switch it
      to a different value and check every read the change touches again. That includes reopening a
      saved item made under the other value. A read tied to a fixed value once passed its check and
      shipped; a person found it by switching workspace, and then 2 more such reads the same way.
    - **Run the first use.** If the change reads a key that can be empty (an id from the last request,
      the first record), run it once before that key exists, and once after.
    Screenshots go to the Atlas ticket, never git.
    - **A browser check that cannot run here is blocked.** The browser, the dev server or the sign-in will
      not start: write the row with result `blocked` and the reason in `seen` (`cannot start: <why>`). Never
      skip the row and never record a pass. `check_ui_evidence.py` then exits 3: the ticket goes to **Dev
      Blocked** with that reason, and review refuses the PR until the row runs.
  - **A backend guard keyed on an id** has no browser run, so it gets two test rows: one that calls it before
    that id exists, and one after. Name both in `evidence.md`'s `first use` row, as `row <id>`.
  - **`ai agent`:** the agent is not an automation with test rows, and its answers cannot be compared
    word for word. `agent-test` writes its results in the shape `prove` already uses, so `evidence.md`
    and `write-back` read them unchanged.
  - Write `<work>/slices/<slice-id>/evidence.md`: the `run_tests.py` table lines and, for UI, one
    table `| row | address | expected | seen | backend call | result | attachment |` with a line per screen row.
    `row` is the proof id from the book. `seen` is the text the page showed, copied from the page
    text, word for word. When a Test Studio case ran the row, add its id in a last column, `test case`.
    Every ticket also adds a state table, `| state | what | first | second | seen | result |`, with at
    least one row for `first use`, and a UI change one for `selector` too. `first` and `second` are the two
    runs, and each must exist: `row <id>` for a test row, a case id from `suites.md` for an AI agent (the first
    message of a new conversation and a later one), and words only for a browser run. An AI agent ticket needs
    no result lines here: `check_review.py` reads `agent-test-results.md`. A state
    that does not apply says why: `none: <why>` in `what`.
  - **Every changed file runs in the real app.** A unit test feeds the changed code input its author typed.
    The real control may change that input first, and the real store may refuse what comes out. A parser
    once passed its unit tests while the real one-line input turned line breaks into spaces before the
    parser saw them. A save once passed its unit test while the store's schema refused the new key it
    added. So `evidence.md` has a table `| changed file | goes through | run |`, one row for each code file
    the PR changes in `<frontend>/` or `<backend>/` (test files left out). `run` is a screen row with a
    pass, a test row with a pass in the newest run (`row <id>`), or a case of `suites.md` whose check passed
    in agent-test's last round. `goes through`
    names the real control that fed the change and the real store that kept what it made, on every row. A
    file no run can reach writes `none: <why>` in `run`, and the why has at least 4 words. A changed image,
    font, package file or lock file needs its row too: the run shows the app still works with it. A unit
    test can still run beside these, but it is never the `run`.
- **Writes:** `evidence.md` (and, through `record_runs.py`, the `last run` and `test case` cells of the ticket's rows); Atlas status -> **Dev Testing** while it runs.
- **Judged by:** the "judged by" cell of each kind the ticket holds, in "How each kind of change is
  tested". What those checks refuse: `check_ui_evidence.py` wants every screen row to have a run with
  its start address and the text seen, and a pass whose seen text does not hold the row's `screen:`
  part is a FAIL. A state table with no row for a state, or a named state run only one way, is a FAIL
  too. A fresh reviewer checks each `none:` against the page and the diff. `agent-test`'s check.py
  re-reads the evidence rather than trusting the results file, and its A07 and A13 are the agent
  equivalents of the exit-2 rule above: A07 fails a pass recorded against an empty result (an agent
  offered no tools answers every question with no tool call, so every "it did not do the forbidden
  thing" assertion passes), and A13 fails an assertion made on the agent's own prose instead of its
  trace. A13 is this skill's own `check_evidence.py` rule, reused rather than re-derived;
  `<plugin>/skills/dev-loop/scripts/check_write_sites.py --slice-dir <dir> --tests tests/automations` exit 0 -- when
  `hard-parts.md` names several places one value is written (`becomes: sites: <a>, <b>, ...`),
  a suite asserting only one of them is not done, however green `run_tests.py` is. Last, and the one
  done rule: `python3 <plugin>/skills/prove/scripts/record_runs.py <book> <slice-dir> --results <work>/test-runs/latest/results.json --check`
  exits 0. It writes each row's runs and `test case` in `<book>/data/runs.json` and `<book>/data/proofs.json`; commit that change
  with the PR. This stage never edits a book row itself.
- **Must ask:** a step that would send a real email or touch a real person's data stops and asks.
- **Stops on:** any row failing; any row blocked (exit 3, Dev Blocked); the host resolving to production; no sign-in (Part 2).

### `review <ticket>` — Atlas status Dev Review; the loop's work ends here
- **Reads:** the PR diff; `today.md`'s claims (short path) or `tasks.md` (full line); the book
  rule(s) the PR claims to serve; the test rows it added.
- **Method:** a **fresh** agent (did not write the code) reviews the diff and the new test rows
  against the book rule for correctness and scope: a row that checks only `status: ok`, or misses a
  touched rule, is a blocking finding. So is a diff that removes a line a gap row's `keep_near` names
  (in `batch.json`), and a builder report that does not answer each edge-case line, hazards included.
  A report whose test data set a stored field directly, instead of calling its writer, is blocking too.
  So is code that does one job for each member of a set by naming each member in its own call or
  by one fixed key, where the checklist's *Every member* line asks for one list it loops over.
  So is a `none:` in `evidence.md`'s state table that the page, the diff or the test rows contradict: a script can see
  that the answer is there, but only a reader can see that it is true.
  The same holds for the two tables `check_review.py` reads, and these parts no script checks, so they
  are the reviewer's. The script checks only that some passing run exists for each changed file, not that
  the run went through it. And the agent picks each `siblings:` search, so the script cannot tell a wrong
  one. A `changed file` row whose run does not start at the real control that feeds the
  change, with the input a person really gives it (a pasted column, a long name), is blocking. So is one
  whose run never saves through the real store and reads it back, when the change makes or changes what
  is saved. So is a `none:` in its `run` that the diff or the test rows contradict: a file a screen or a
  test row does reach. A `siblings:` search that does not name the shared piece the diff changes is blocking, and so
  is a `why no change` the code contradicts.
  **Words must match the code.** A test title, a PR description or a code comment that says how the
  app behaves is a claim. A PR once said a page turn dims the rows, but the branch ran only while a
  flag was true that is always false at that moment, and the comment beside it said the same wrong
  thing. A test "rewrite" once changed only its title, and its checks still tested the old limit.
  So for each claim the reviewer:
  1. finds the `file:line` that decides it. A claim with no such line is blocking.
  2. checks that line's condition can be true for the input the claim describes. A branch the
     claim's own input can never reach is blocking.
  3. for a test the PR calls rewritten or fixed, checks the diff changed its checks (expected values,
     pass or fail lines), not only its title or a note. A title-only rewrite is blocking.
  4. reads each comment beside a branch against the branch. A comment that says the opposite is blocking.
  The review comment lists each claim with its `file:line`.
  The reviewer also writes `<slice-dir>/rules-in-code.md`: one row `| code | what it does | source |` for each
  rule the diff makes the app follow. A rule is anything the app now refuses, limits, waits for, fills in or
  hides: a cap, a quota, a threshold, an approval step, a timeout, a default value, a filter, a check that
  blocks. `source` is the book id or the decision id that asks for it. A diff with no rule writes
  `None: <why>`. Then run `python3 <plugin>/skills/dev-loop/scripts/check_rule_sources.py --rules <slice-dir>/rules-in-code.md`.
  A rule with no source is blocking: no person asked for it. It goes back to `build` to be taken out, or to
  `book-error` when it may be right, so a person decides it. A limit that only an agent's decision backs
  is blocking too. A thing or action id is not a source, because it names no rule. Runs the frontend's own test and lint commands when `<frontend>/` changed
  (read from `<frontend>/package.json`, never guessed). **When one of them fails, compare with the
  merge base, read now.** Run the same command on the merge base (`git merge-base origin/<main> HEAD`,
  checked out in a separate worktree) in the same session. Sort both lists of errors and diff them.
  Only an error the branch adds is a blocking finding. Never compare against an error count from a
  note or an earlier run: one review was told the main branch had 49 errors when it had 50.
  Checks CI (`gh pr checks`). Then, before
  ready or merge, save the PR thread (`gh pr view <n> --comments > <work>/pr-thread.txt`, not
  committed) and run
  `python3 <plugin>/skills/dev-loop/scripts/check_review.py --slice-dir <each ticket's slice dir> --results <work>/test-runs/latest/results.json --thread <work>/pr-thread.txt --changed <each file in gh pr diff --name-only>`.
  It fails a PR that changes the frontend folder with no browser run in any `evidence.md`, and any screen row still `blocked`;
  a committed `evidence.md` with no result, or one that disagrees with the newest run, or one with no `first use` row, or a `first use` row naming a run no result holds;
  a result the thread states that no committed note states (copy it into `evidence.md`); two
  notes giving one row two results (keep one standing per row); a changed script whose
  default path is in the home folder; and an `other-package-names:` line with no test that reads
  the installed package and names each name. It also fails a code file the PR changes in `<frontend>/` or
  `<backend>/` with no `changed file` row, or whose run is not a screen row, test row or agent case that
  passed (a unit test is none of these), or a `none:` with a why under 4 words. And it runs each
  `siblings:` search: a search that finds none of the changed files, a changed file no search finds, a
  file a search finds that the PR left alone with no `why no change` row, and a search that runs over
  20 s all fail. A slice that reached review before these checks fails them when review
  runs again. It goes back to `test` for the run and to `build` for the search. The reviewer also treats code that matches another
  package's own names with no `other-package-names:` line as blocking. A correction written only in prose in the thread is the
  reviewer's to carry into the files. On no blocking finding: mark the PR ready, run `write-back` (S9) for the slice, comment on Atlas with the PR link
  and `evidence.md`, and move the ticket to **Dev Review**. A ticket here still holds its backend items, so
  no other ticket builds on a draft that is not deployed (`pick.py --in-progress`).
- **Gap rows close when the PR opens, as "fixed, not yet verified".**
  `write-back` drops each gap row this PR fixes with the reason `fixed in PR #<n>, not yet
  verified on the deployed version`, so no picker offers it again. It also drops every OTHER
  confirmed row whose rule the new test rows now prove, whichever slice owns it: one
  ticket's rows can already be fixed by another ticket's run, which never closed them.
  If `qa` later fails a row, it puts the gap row back to `confirmed` with the failing row named.
  Go through every row in the batch's `gaps` lists in `batch.json`, screen-text rows included,
  and close each one this PR fixed. A delete-confirm row (`seed:...`, a
  frontend fix) was once fixed but stayed open after the PR merged, because nobody went through the
  full list. A row the PR did not fix stays `confirmed` and gets its own new Atlas ticket (same
  Book id, linked to the old one, named in the PR body), so the old ticket can still reach Done
  with all of its own rows closed (CLAUDE.md: Done means the gap rows are closed).
- **Writes:** a PR review comment; `rules-in-code.md`; `write-back`'s book changes; Atlas comment + status.
- **Judged by:** zero blocking findings from the fresh reviewer; `check_review.py` and
  `check_rule_sources.py` exit 0; CI green on the current head.
- **Must ask:** a blocking finding routes back to `build`, never silently fixed by the reviewer.
- **After merge** (a person merges): the ticket moves as each kind's "after merge" cell of "How each
  kind of change is tested" says. A move to **In QA** waits until the change is deployed, because this
  move is what lets the next ticket build on its items. `sync_items.py`'s line for each item must name
  no saved version that is not deployed.

### `qa` — bulk, for tickets in In QA
- **Reads:** every In QA ticket of the team (or a module: `qa --module <name>`); their test rows.
- **Method:** each kind's "after merge" cell of "How each kind of change is tested". Once per run,
  not per ticket: `run_tests.py --mode deployed` for every automation those tickets touched, in one
  call. Then `agent-test` for each `ai agent` ticket. Then one browser session for the tickets whose
  "How to check it" names a screen, each ticket's own steps in turn. Pass: Atlas -> **Done** with the table lines.
  Fail: the ticket goes back to **Dev Todo** with the failing row named; the rest still close.
- **Judged by:** each ticket closes only on its own rows passing, never on the batch's.
- **Decides alone:** nothing; this stage only checks and records.

### `ask-pm <ticket>` — a dev needs a PM answer mid-build
- **Reads:** the ticket as the list tool reads it, in markdown (`fullValues`); the book.
- **Method:**
  1. Write the question in the book: an open `question` block on its rule's page, in write-prd's
     shape (options, the recommended one, `who:`, `door:`), and name it in the rule's
     `questions:`. Run write-prd's `build.py` and `check.py`.
  2. `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py ask-pm --issue <key> --question q.<id> --book <book> --existing <rows>`.
     Make its two calls in order: the status move, then the comment.
- **Writes:** the book question; the ticket's "PM question" section and status PM Todo.
  Its owner and Dev Category stay.
- **Judged by:** `ask-pm` exits 0. It refuses a question the book does not hold open, a ticket
  not In Dev, and a question the ticket already asks.
- **Then:** the PM answers it on the session cards. `answer.py record` sends the ticket back to
  In Dev, to the same owner.

### `unblock <ticket>` — the reason for Dev Blocked is gone
- **Reads:** the ticket as the list tool reads it; the comment that blocked it.
- **Method:** check the reason is gone (the tool works again, the book is fixed). Then
  `python3 <plugin>/skills/dev-loop/scripts/sync_atlas.py unblock --issue <key> --stage <build|test|review> --why "<what changed>" --existing <rows>`,
  and make its two calls in order. Then run that stage again.
- **Judged by:** the stage's own check, run again. If it blocks again, the ticket goes back to Dev Blocked.
- **Decides alone:** nothing. The owner stays the same.

### `book-error <ticket> "<what>"`
- **Reads:** the slice's book pages; `bugs.md`.
- **Method:** writes the disagreement as a `bugs.md` row (class `book`); moves Atlas to **PM
  Todo** with a comment, owner and Dev Category kept; files the question in `questions.md`, or routes straight to
  `make-decisions` if it is a one-way door (a door word is present).
- **Writes:** `bugs.md`, Atlas status + comment, `questions.md`.
- **Judged by:** the row exists in `bugs.md` with a `source` field; Atlas shows PM Todo.
- **Then:** once the PM decides, `answer.py record` sends the ticket back to In Dev, and `build` runs again.
- **Decides alone:** nothing — this stage is itself a stop.
- **Must ask:** the similar-miss hunt (CLAUDE.md "A book error has brothers") is not run inside
  this call unless it already happened; name that it is still owed.
- **Stops on:** nothing — calling this stage *is* the stop for the ticket.

### `improve` — the loop's last stage, every batch
First `<plugin>/skills/improve-loop/scripts/measure_run.py` on this batch's main transcript and agent
transcripts; its slow-or-costly rows go into the evidence with everything else.
- **Reads:** this ticket's slice's `evidence.md`, `went-wrong.md` and `<book>/data/lessons.json`.
- **Method:** once the ticket reaches Done (or PM Todo via `book-error`), run
  `/improve-loop --from <slice dir>/evidence.md --book <book>` (its lessons are `<book>/data/lessons.json`). `improve-loop`
  groups this run's own open lines by root cause, dedupes against existing GitHub issues, and
  files or comments one `self-improve`-labelled issue per cause.
- **Writes:** nothing of its own — `improve-loop` owns the GitHub issue and the skills-todo write-back.
- **Judged by:** `improve-loop`'s own test; `dev-loop` only has to call it, every ticket, not skip it.
- **Decides alone:** nothing. **Must ask:** nothing — calling improve-loop is unconditional.

## Part 2: sign-in

**Frontend (`<frontend>/`).** The dev server reads `APP_AUTH_TOKEN` from `<frontend>/.env` (gitignored,
`API_PROXY_TARGET`/`VITE_APPLICATION_ID`/`APP_AUTH_TOKEN`, refreshed on build) and sends it as the `x-ua-app-auth-token` header (`<frontend>/vite.config.ts`). A 401 from the
dev server routes to `/login`. If `APP_AUTH_TOKEN` is missing, `test` stops and says: ask the
platform to refresh `<frontend>/.env` once; `dev-loop` does not fabricate a token.

The app's own login has no step an agent can do, so a browser test signs in with two credentials:

| credential | file | which step uses it |
|---|---|---|
| `APP_AUTH_TOKEN` | `<frontend>/.env` | the dev server, on every call the browser makes |
| `TEST_SESSION_COOKIE` (with `TEST_SESSION_HOST`) | `<frontend>/.env.local` | the browser step, set as the `_at` cookie by `sign_in_browser.py` before the first page opens; and `run_tests.py --mode deployed` |

Both files are gitignored. A worktree reads them from the main checkout. Before any browser step,
`run_tests.py --check-sign-in` must exit 0. Exit 2 names each missing credential, or a
`TEST_SESSION_HOST` that is not a test tenant (the same host check `--mode deployed` uses). Then
`test` stops with that reason; it never skips the screen check and never records a pass. A missing
or expired cookie: a person copies a fresh `_at` cookie from a signed-in test-tenant session into
`.env.local` once. Every later ticket reuses it until it expires.

**How the browser gets the cookie.** Run
`python3 <plugin>/skills/dev-loop/scripts/sign_in_browser.py --to http://localhost:<dev port><row address>`,
then open `http://localhost:8765/` in the test browser once. The script reads the cookie into its
own process, answers that one visit with the `_at` cookie and a redirect to `--to`, and exits.
The cookie is never in a file, a tool call or the transcript. Never write the cookie into a page
inside the checkout (for example a `<frontend>/public/` page that sets `document.cookie`): the
agent's own checks refuse that as writing a secret to disk, and they are right. One session
treated that refusal as a hard stop and shipped a PR with no browser check.

**Backend (UnifyApps Headless).** This repo's UnifyApps Headless solution root is `<backend>/` (`<backend>/.nebula`,
`<backend>/CLAUDE.md`). Every UnifyApps Headless command and builder agent runs with `<backend>/` as the working
folder. A fresh worktree's copy of `<backend>/` carries the `.nebula/` cache (committed) but is
**not** automatically a bound CLI session — the UnifyApps Headless session registry
keys on the exact folder path, so a different worktree path needs its own bind. Check and bind it
once, from the repo root:

```
python3 <plugin>/scripts/nebula_cli.py
```

It finds UnifyApps Headless's `nebula.mjs` the one way every script does (`$NEBULA_SCRIPTS`, the
`nebula.scripts` setting, else the newest version installed), runs `solution context` in
`<backend>/`, and when no solution is open there, opens the one `<backend>/.nebula/sync.json` names.
It prints `ready`, or `not ready:` and the one step the owner must run (for example `/ua:setup`
or `/ua:privacy-check`), and exits 1. Then stop and tell the owner that step. Opening registers this
folder's path against the same solution and starts a background sync of the folder's copy, so
`<backend>/` can show changed files (626 in one run on 2026-11-07). Do not commit them with the
ticket's work. The main checkout can have a bound session while a fresh worktree has none; the open
binds it in under a second with no new sign-in.

## Writes (short path)

`<work>/slices/<slice-id>/chg.md` is written by a script, never an agent, for every slice of the
batch, after step 6 of `pick`. The short path writes no proof file: its tests are the agreed rows of
`<book>/data/proofs.json` that prove the ids in `chg.md`.

```
python3 <plugin>/skills/dev-loop/scripts/write_short_slice.py --batch batch.json
```

It never overwrites a file, and it leaves `chg.md` alone when check-today wrote one.
At `test`, `record_runs.py --check` writes the rows' last run and says if the ticket is done. Then
`write-back` runs as one call:

```
python3 <plugin>/skills/write-back/scripts/start.py <book> <work>/slices/<slice-id>
```

In the 2026-10-20 batch (#787) no change note was there, so an agent edited the book by hand: 127 tool calls, 18 minutes.

## Judged by (the skill as a whole)

The loop's work on a ticket is complete at Dev Review when: the check in the "judged by" cell of
each kind it holds ("How each kind of change is tested") exits 0, and `record_runs.py --check` exits 0
for its slice (every book row it proves has a pass with evidence); the PR has a
review with no blocking finding and green CI; `write-back`
closed the gap row; the book's `check.py` is 0 blocking. A ticket is Done as the "after merge" cells of
its kinds say: `qa` passed on the deployed version, or its `ui`-only PR merged. A fresh agent re-checks 1 in 10 Done tickets, re-running `test`'s steps against the saved evidence. It runs
`check_ui_evidence.py` with `--done`: a ticket that closed before the state table was asked for has none, and a
missing table is then no fault.

## Decides alone / must ask, for the skill as a whole

- **Decides alone:** short vs. full line (scripted); wording of a two-way-door text fix; which
  UnifyApps Headless builder agent owns a backend task; style-only review findings.
- **Must ask:** any one-way door (stored data shape, a send to real people, a change for someone
  already enrolled, permissions, lost history) — `book-error`, never decided in `build`; a
  disagreement between the book and the code found mid-build (same); a sign-in gap this skill
  cannot close itself (Part 2).

## Thinking examples

See "Short path vs. full line" above (the text-only fix vs. the edit-while-running case) and `build`'s
door-word note. A second example, for `book-error`: if a dev picks up a ticket and finds the book
rule itself contradicts the reference product with no decision on file, that is not a thing to
"just fix" — CLAUDE.md's rule is book error -> fix the book first, then hunt similar misses, before
any code lands; `book-error` exists so a developer under time pressure cannot skip that step.

## What went wrong in a run

Write it in `<work>/pilots/dev-loop-<ticket>.md`, a full, timestamped account. Summary rows go in
`<book>/data/lessons.json` (through `skills_todo.py add`) as usual (rule 8 of `<plugin>/skills/LINE.md`).

## Batch mode (the only mode)

Every run is a batch: one ticket is a batch of one, through the same
steps, files and scripts. There is no separate single-ticket path to keep in step. Batch mode is
`pick` given one or more tickets — `/dev-loop pick TB-1 TB-2 TB-3`, or `/dev-loop pick --module
<name>` for every Dev Todo ticket of that module — so a developer working through a module does
not open a separate branch, PR, review and browser sign-in for each small ticket one by one.
`/next-step` starts it with `pick --module <name>` whenever tickets wait in Dev Todo.

This is the one way to run a slice. The old `fix-group` skill ran the line over a module's gaps; it
is folded in here. A feature's gaps become tickets through lead-loop's sync (`sync_atlas.py plan-feature`,
stage 2), and this batch mode runs them. A slice with two gaps is one ticket, so it runs once.
The tickets of a batch are finished **together** up through review, then split apart again at
`test` so one ticket's failure never holds up another's.

### 1. Decide which tickets go together — `<plugin>/skills/dev-loop/scripts/batch_plan.py`

A script decides, never a feeling (LINE.md rule 3; the same rule `size_slice.py` already
follows for short vs. full). `pick` runs `check-today` (S1) for every named ticket first, same
as the single-ticket path — a batch still needs a real `today.md`/`chg.md` per ticket, because
a build must never start from a guess — then feeds `<plugin>/skills/dev-loop/scripts/size_slice.py`'s answer, each
ticket's slice severity (the worst of its confirmed gap rows, the same rule
`atlas_common.py`'s `slice_severity` already uses) and each ticket's open-PM-question
flag into:

```
python3 <plugin>/skills/dev-loop/scripts/batch_plan.py --tickets tickets.json > <work>/batch-plan.json
```

Save its output there: `check_pick.py` P7 refuses a ticket that is not in it.

`tickets.json` is a small list `pick` writes from what it already read — one record per ticket,
`{ticket, slice, module, path, severity, pm_question_open, files}`, where `files` is every code
path the ticket's slice names (from `today.md`'s "Code read" table on the short path, or the
gap rows' own `source` lines on the full line — the same paths `check_scope.py` already treats
as the ticket's own).

Two tickets may share a batch only when **all** of these hold:
- neither has an open PM question (no `PM Todo` status, no unanswered `question`
  block) — refused alone, same as `pick`'s single-ticket rule 1;
- neither slice's severity is `law`, `one-way-door`, `privacy` or `part-way` — the same door
  severities `atlas_common.DOOR_SEVERITIES` treats as "needs a PM"; a door ticket never shares a branch
  with anything, because a one-way door's own review and sign-off must not be diluted by riding
  along with easier work;
- they are the same module, **or** they name at least one shared code file;
- both are short path, or both are full line — never mixed, because the full line's S2-S5
  council work (hard parts, decisions review, proofs, task sizing) does not exist for a
  short-path ticket, and running them side by side would either skip that work for the full-line
  ticket or force it, unneeded, on the short one;
- the resulting batch holds at most 5 tickets — a connected group bigger than 5 is cut into
  chunks of 5, oldest-ticket-first, each chunk its own batch, rather than one unreviewable PR.

Anything left unpaired — no module-mate, no shared file, mixed path, a door, an open question,
or past the 5-ticket cap — becomes its own single-ticket batch (the plain old `pick <ticket>` path,
run through the same batch machinery so there is only one code path, not two). `batch_plan.py`
prints every batch and the reason it was made or split, to stdout as JSON for `pick` to act on
and to stderr in plain words for the person running it to read.

Splitting tickets apart does not make them safe to build at once. A door ticket, a full-path ticket or a
sixth ticket can each be split from a ticket that names the same file. So each batch has a `wait_for`:
the tickets of earlier batches that name one of its backend files, at any version. Start the batch only when those
tickets have reached In QA, because a ticket holds its backend items until its change is deployed. A shared
frontend file makes no wait: git shows that conflict. Batches with a door come last, so easy work never waits on a door's sign-off.

**Thinking example.** Three Projects tickets, same module, same backend automation file: a plain
grouping rule would put all three in one PR just because they share a file. But if one of them
turned out to add a unique key to the `project` object (a stored-data-shape door), `batch_plan.py`
would pull it out on its own — the other two's two-way-door text and logic fixes should not wait
on, or be bundled into, a one-way door's own review and sign-off. The grouping rule is "same file
or module, same path, no door, no open question" — all four, not just the file match.

### 2. One branch and PR per batch

For a batch of more than one ticket: one branch (`dev-loop-batch-<first ticket>`), one draft PR.
The PR template (`.github/pull_request_template.md`) is filled once for the whole batch: its
"Book ids" section lists every ticket's slice id and every rule id touched, one line per ticket,
so a reviewer can still tell which lines serve which ticket. Backend tasks of the batch go to the
UnifyApps Headless builder agent **together** — one briefing covering every ticket's backend change, since
they are already known to share a file or a module — then `one_version.py --fix --no-repoint` once,
after all of the batch's backend work is done, not once per ticket (a mid-batch `--fix` could delete a
version another ticket in the same batch still needs to diff against).

### 3. One review of the whole diff

One fresh agent (did not write any of the batch's code) reviews the whole diff at once, against
every ticket's own book rule in turn — not one review per ticket. It checks the diff removes no line a
gap row's `keep_near` names, and writes each ticket's `rules-in-code.md` for `check_rule_sources.py`.
It also does `review`'s "words must match the code" checks and its merge-base compare for a failing
test or lint command. The same scope check applies
per ticket (`check_scope.py` against each ticket's own `today.md`), so a batch cannot let one
ticket's change spill into a file only another ticket named.

### 4. One test run for the batch, one browser session for its UI tickets

`run_tests.py --mode draft` runs once for every automation the batch changed. For the batch's UI
tickets only, sign in once (`run_tests.py --check-sign-in` exit 0 first). Then run each ticket's own
book rows with a `screen:` part, one ticket at a time, and run `check_ui_evidence.py` on each ticket's slice. Evidence
is never shared across tickets, even inside one batch, because `write-back` and the Done check
both read one ticket's own evidence and must never credit one ticket's pass to another's.

**What goes where: git holds words, Atlas holds pictures.**
A screenshot is never committed. Each screenshot or raw-response capture is uploaded straight to
that ticket's own Atlas issue (`atlas_upload_file` / `create_comment`'s attachment), and the Atlas
comment linking the PR (step 5) links the uploaded image too. Git gets exactly **one** short file
per ticket, `<work>/slices/<slice-id>/evidence.md` — not an `evidence/` folder — holding: the
step run, what was expected, what happened, pass/fail, and the Atlas attachment's link (not the
image itself). This is the only slice file this skill commits; everything else `pick`/`build`
write into `<work>/slices/<slice-id>/` (`today.md`, `chg.md`, `touched.json`, `bugs.md`,
working notes) stays local working state and is **not** committed, in any mode, single-ticket or
batch — only the code change, any `<book>/` book change, and skill changes go to git, same as this
rule says for the pilot report below.

### 5. Each ticket finishes on its own

A batch is reviewed and tested together, but **closed one ticket at a time**:
- pass → that ticket's Atlas status moves to Dev Review, with a comment linking the shared PR and
  the evidence it already uploaded (the comment names the file, the image lives in Atlas, never git);
  after merge it moves as each kind's "after merge" cell of "How each kind of change is tested" says;
- fail → that ticket's part of the diff is split out to its own branch and PR (`git diff` of just
  that ticket's files, applied fresh — never the whole batch's branch renamed), and it stays in
  **Dev Testing**; the rest of the batch is not held up waiting for it.

A script checks every ticket moved to Dev Review has its own passing proof before the move happens:
`record_runs.py <book> <slice-dir> --results <work>/test-runs/latest/results.json --check` for each
ticket's slice, exit 0. It is the same "a PASS with no evidence file is a FAIL" rule as the
single-ticket path, now checked per ticket inside a shared PR instead of assuming the PR's own merge
covers everyone in it. "Evidence file" here is each ticket's one `evidence.md`, not a screenshot in git.

### Thinking examples (planted-fault tests, `<plugin>/skills/dev-loop/scripts/test_batch_plan.py`)

- An open PM question on one ticket never drags its module-mate into the same refusal — the
  module-mate still batches with anyone else eligible; only the PM-question ticket goes alone.
- A one-way-door severity (`law`, `one-way-door`, `privacy`, `part-way`) ticket always goes alone,
  even when every other rule would have grouped it.
- Mixed short/full on the same module splits into two single-path groups, never one mixed batch.
- Seven tickets that are all connected (same module) split into chunks of at most 5, and every
  ticket still appears in exactly one chunk — none silently dropped.
- Two tickets in different modules with no shared file split apart; the same two tickets, given
  one shared code file, batch together even across modules — the file match is enough on its own.
- A door ticket and a normal ticket that name one file go in two batches, and the door's batch waits
  for the other. They never start together.
