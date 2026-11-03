---
name: next-step
description: Use when someone wants to build, fix or move an app with a product book forward and does not name an inner step - "what's next", "keep going", "build the app", "add this feature", "this is broken", or a ticket key. It is the one command a person runs. It reads where the app stands (doctor-prd's health.json and the ticket statuses), picks the next step with a script, runs it, and goes again until a person is needed or nothing is left.
---

# next-step

The one command a person runs: `/next-step`. Nothing after it, or one of these:
- words for a new app or a new feature: `/next-step a team chat with threads`;
- words for something broken: `/next-step deleting a label breaks saved filters`;
- a ticket key: `/next-step TB-12`.

`<plugin>` is this plugin's folder. `<book>/` and `<work>/` come from `product-book.json` (`SETTINGS.md`).
Run commands from the app repo root.

In three sentences:
1. It runs doctor-prd's counting steps to write `health.json`.
2. `next_step.py pick` walks one fixed list of steps from the top, and names the first step whose
   number is not 0, with the skill and stage that does it.
3. It runs that stage, logs one line, and goes again until the next step needs a person who said
   "not now", or nothing is left.

## Job

Take the app from where it stands to the next proved slice, with the person doing only what no
agent may do: answer questions, review and merge pull requests, and read the proof.

## The steps, in order

`STEPS` in `scripts/next_step.py` is the one home of this list. The table says the same.

| step | starts when | what runs | needs the person |
|---|---|---|---|
| tracker | the tracker could not be read | `/atlas:login`, or fix the `atlas.*` key the problem names | yes |
| questions | `pm.ready_to_answer` is not 0 (with `--groups`: the questions of the person's groups, `pm.ready_by_group`) | pm-loop `session`: the one queue of questions | yes |
| edge | `pm.features_ready_for_edge` is not empty: a feature at depth small has every main gap fixed and no open main question | for each, ask once "open edge for <feature>?"; on yes, write-prd `book/scripts/open_edge.py <book> --feature <id>` moves it to depth full, so its edge questions and tickets come next. Anyone running `/next-step` may say yes | yes |
| book | no book, or `book.check_block` is not 0 | write-prd, from its "Pick your start" table | no |
| gaps | gaps never scanned, book commits since the scan, or tickets out of step | lead-loop `--mode now` (scan-gaps, sync, reconcile, close-done) | no |
| design | tickets in Design Todo | design-loop `start`, `spec`, `review` for each | no (Design Review waits on a designer; done lists it) |
| build | tickets in Dev Todo | dev-loop batch mode: `pick --module <name>`, then `build`, `test`, `review` | no |
| check | tickets in In QA | dev-loop `qa` | no |
| done | nothing above is left | pm-loop `review-done`, then doctor-prd's page | no |

Steps after `book` wait while the book has blocking lines: no slice starts before the book is ready.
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
3. **The person's words**, when there are any, go in first:
   - a ticket key: run only the stage for that ticket's status, from the table above;
   - a new app or feature: the book step with these words: write-prd Way 2 (no book yet) or Way 3
     (a feature), then pm-loop `add-feature`'s gate. lead-loop's sync files its tickets later;
   - something broken: write it as a ticket through `sync_atlas.py ticket`
     (`<plugin>/skills/dev-loop/scripts/`), in Dev Todo. The build step picks it up, and check-today
     (S1) classes it as a code bug or a book bug. Either way it says which step let it through and
     hunts similar bugs in the book and the code (LINE.md, "One way in for bugs and features").
4. **Health.** Do doctor-prd's steps 1 to 5 (settings, fresh main, tracker, book check, count).
   They write `<work>/doctor/<date>/health.json`.
5. **Pick.** `python3 <plugin>/skills/next-step/scripts/next_step.py pick --health <work>/doctor/<date>/health.json --log <work>/next-step/log.jsonl --run <run> --groups <their groups>`,
   with `--skip questions` once the person said "not now" in this run. Their groups come from
   `python3 <plugin>/skills/pm-loop/scripts/groups.py --book <book> --who "<their name>"` (the name
   from `git config user.name`; ask once only when it is in no group). With no groups, every
   group's questions count. With them, an engineer whose group has no question goes on to build.
6. **Run** the stage it names, as that skill's own SKILL.md says. Only the steps marked "needs the
   person" wait for them. Run every other step without asking.
   - `questions`: one card at a time. When the person says "not now" or leaves, stop the session and
     add `questions` to `--skip`. The carry-in runs keep going in the background.
   - `edge`: one line per feature, "Open edge for <name>? Its main part is built and its main
     questions are answered." On yes, run `open_edge.py`. On no, add `edge` to `--skip`.
   - `build` and `check`: one batch per module. dev-loop decides short path or full line by script.
7. **Log.** `next_step.py log ... --step <step> --count <the count pick printed>`, with `--person`
   when the step needed the person. Then go back to step 4.
8. **Done.** When `pick` prints `done`, run pm-loop `review-done`, then doctor-prd's steps 6 to 9
   (jobs, page, check, publish). Tell the person in a few lines: what ran, the page link, each
   `waiting` line, and each `stuck` step with its number.
9. **What went wrong.** `python3 <plugin>/skills/check-today/scripts/skills_todo.py add --work <work> --slice gaps --skill next-step --step <step> --what "..." --fix "..."`
   per problem, or `... none --work <work> --slice gaps --skill next-step`.

## Thinking examples

- **A chatbot, from code, with a target book.** The book is ready and 3 questions are open.
  `questions` comes first, so the person answers while agents work later. They answer 2 and say
  "not now". `gaps` runs, then `build` runs 2 batches. Done lists "1 ticket waits on a product answer".
- **A team chat app, a bug report.** `/next-step a deleted label still filters saved views`. It
  becomes a Dev Todo ticket. `build` picks it up; S1 finds the book has no link row for it, so it
  is a book bug, and the slice waits until the book is fixed and the similar misses are hunted.
  Had the book been right, it would be a code bug a person found: S1 names the step that let it
  through, and the hunt still runs.
- **A game, a new app with no code.** `/next-step a word game for two players`. The book step runs
  write-prd Way 2, and `questions` asks the PM. Then `gaps` comes up: scan-gaps says a new app has
  nothing to compare, so the step's number does not move. `pick` marks it stuck and done names it.
  No step today turns a new app's book into tickets; a person must decide how (see "Must ask").

## Writes

| file | where |
|---|---|
| one line per step | `<work>/next-step/log.jsonl`, by `next_step.py log` only |
| `health.json`, the page | `<work>/doctor/<date>/`, by doctor-prd |
| everything else | by the skill each step runs, in its own files |

doctor-prd reads the log back: `progress.person_steps` counts the lines marked `person`.

## Judged by

`scripts/test_next_step.py`: the order of the steps, the book gate, `--skip`, a stuck step, the
waiting list, and the log, with planted faults. Each step's own skill keeps its own checks; this
skill adds no way for a step to pass.

## Decides alone

Which step runs next (by script, never by feel); which ticket stage fits a ticket's status; when
to stop (a stuck step, or `done`).

## Must ask

Nothing of its own. The questions step asks the person through pm-loop's session cards, the only
place a person answers a question. A stuck step is reported with its number, never worked around.
A new app with no code has no step from book to tickets today. That is a gap in the line itself,
for the product-book owners to decide; this skill reports it and does not invent one.

## Time

Each health read takes up to 20 minutes, most of it the tracker read. A build batch can take hours;
run it in the background and keep the person told.

## What is in this folder

| path | what it is |
|---|---|
| `scripts/next_step.py` | `pick` (the one list of steps) and `log` |
| `scripts/test_next_step.py` | tests with planted faults |
