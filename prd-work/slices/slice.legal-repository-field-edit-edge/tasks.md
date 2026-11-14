---
id: tasks.legal-repository-field-edit-edge
kind: tasks
slice: slice.legal-repository-field-edit-edge
change: chg.2026-11-14.legal-repository-field-edit-edge
planned_by: me
status: draft
---

# Tasks: slice.legal-repository-field-edit-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 6 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 5 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 5 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 5 | size-first.json |

## 2. Build items
<!-- LAYERS, KINDS AND AGENTS (start.py, from scripts/common.py). A task's layer, side, entity kind
     and agent come from one line here: <layer> (<side>): <kind> <agent>, ...
     object (backend): object ua:fde-agent, env-variable ua:fde-agent, api ua:fde-agent, connector ua:fde-agent, governance ua:fde-agent
     automation (backend): automation ua:automation-agent
     ai agent (backend): ai-agent ua:agent-builder, dataset ua:agent-builder, metric ua:agent-builder, experiment ua:agent-builder
     page (frontend): code-app ua:code-app-agent, app ua:app-agent, page ua:app-agent
     data move (move): record ua:fde-agent, automation ua:automation-agent
     test (test): test: the agent "Which agent runs a test" in SKILL.md picks
-->
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Legal Repository | Update | automation | q.legal-repository-field-edit-concurrent-delete-write-guard was answered "yes" (dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard): add a deleteHeldAt check to the save's write step, so a save that lands during a delete-hold is refused the same way a save on an already-deleted document is | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "numberOfRecordsToUpdate": "SINGLE" | 6af6f0d8f3a78544d06d12fe (not in prd-work/inventory.json's automations list yet; id is the one its saved export file backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json is named by) |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-field.edit~legal-repository-field.history.none  (cases.md)
     legal-repository-field.edit.k.concurrent-delete  (cases.md)
     legal-repository-field.edit.r.a-save-on-a-document-that-is-gone  (chg.md changed)
     legal-repository-field.edit.r.picking-the-same-day  (chg.md changed)
     legal-repository-field.edit.r.spaces-around-a-value  (chg.md changed)
     legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-custom-text-saves-on-enter-and-trims  proves: legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save, legal-repository-field.edit.r.save-is-off-until-the-text-changes, legal-repository-field.edit.r.spaces-around-a-value
     proof.repository-details-custom-date-picked-same-day-and-today  proves: legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked, legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does
     proof.repository-details-custom-field-save-while-deleted  proves: legal-repository-field.edit.r.a-save-on-a-document-that-is-gone
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:add-deleteheldat-guard | the Update automation's write step refuses a save that lands while the document is held for delete, the same way it refuses a save on an already-deleted document | backend | automation: Legal Repository | Update | legal-repository-field.edit.k.concurrent-delete | proof.repository-details-custom-field-save-while-deleted | none | automation | ua:automation-agent | none: one document, one concurrent delete-hold | none |
| task:test-edge-save-while-deleted | an automation test run proves a save that lands in the instant between the Update automation's own document read and its own write, while a delete-hold is in effect, is refused the same way a save on an already-deleted document is, with no partial write | test | test: force a delete-hold between the Update automation's read step and its write step, then save | legal-repository-field.edit.k.concurrent-delete, legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | proof.repository-details-custom-field-save-while-deleted | task:add-deleteheldat-guard | test | ua:automation-agent | none: one document, one forced race | none |
| task:test-edge-text-saves-and-trims | a screen test re-proves, after the deleteHeldAt guard lands, that the custom text field still trims spaces and still writes no history row | test | test: edit and re-edit a custom text field, with spaces, after the guard is deployed | legal-repository-field.edit.r.spaces-around-a-value, legal-repository-field.edit~legal-repository-field.history.none | proof.repository-details-custom-text-saves-on-enter-and-trims | task:add-deleteheldat-guard | test | ua:test-author-agent | none: one document, one custom field | none |
| task:test-edge-date-same-day-and-today | a screen test re-proves, after the deleteHeldAt guard lands, that picking the same day is still a no-op and Today still saves today | test | test: pick the same day twice, then Today, on a custom date field, after the guard is deployed | legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | proof.repository-details-custom-date-picked-same-day-and-today | task:add-deleteheldat-guard | test | ua:test-author-agent | none: one document, one custom field | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-field.edit~legal-repository-field.history.none | none of the four edge rules under test add, remove or redirect any history write; `edit`'s `writes_history` stays `[]` after this change | see legal-repository-field.edit | Ravi edits a custom field and saves | task:test-edge-text-saves-and-trims |
| legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | built by slice.legal-repository-field-edit's task:text-field-save-and-refusals (the same text-field box and its deleted-document refusal); this slice only re-proves it under the edge timing | see tasks.legal-repository-field-edit, task:text-field-save-and-refusals | Ravi saves a custom text field after the document is deleted on another browser | task:test-edge-save-while-deleted |
| legal-repository-field.edit.r.picking-the-same-day | built by slice.legal-repository-field-edit's task:date-field-save-and-today (the same calendar and same-day no-op); this slice only re-proves it under the edge timing | see tasks.legal-repository-field-edit, task:date-field-save-and-today | Priya reopens the calendar and picks the day already saved | task:test-edge-date-same-day-and-today |
| legal-repository-field.edit.r.spaces-around-a-value | built by slice.legal-repository-field-edit's task:text-field-save-and-refusals (the same trim-on-save behaviour); this slice only re-proves it under the edge timing | see tasks.legal-repository-field-edit, task:text-field-save-and-refusals | Ana saves a custom text field with leading and trailing spaces | task:test-edge-text-saves-and-trims |
| legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | built by slice.legal-repository-field-edit's task:date-field-save-and-today (the same Today link); this slice only re-proves it under the edge timing | see tasks.legal-repository-field-edit, task:date-field-save-and-today | Priya clicks Today in the custom date field's calendar | task:test-edge-date-same-day-and-today |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
BLOCKED (check.py P20, this run): q.legal-repository-field-edit-concurrent-delete-write-guard was answered "yes" today (dec.2026-11-14.legal-repository-field-edit-concurrent-delete-write-guard, carried in by another agent, not yet in prd/) and that changed the sentence of legal-repository-field.edit.r.a-save-on-a-document-that-is-gone to cover the delete-hold race. proof.repository-details-custom-field-save-while-deleted in <book>/proofs.md is still agreed for the OLD sentence; write-proofs must write and agree a new row for the changed sentence (and for legal-repository-field.edit.k.concurrent-delete) before this slice's tasks can pass P20. Per this run's instructions, this slice is skipped rather than forced through plan-tasks; the task table above (task:add-deleteheldat-guard and its three test tasks) is a draft only, not a planned, checked task list.
