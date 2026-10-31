---
name: fix-group
description: Use when a module's gaps (or a named list of slices, or an Atlas project's issues) must be fixed for real, not one slice at a time by hand. Resolves the input to slices, puts the module and its slices and PM questions in Atlas, runs the line (skills/LINE.md S1-S10) once per slice that needs no PM answer, hands frontend tasks to a PR and backend tasks to the UnifyApps Headless builder agents, and writes every result back to the book, the gaps list and Atlas. It is the batch wrapper for the way PMs and devs work from the book — it is not a new line, it is the loop that runs the existing line over many slices and keeps Atlas in step.
---

# fix-group

The line (`skills/LINE.md`) fixes one slice. fix-group is the loop that picks a group of
slices — a module's worth, a named list, or everything under an Atlas project — and runs the
line over each one, in Atlas's own words: "a module → parent issue; each slice → sub-issue;
gaps listed inside the slice issue".

Folder names like `<book>/`, `<work>/` and `<frontend>/` come from `product-book.json` (`folders.*`).
Atlas ids come from its `atlas.*` keys; a missing key stops the script and names the key.
`<plugin>` is the folder of this plugin.

In three sentences:
1. `slices_for.py` turns the input into the slices it must touch, each with its gaps and
   whether it needs a PM answer.
2. `sync_atlas.py plan` puts the module's parent issue, slice sub-issues and PM sub-issues in
   Atlas (idempotent: a second run changes nothing that is already right).
3. For every slice with no open PM item, fix-group runs check-today through write-back once,
   in one piece (one slice fully done before the next starts, with a small cap on slices open
   at once so a stuck slice does not block the whole group); a check failure is classed as
   slice work (fix it, try again) or a skill bug (stop that slice, add a skills-todo line)
   before any second round.

## Job

Fix every slice of a group — a module, a named list of slice ids, or an Atlas project/label —
that is not waiting on a person, and leave Atlas and the book saying the same thing about every
slice: done, blocked, or waiting on the PM.

## Reads

| input | from |
|---|---|
| the group | a module name, slice ids, or an Atlas project read with `list_issues` (title `[slice.<id>]`, or the Book id custom field once it exists) |
| gaps | `<work>/gaps/gaps.json` (made by `scan-gaps`) |
| the book | `<book>/`, for every rule, link and part-way row the line steps need |
| Atlas facts | team id, and the status, custom field and option names the board shows — set in `product-book.json` under `atlas.*`, checked with `fetch_teams` / `fetch_statuses` / `fetch_custom_fields`, never guessed |
| each slice's own folder, once a line step has run | `<work>/slices/<slice-id>/*.md` |
| `<work>/notes/skills-todo.md` | every line skill's own "what went wrong"; fix-group adds its own rows the same way |

## Method

1. **Resolve.** `python3 <plugin>/skills/fix-group/scripts/slices_for.py --work <work> --module <name>` (or
   `--slice a,b,c`, or `--atlas-titles titles.json` from a `list_issues` read). Refuses with
   nothing to do if no confirmed gap matches.
2. **Sync book → Atlas.** Read the project's existing tickets with `list_issues` (fields
   description, customFields and project; every page) into one JSON list, and pass it as
   `--existing`. Also read the team's custom fields (`fetch_custom_fields` with the team id; every page, in order)
   into one JSON list, and pass it as `--live-fields`. `plan` refuses, and prints no call, while any field or
   option name in `product-book.json` is not a live choice there: those names were copied once from a board
   people keep changing (one run lost 53 creates to a dropped "Bug" choice).
   `python3 <plugin>/skills/fix-group/scripts/sync_atlas.py plan ...` matches each
   ticket by its Book id field and prints the exact `create_issues` / `update_issues` batch
   calls (10 creates or 50 updates per call; a new parent alone first); make them in order. An
   unchanged ticket gets no update. One parent issue per module; one sub-issue per slice, Dev Category
   `Product` when it needs a PM, else `UI`/`BE`/`UI+BE`; `severity` and `book_id` custom fields
   set on every issue (never only in the title).
3. **Skip what waits on a person.** A slice whose gaps include `law`, `one-way-door`,
   `privacy` or `part-way` severity needs a PM item. If it has no matching `answered`
   decision in the book yet, leave its Atlas sub-issue in Dev Todo / Awaiting PM, write
   nothing else for it this run, and move on. Do not guess the PM's answer.
4. **Run the line, one slice at a time.** For each remaining slice, in order, with at most 2
   slices "in progress" (a line step started, not yet written back) at once:
   - check-today (S1) → decide-cases (S2) → make-decisions (S3, two-way doors only — a slice
     that reaches S3 already has none of its own doors open, by step 3) → write-proofs (S4) →
     plan-tasks (S5) → hand-to-nebula (S6) → release-to-test (S7) → prove (S8) → write-back
     (S9). Each step reads only the files the step before it wrote (LINE.md rule 5/L3).
   - A `side: frontend` task becomes one PR against `<frontend>/` per slice (draft, to `main`), after
     S7/S8 pass on it.
   - A `side: backend` task goes to the UnifyApps Headless builder agents through `hand-to-nebula`'s own
     briefs. If a UnifyApps Headless tool refuses (privacy check, no tenant, a guard), **stop that slice at
     S6**: keep its briefs, do not retry around the refusal, mark its Atlas issue Dev Blocked
     with a comment naming the exact refusal, and report it.
5. **Class every check failure before a second round.** A failing proof or check is either
   slice work (the build is wrong; fix it, run that step again) or a skill bug (the skill
   itself is wrong). A skill bug stops that slice where it is, adds a line to
   `<work>/notes/skills-todo.md` the normal way (`skills_todo.py add`), and does not retry
   the same way twice.
6. **Write back, three places, one script.** When a slice's proofs all pass: write-back (S9)
   already updates the book; `scan-gaps`'s own row for each of the slice's gaps is marked
   `fixed` with the slice id (not rewritten by hand — `gaps.json` is scan-gaps' file); then
   `sync_atlas.py` (or the same `list_issues`/`update_issues` calls `plan` would make) moves
   the Atlas sub-issue to Dev Review (with the PR or UnifyApps Headless report link) or Done, with a
   comment linking the proofs and the review-pack page. A slice stopped at S6 moves to Dev
   Blocked instead, never Done.
7. **Report.** One line per slice: done / blocked (why) / waiting on PM (which question).

## Thinking examples

- **A slice with a mixed-severity group of gaps.** `slice.task-archive` holds one
  `part-way` gap (every holder must block an archive, not only projects and labels) and one
  `normal` gap (check again just before the write). The slice's severity is the worst of its
  gaps (`part-way`), so the whole slice waits on the PM even though half its gaps are plain
  dev work — a slice is one Atlas issue, not one per gap, so it cannot be half-started
  (LINE.md: "the person decides one-way doors", and a part-way door reaches every rule change
  the slice makes, not just the one gap that named it).
- **A backend task that cannot be built here.** `slice.task-export-people` needs a new
  backend job and a new screen control. If the UnifyApps Headless tenant for this task is unreachable (no
  tenant configured, or `ua:privacy-check` refuses), fix-group does not simulate the build
  or mark it done on a "made up" report — `release.md`'s own `made_up: yes` rule exists for a
  test run with no real build, not for skipping a refusal. It stops at S6, keeps the brief, and
  tells the person exactly which guard refused and why, the same as LINE.md's existing "no
  workaround" rule for one-way doors.
- **A gap fixed by a slice already in flight.** Two gaps in `<work>/gaps/gaps.json` can point
  at the same slice (`slice.task-rule-differs` holds 5). fix-group runs that slice once,
  not once per gap — plan-tasks already guarantees every row has a task and every task names
  its rows (LINE.md), so running the slice twice would double the UnifyApps Headless calls for no new
  coverage. `slices_for.py` groups by slice before fix-group starts a single line run.

## Writes

| file | where |
|---|---|
| Atlas issues (parent, slice sub-issues, PM sub-issues) | Atlas, via the calls `sync_atlas.py plan` prints |
| `<work>/slices/<slice-id>/*` | by the line steps it calls (unchanged from LINE.md's own table) |
| `gaps.json` rows → `status: fixed` | via `scan-gaps`'s own mark-fixed path, never hand-edited |
| `<work>/pilots/<group>.md` | this run's own report: per slice what happened, proofs, Atlas key, where it stopped and why |
| `<work>/notes/skills-todo.md` | one row per problem this run found, same shape as every line skill |

## Judged by

A script, not fix-group's own word: `<plugin>/skills/fix-group/scripts/test_fix_group.py`
plants faults in the resolve and sync logic; the line's own per-step checks (`check.py` in each
line skill) still gate every step fix-group calls — fix-group adds no new way for a step to
pass without its check.

## Decides alone

Which slices in a group are ready to run (two-way: no door word, or its door is already
answered); how to group a module's gaps into the slices `scan-gaps` already assigned (no new
grouping is invented here); which UnifyApps Headless builder agent a backend task needs (reused from
`hand-to-nebula`, never re-decided).

## Must ask

Any slice whose severity is `law`, `one-way-door`, `privacy` or `part-way` with no matching
`answered` decision yet — filed as a Product sub-issue in Atlas, never guessed. A UnifyApps Headless
refusal (privacy check, no tenant, a guard) is reported, never worked around.

## What is in this folder

| Path | What it is |
|---|---|
| `scripts/common.py` | shared constants: gaps.json reader, Atlas team/status/field ids, severity → priority |
| `scripts/slices_for.py` | resolves a module, slice ids, or Atlas titles to the slices to run |
| `scripts/sync_atlas.py` | the one script that moves facts between the book/gaps and Atlas, both directions |
| `scripts/test_fix_group.py` | fixture-based tests for `slices_for.py` and `sync_atlas.py`, with planted faults |
| `fixtures/` | a tiny gaps.json fixture (one module, 4 gaps, 3 slices: 1 needs a PM, 2 do not) |
