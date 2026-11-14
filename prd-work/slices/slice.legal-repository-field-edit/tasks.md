---
id: tasks.legal-repository-field-edit
kind: tasks
slice: slice.legal-repository-field-edit
change: chg.2026-11-14.legal-repository-field-edit
planned_by: me
status: draft
---

# Tasks: slice.legal-repository-field-edit

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 5 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 4 | rows to cover minus section 4 |
| proofs | 6 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 8 to 13 | weigh.py, the size sum in SKILL.md |
| first range | 8 to 13 | size-first.json |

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
| code-app: Repository details — custom text field editor | page | the placeholder page names the custom fields as "next"; this item builds the text-field box, its Save/Cancel/Enter/Escape/click-outside handling, trimming, and the deleted-document refusal on save | fe:clavia/repository/RepositoryDocumentPage.tsx "The details of this document come next." | new, searched: "custom-text\|customFields\|FieldText" in app/src/clavia/repository, app/src/clavia/intake/common.tsx; not in prd-work/inventory.json |
| code-app: Repository details — custom date field editor | page | builds the custom date field's calendar (reusing Intake's DatePicker), same-day no-op, and the Today link saving today as Intake's does | fe:clavia/repository/RepositoryDocumentPage.tsx "The details of this document come next." | new, searched: "custom-date\|useDatePicker" in app/src/clavia/repository, app/src/clavia/shared/DatePicker.tsx; not in prd-work/inventory.json |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-field.edit~legal-repository-field.history.none  (cases.md)
     legal-repository-field.edit.r.a-save-on-a-document-that-is-gone  (chg.md changed)
     legal-repository-field.edit.r.picking-the-same-day  (chg.md changed)
     legal-repository-field.edit.r.spaces-around-a-value  (chg.md changed)
     legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-custom-field-fast-typed-value  proves: legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save
     proof.repository-details-custom-text-saves-on-enter-and-trims  proves: legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save, legal-repository-field.edit.r.save-is-off-until-the-text-changes, legal-repository-field.edit.r.spaces-around-a-value
     proof.repository-details-custom-text-edit-dropped  proves: legal-repository-field.edit.r.a-text-edit-is-dropped
     proof.repository-details-custom-date-picked-same-day-and-today  proves: legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked, legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does
     proof.repository-details-custom-field-write-fails-together  proves: legal-repository-field.edit.r.the-value-and-last-updated-save-together
     proof.repository-details-custom-field-save-while-deleted  proves: legal-repository-field.edit.r.a-save-on-a-document-that-is-gone
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:text-field-save-and-refusals | the custom text field saves on Enter/Save, trims spaces, and a save on a deleted document is refused with the page showing deleted. callers: "RepositoryDocumentPage" in app/src — only app/src/App.tsx's route and this file's own exports; no other caller | frontend | code-app: Repository details — custom text field editor | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, legal-repository-field.edit.r.spaces-around-a-value | proof.repository-details-custom-text-saves-on-enter-and-trims, proof.repository-details-custom-field-save-while-deleted | none | page | ua:code-app-agent | none: one document, one custom field | none |
| task:date-field-save-and-today | the custom date field saves on a day pick (same day is a no-op) and the Today link saves today the way Intake's does. callers: "RepositoryDocumentPage" in app/src — only app/src/App.tsx's route; no other caller | frontend | code-app: Repository details — custom date field editor | legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | proof.repository-details-custom-date-picked-same-day-and-today | none | page | ua:code-app-agent | none: one document, one custom field | none |
| task:test-custom-text-fast-typed | a screen test proves a 101-character value typed fast into the text field saves in full and in order | test | test: fast-typed long text value into a custom text field | legal-repository-field.edit.r.a-text-value-saves-on-enter-or-save | proof.repository-details-custom-field-fast-typed-value | task:text-field-save-and-refusals | test | ua:test-author-agent | none: one document, one custom field | none |
| task:test-custom-text-saves-and-trims | a screen test proves Save is off until the text changes, trims leading/trailing spaces, and the box closes on Enter | test | test: edit and re-edit a custom text field, with spaces | legal-repository-field.edit.r.spaces-around-a-value | proof.repository-details-custom-text-saves-on-enter-and-trims | task:text-field-save-and-refusals | test | ua:test-author-agent | none: one document, one custom field | none |
| task:test-custom-text-saves-and-trims-stored | an automation test run proves the stored value is trimmed and Last updated moved exactly once per save | test | test: read the document row's stored field value and Last updated after the same edits | legal-repository-field.edit.r.spaces-around-a-value, legal-repository-field.edit~legal-repository-field.history.none | proof.repository-details-custom-text-saves-on-enter-and-trims | task:text-field-save-and-refusals | test | ua:automation-agent | none: one document, one custom field | none |
| task:test-custom-text-edit-dropped | a screen test proves Escape, Cancel and click-outside each drop the edit with no save and no message | test | test: open and drop a custom text field edit three ways | legal-repository-field.edit.r.a-text-edit-is-dropped | proof.repository-details-custom-text-edit-dropped | task:text-field-save-and-refusals | test | ua:test-author-agent | none: one document, one custom field | none |
| task:test-custom-date-same-day-and-today | a screen test proves picking the open calendar's own day is a no-op, and Today saves today the way Intake's picker does | test | test: pick the same day twice, then Today, on a custom date field | legal-repository-field.edit.r.a-date-saves-when-a-day-is-picked, legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | proof.repository-details-custom-date-picked-same-day-and-today | task:date-field-save-and-today | test | ua:test-author-agent | none: one document, one custom field | none |
| task:test-custom-date-same-day-and-today-stored | an automation test run proves the stored date value changes only on the real pick, not on the same-day re-pick, and holds today's date after Today | test | test: read the document row's stored date value after the same picks | legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does | proof.repository-details-custom-date-picked-same-day-and-today | task:date-field-save-and-today | test | ua:automation-agent | none: one document, one custom field | none |
| task:test-custom-field-write-fails-together | a screen test proves the save shows refused when its one storage write fails | test | test: fail the one storage write a custom text field save makes | legal-repository-field.edit.r.the-value-and-last-updated-save-together | proof.repository-details-custom-field-write-fails-together | task:text-field-save-and-refusals | test | ua:test-author-agent | none: one document, one custom field, one failed write | none |
| task:test-custom-field-write-fails-together-stored | an automation test run proves a failed write leaves neither the field value nor Last updated changed, confirming the one-write shape | test | test: fail the automation's one storage write and read the document row after | legal-repository-field.edit.r.the-value-and-last-updated-save-together | proof.repository-details-custom-field-write-fails-together | task:text-field-save-and-refusals | test | ua:automation-agent | none: one document, one custom field, one failed write | none |
| task:test-custom-field-save-while-deleted | a screen test proves a save made after the document is deleted on another browser is refused and the page shows the document as deleted | test | test: delete a document on one browser while another is mid-edit on it | legal-repository-field.edit.r.a-save-on-a-document-that-is-gone | proof.repository-details-custom-field-save-while-deleted | task:text-field-save-and-refusals | test | ua:test-author-agent | none: two browsers, one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-field.edit~legal-repository-field.history.none | this change adds the text/date custom-field UI and fixes wording on already-decided save rules; it writes no history, audit, log or activity row and copies no value into one — the Update automation's own write step writes only the document row's field value and lastUpdated | see legal-repository-field.history.none | Ravi edits "Notice period" on a document open on screen.repository-details and saves | task:test-custom-text-saves-and-trims-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
