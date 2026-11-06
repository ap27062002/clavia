---
name: next-step
description: Use when someone wants to build, fix or move an app with a product book forward and does not name an inner step - "what's next", "keep going", "build the app", "add this feature", "this is broken", or a ticket key. It is the one command a person runs. It reads where the app stands (doctor-prd's health.json and the ticket statuses), lists the work open to the person's group, runs the one they pick, and lists again until nothing is left. With a command, a script picks the work instead.
---

# next-step

The one command a person runs: `/next-step`. Nothing after it, or one command:
- words for a new app or a new feature: `/next-step a team chat with threads`;
- words for something broken: `/next-step deleting a label breaks saved filters`;
- a ticket key: `/next-step TB-12`.

`<plugin>` is this plugin's folder. `<book>/` and `<work>/` come from `product-book.json` (`SETTINGS.md`).
Run commands from the app repo root.

In three sentences:
1. It runs doctor-prd's counting steps to write `health.json`.
2. `next_step.py pick` lists every step that has work and is open to the person's groups, with its
   number. The person picks one. With a command, the script picks instead, and there is no list.
3. It runs that step, logs one line, and lists again until the person stops or nothing is left.

## Job

Take the app from where it stands to the next proved slice, with the person doing only what no
agent may do: answer questions, review and merge pull requests, and read the proof.

## The steps, in order

`STEPS` in `scripts/next_step.py` is the one home of this list. The table says the same.

| step | for | starts when | what runs | needs the person |
|---|---|---|---|---|
| tracker | anyone | the tracker could not be read | `/atlas:login`, or fix the `atlas.*` key the problem names | yes |
| questions | anyone | `pm.ready_to_answer` is not 0; with `--groups`, only the questions of the person's groups (`pm.ready_by_group`) count | pm-loop `session`: the one queue of questions | yes |
| edge | anyone | `pm.features_ready_for_edge` is not empty: a feature at depth small has no open main question, built or not | for each, ask once "open edge for <feature>?". On yes, write-prd `book/scripts/open_edge.py <book> --feature <id>` moves it to depth full. Its edge questions, proof rows and tickets come next | yes |
| book | anyone | no book, or `book.check_block` is not 0 | write-prd, from its "Pick your start" table | no |
| split | anyone | `book.too_big_actions` is not empty: check R39 lists an action with more main rules than one ticket may reach (write-prd `levels.py`) | write-prd Way 3, one change note per action: split it into one action per trigger, then a fresh reviewer. The gaps step then makes one slice per new action | no |
| proofs | anyone | `proofs.features_to_write` is not empty: a feature has no open main question and a rule or a target with no row in `<book>/proofs.md` | write-proofs, once per feature: its proof rows, from the book alone, before any code | no |
| gaps | anyone | gaps never scanned, book commits since the scan, or tickets out of step | lead-loop `--mode now` (scan-gaps, sync, reconcile, close-done) | no |
| build | engineering | tickets in Dev Todo | dev-loop batch mode: `pick --module <name>`, then `build`, `test`, `review` | no |
| check | engineering | tickets in In QA | dev-loop `qa` | no |
| done | product | nothing above is left | pm-loop `review-done`, then doctor-prd's steps 6 to 9. Anyone else gets only doctor-prd's steps | no |

`for` is a group in the app's `product-book.json` `people` (pm-loop `groups.py`). With no `people`,
every step is open to everyone. Steps after `book` wait while the book has blocking lines: no slice
starts before the book is ready, and `waiting` says what waits on it.
The line steps S1 to S10 (`<plugin>/skills/LINE.md`) run inside the book step and dev-loop. A person
never calls them, and never calls the loops by name.

## Reads

| input | from |
|---|---|
| where the app stands | `<work>/doctor/<date>/health.json`, made by doctor-prd steps 1 to 5 |
| this run's earlier steps | `<work>/next-step/log.jsonl` |
| the person's words | the text after `/next-step`, if any |

## Method

1. **Settings.** `python3 <plugin>/scripts/settings.py show`. With no `product-book.json`, make one:
   copy `<plugin>/examples/new-app.product-book.json` (for an app that copies a product with docs,
   also set `reference` and `folders.reference_docs`, as `SETTINGS.md` says), and fill the tracker keys from `fetch_teams`, `fetch_statuses`
   and `fetch_custom_fields`. Ask the person only what no tool can tell: the app's name and which
   team to use. Set `atlas.statuses.in-qa` when the board has an In QA column.
2. **Start.** The run id is `<yyyy-mm-dd>-<hhmm>`. Run
   `python3 <plugin>/skills/next-step/scripts/next_step.py log --log <work>/next-step/log.jsonl --run <run> --step start --count 0 --person`.
3. **Health.** Do doctor-prd's steps 1 to 5 (settings, fresh main, tracker, book check, count).
   They write `<work>/doctor/<date>/health.json`. `pick` below is
   `python3 <plugin>/skills/next-step/scripts/next_step.py pick --health <work>/doctor/<date>/health.json --log <work>/next-step/log.jsonl --run <run>`.
4. **A command**, the first time round only: `pick --command "<the words after /next-step>"`.
   - For a ticket key it prints one step, for that ticket. Run it for that ticket alone (dev-loop
     takes one ticket as a batch of one). With `step: null`, tell the person its `why` and go on to the list.
   - For other words it prints two `choices`: `feature` and `bug`. Take the one the words mean, and
     ask the person only when they could mean either. A feature runs its `stage` with the words.
     A bug becomes a Dev Todo ticket through `sync_atlas.py ticket` (`<plugin>/skills/dev-loop/scripts/`);
     check-today (S1) classes it, names the step that let it through, and hunts similar bugs
     (LINE.md, "One way in for bugs and features").
5. **The list.** `pick --groups <their groups>`, with `--skip <steps>` the person said "not now" to
   in this run. Their groups come from
   `python3 <plugin>/skills/pm-loop/scripts/groups.py --book <book> --who "<their name>"` (the name
   from `git config user.name`; ask once only when it is in no group). Show each of `steps` as one
   line, `<step>: <count> <why>`, then the `waiting` and `stuck` lines. The person picks one. With
   only one step listed, run it without asking.
6. **Run** the stage it names, as that skill's own SKILL.md says. Only the steps marked "needs the
   person" wait for them.
   - `questions`: one card at a time. When the person says "not now" or leaves, stop the session and
     add `questions` to `--skip`. The carry-in runs keep going in the background.
   - `edge`: one line per feature, "Open edge for <name>? Its main questions are all answered."
     On yes, run `open_edge.py`. On no, add `edge` to `--skip`.
   - `split`: write-prd Way 3 for each action named, one change note each (its SKILL.md, "A too-big action is split here").
     Nothing to ask: the triggers are on the action page already.
   - `proofs`: write-proofs for each feature named, one after the other. Nothing to
     ask: the rows come from the book.
   - `build` and `check`: one batch per module. dev-loop decides short path or full line by script.
7. **Log.** `next_step.py log ... --step <step> --count <the count pick printed>`, with `--person`
   when the step needed the person. Then go back to step 3.
8. **Done.** When the only step is `done`, run its stage; it ends with doctor-prd's steps 6 to 9
   (jobs, page, check, publish). Tell the person in a few lines: what ran, the page link, each
   `waiting` line, and each `stuck` step with its number.
9. **What went wrong.** `python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill next-step --step <step> --what "..." --fix "..."`
   per problem, or `... none --work <work> --slice gaps --skill next-step`.

## Thinking examples

- **A chatbot, from code, with a target book.** The book is ready, 3 product questions are open
  and 7 tickets wait in Dev Todo. The PM sees `questions: 3` and nothing to build. They answer 2
  and say "not now". An engineer sees `build: 7`, not the PM's questions, and picks it.
- **A team chat app, a bug report.** `/next-step a deleted label still filters saved views`. It
  becomes a Dev Todo ticket. `build` picks it up; S1 finds the book has no link row for it, so it
  is a book bug, and the slice waits until the book is fixed and the similar misses are hunted.
  Had the book been right, it would be a code bug a person found: S1 names the step that let it
  through, and the hunt still runs.
- **A game, a new app with no code.** `/next-step a word game for two players`. The book step runs
  write-prd Way 2, and `questions` asks the PM. Then `proofs` writes the proof rows, and `gaps` runs
  lead-loop: with no code, every action is not built, so each slice of the main level gets a ticket
  in Dev Todo. Edge tickets wait until the person opens edge. `build` comes up next for engineering.

## Writes

| file | where |
|---|---|
| one line per step | `<work>/next-step/log.jsonl`, by `next_step.py log` only |
| `health.json`, the page | `<work>/doctor/<date>/`, by doctor-prd |
| everything else | by the skill each step runs, in its own files |

doctor-prd reads the log back: `progress.person_steps` counts the lines marked `person`.

## Judged by

`scripts/test_next_step.py`: the order of the steps, who sees which step, the book gate, `--skip`,
a stuck step, the waiting list, `--command`, the log, and the split step on the sample book, with planted faults. Each step's own skill keeps its own checks; this
skill adds no way for a step to pass.

## Decides alone

Which steps a person sees, and which step a ticket key runs (by script, never by feel); which of
the two choices a command's words mean; when to stop (a stuck step, or `done`).

## Must ask

Which step to run, when the list has more than one. The questions step asks the person through pm-loop's session cards, the only
place a person answers a question. A stuck step is reported with its number, never worked around.

## Time

Each health read takes up to 20 minutes, most of it the tracker read. A build batch can take hours;
run it in the background and keep the person told.

## What is in this folder

| path | what it is |
|---|---|
| `scripts/next_step.py` | `pick` (the one list of steps, and `--command`) and `log` |
| `scripts/test_next_step.py` | tests with planted faults |
