---
id: release.task-event-label-name
kind: release
slice: slice.task-event-label-name
released_to: test.tasks.example
shared_tenant: yes
released_at: 2026-01-20 11:10
undo_tested: yes
status: ready
backend_refreshed: yes 2026-01-20 11:15
written_by: release-writer-1
---

# Release: slice.task-event-label-name

## 1. What was released
| id | what | kind | tasks | before | after | yes | build report | release report |
|---|---|---|---|---|---|---|---|---|
| rel.1 | Remove label | automation | task:remove-writes-label-name | version 7 deployed | version 10 deployed (the code of version 8) | person: Mia, 2026-01-20, UnifyApps Headless release dialog | build/brief.1.json | release/rb.7.json |

## 2. Old data moved
| id | what | object | rows | tasks | book | yes | before | dry run | moved | left | gone | after | checked by |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| move.1 | copy today's label name onto old removal events | task_event | type remove, label_name empty | task:copy-name-to-old-events | task-event.f.label-name | q.task-event-copy-old-names | 1,200 | 1,180 of 1,200 (all rows, dryRun: true, writes nothing) | 1,180 | 20 | 0 | 20 | get_records limit 1 with the same filter, before and after |

## 3. How to undo
1. [rel.1] Open Remove label version 7, save its code as a new version, and deploy it. search_workflows must show that new version as definitionVersion.
2. [move.1] Clear label_name on the 1,180 rows listed in release/move.1-ids.txt, by id. The count of empty names must be 1,200 again.
3. [live] Rows Remove label wrote while the new version was live keep their label_name. Version 7 never reads it. Count them by `at` after released_at and write the count in the undo notes.
4. [proof] Run proof.event-keeps-label-id.

## 4. Watch after release
| what | alarm when | who looks | source |
|---|---|---|---|
| new removal events with an empty label_name, per day | more than 0 | the on-call engineer | rel.1, label.remove-from-task.r.event-names-label |
| removal events still with no name | more than 20 | the product owner | move.1, task-event.f.label-name |
| removals refused as too_many, per day | more than 5 | the on-call engineer | brief.1 read-limit, label.remove-from-task.r.at-most-100 |

## 5. Run log
| run | item | kind | at | where | count | result | report |
|---|---|---|---|---|---|---|---|
| r1 | move.1 | count | 2026-01-20 10:00 | test tenant | 1,200 | ok | release/rb.1.json |
| r2 | move.1 | dry-run | 2026-01-20 10:05 | test tenant, all rows, writes nothing | 1,180 | ok | release/rb.1.json |
| r3 | rel.1 | release | 2026-01-20 10:20 | test tenant | n/a | ok | release/rb.2.json |
| r4 | move.1 | move | 2026-01-20 10:30 | test tenant | 1,180 | ok | release/rb.3.json |
| r5 | move.1 | count | 2026-01-20 10:35 | test tenant | 20 | ok | release/rb.3.json |
| r6 | live | live-write | 2026-01-20 10:40 | test tenant, test task T9 | 1 | ok | release/rb.4.json |
| r7 | step 1 | undo | 2026-01-20 10:45 | test tenant | n/a | ok | release/rb.4.json |
| r8 | step 2 | undo | 2026-01-20 10:50 | test tenant | 1,180 | ok | release/rb.5.json |
| r9 | step 3 | undo | 2026-01-20 10:52 | test tenant | 1 | ok | release/rb.5.json |
| r10 | move.1 | count | 2026-01-20 10:55 | test tenant | 1,200 | ok | release/rb.5.json |
| r11 | step 4 | undo | 2026-01-20 11:00 | test tenant | n/a | ok | release/rb.6.json |
| r12 | rel.1 | release | 2026-01-20 11:10 | test tenant | n/a | ok | release/rb.7.json |
| r13 | move.1 | count | 2026-01-20 11:15 | test tenant | 1,200 | ok | release/rb.8.json |
| r14 | move.1 | move | 2026-01-20 11:20 | test tenant | 1,180 | ok | release/rb.8.json |
| r15 | move.1 | count | 2026-01-20 11:25 | test tenant | 20 | ok | release/rb.8.json |
