---
id: release.<slug>
kind: release
slice: slice.<thing>-<slug>
released_to: <test tenant host>
shared_tenant: <yes or no>
released_at: <yyyy-mm-dd hh:mm of the last release run>
undo_tested: <yes or no>
status: <draft or ready>
backend_refreshed: <no, then 'yes <yyyy-mm-dd hh:mm>' after Step 9's export, or 'n/a: <reason>' when no automation was released>
written_by: <agent name>
---
<!-- TEMPLATE for <book>-work/slices/<slice-id>/release.md, written by release-to-test (S7).
     draft.py writes the first copy. The release writer fills it. check.py checks it.
     Front matter: released_to, released_at, undo_tested come from LINE.md (review-pack reads them).
       shared_tenant: yes when other people work on the tenant.
       status: ready only when undo_tested is yes and the build is back on the tenant after the undo test.
       backend_refreshed: the time the changed automations' new code was exported into <backend>/ (Step 9),
         after the last release run. write-back (S9) quotes that code. made_up: yes only for a test run with no real build.
     Sections 1 to 4 are LINE.md's. Section 5 is this skill's run log; review-pack ignores it.
     Counts are whole numbers. Commas are fine (4,812). Never round, never write "about".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Release: slice.<thing>-<slug>

## 1. What was released
<!-- One row per entity the build changed. tasks: the task ids of tasks.md (every task that is not a test
     and not a data move). kind: the entity kind of the task. before / after: the version or state live
     before and after (automation: the deployed definitionVersion; code app: the published commit).
     yes: "person: <name>, <date>, <where>" on a shared tenant, else "not shared: <reason>".
     build report: the saved UnifyApps Headless report of the build (build/<brief id>.json).
     release report: release/<rb id>.json of the deploy or publish, or "n/a: <reason>" for a kind that is
     live when built (object, record, env-variable ...). EXAMPLE row below. -->
| id | what | kind | tasks | before | after | yes | build report | release report |
|---|---|---|---|---|---|---|---|---|
| rel.1 | Remove label | automation | task:remove-writes-label-name | version 7 deployed | version 10 deployed (the code of version 8) | person: Mia, 2026-01-20, UnifyApps Headless release dialog | build/brief.1.json | release/rb.7.json |

## 2. Old data moved
<!-- One row per data move task, or one line "None: <reason>".
     rows: the filter that picks the rows. book: the book id the move serves (a field, a rule, a link).
     yes: the q id of the person's yes in questions.md (shared tenant), or "not shared: <reason>".
     before: rows the filter finds right before the move. dry run: "<rows that would change> of <rows read>
     (<where: all rows with a dry run that writes nothing, a sample, or a copy>)", or "list only: <saved file>"
     for a move that only lists rows for a person and changes none (moved 0; no dry run; yes may be
     "not needed: <why>").
     moved: rows the last move changed. left: rows the filter still finds that the move could not change,
     and why in the 'what' or 'checked by' cell. gone: rows that left the filter for another reason during
     the move (expired by the keep setting, erased). after: rows the filter finds right after.
     moved + left + gone = before, and after = left. check.py adds them up. EXAMPLE row below. -->
| id | what | object | rows | tasks | book | yes | before | dry run | moved | left | gone | after | checked by |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| move.1 | copy today's label name onto old removal events | task_event | type remove, label_name empty | task:copy-name-to-old-events | task-event.f.label-name | q.task-event-copy-old-names | 1,200 | 1,180 of 1,200 (all rows, dryRun: true, writes nothing) | 1,180 | 20 | 0 | 20 | get_records limit 1 with the same filter, before and after |

## 3. How to undo
<!-- Numbered steps only, in the order to run them. Each starts with a tag:
     [rel.<n>] one per row of section 1; [move.<n>] one per row of section 2;
     [live] what the new version wrote while it was live, how many rows, and what to do with each kind;
     [proof] the proof id to run after the undo (an agreed row of the slice in <book>/data/proofs.json).
     An automation cannot be "deployed again" at an old version: deploy_workflow deploys the latest
     saved version. Write: open version N, save its code as a new version, deploy it.
     A move is undone by the ids it saved, never by a filter that also catches rows written while live.
     EXAMPLE steps below. -->
1. [rel.1] Open Remove label version 7, save its code as a new version, and deploy it. search_workflows must show that new version as definitionVersion.
2. [move.1] Clear label_name on the 1,180 rows listed in release/move.1-ids.txt, by id. The count of empty names must be 1,200 again.
3. [live] Rows Remove label wrote while the new version was live keep their label_name. Version 7 never reads it. Count them by `at` after released_at and write the count in the undo notes.
4. [proof] Run proof.event-keeps-label-id.

## 4. Watch after release
<!-- One row per thing to watch, or "None: <reason>". Every move needs a row (source names move.<n>).
     Every read-limit care of nebula-brief.md that is not n/a needs a row (source names brief.<n>).
     source: rel.<n>, move.<n>, brief.<n> and the book id the number comes from. EXAMPLE rows below. -->
| what | alarm when | who looks | source |
|---|---|---|---|
| new removal events with an empty label_name, per day | more than 0 | the on-call engineer | rel.1, label.remove-from-task.r.event-names-label |
| removal events still with no name | more than 20 | the product owner | move.1, task-event.f.label-name |
| removals refused as too_many, per day | more than 5 | the on-call engineer | brief.1 read-limit, label.remove-from-task.r.at-most-100 |

## 5. Run log
<!-- Every UnifyApps Headless call this skill made, one row per run, oldest first.
     item: rel.<n>, move.<n>, live, or "step <n>" for an undo step. kind: count, dry-run, release, move,
     live-write, undo. count: the number the run read or changed ("n/a" for a release); for count, dry-run
     and move it must be written in the report's read-back. report: release/<rb id>.json, whose entry id
     is the run id. The order must show: a count and a dry run before the first move; a count after the
     last move; every undo step run; a count after the move's undo; then the release and the move again.
     EXAMPLE rows below (the first 5 of 15). -->
| run | item | kind | at | where | count | result | report |
|---|---|---|---|---|---|---|---|
| r1 | move.1 | count | 2026-01-20 10:00 | test tenant | 1,200 | ok | release/rb.1.json |
| r2 | move.1 | dry-run | 2026-01-20 10:05 | test tenant, all rows, writes nothing | 1,180 | ok | release/rb.1.json |
| r3 | rel.1 | release | 2026-01-20 10:20 | test tenant | n/a | ok | release/rb.2.json |
| r4 | move.1 | move | 2026-01-20 10:30 | test tenant | 1,180 | ok | release/rb.3.json |
| r5 | move.1 | count | 2026-01-20 10:35 | test tenant | 20 | ok | release/rb.3.json |
