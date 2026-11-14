---
id: tasks.legal-repository-document-set-end-date
kind: tasks
slice: slice.legal-repository-document-set-end-date
change: chg.2026-11-14.legal-repository-document-set-end-date
planned_by: me
status: draft
---

# Tasks: slice.legal-repository-document-set-end-date

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 4 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 5 to 10 | weigh.py, the size sum in SKILL.md |
| first range | 5 to 10 | size-first.json |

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
| code-app: Repository details — End date field editor | page | the placeholder page names Document Fields as "next"; this item builds the End date field's calendar (reusing Intake's DatePicker, with Today and Clear), the clock re-base on change, and Today saving today as Intake's does | fe:clavia/repository/RepositoryDocumentPage.tsx "The details of this document come next." | new, searched: "end-date\|EndDate" in app/src/clavia/repository, app/src/clavia/intake/common.tsx; not in prd-work/inventory.json |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-end-date~legal-repository-document.history.none  (cases.md)
     legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock  (chg.md changed)
     legal-repository-document.set-end-date.r.today-saves-today-as-intake-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-end-date-picked-day-reworks-status  proves: legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date
     proof.repository-details-end-date-change-reworks-the-clock  proves: legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock
     proof.repository-details-end-date-today-link  proves: legal-repository-document.set-end-date.r.today-saves-today-as-intake-does
     proof.repository-details-end-date-cleared  proves: legal-repository-document.set-end-date.r.clear-empties-the-end-date
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:end-date-field-save | the End date field saves on a day pick, re-bases the 7-year retention clock from the new expiry on a change, and the Today link saves today the way Intake's picker does. callers: "RepositoryDocumentPage" in app/src — only app/src/App.tsx's route; no other caller | frontend | code-app: Repository details — End date field editor | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock, legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | proof.repository-details-end-date-change-reworks-the-clock, proof.repository-details-end-date-today-link | none | page | ua:code-app-agent | none: one document, one End date field | none |
| task:test-end-date-picked-day | a screen test proves picking a day in the End date calendar sets the End date and reworks the document's status | test | test: pick a day on the End date calendar | legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | proof.repository-details-end-date-picked-day-reworks-status | task:end-date-field-save | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-picked-day-stored | an automation test run proves the stored End date and derived status after the pick | test | test: read the document row's stored endDate and status after the pick | legal-repository-document.set-end-date.r.a-picked-day-is-the-end-date | proof.repository-details-end-date-picked-day-reworks-status | task:end-date-field-save | test | ua:automation-agent | none: one document | none |
| task:test-end-date-reworks-clock | a screen test proves a changed End date re-bases the 7-year retention clock from the new expiry, not the old | test | test: change a document's End date, then read what the retention clock now counts from | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | proof.repository-details-end-date-change-reworks-the-clock | task:end-date-field-save | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-reworks-clock-stored | an automation test run proves the stored retention-relevant fields re-base from the new End date after the change | test | test: read the document row's stored retention fields after the change | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | proof.repository-details-end-date-change-reworks-the-clock | task:end-date-field-save | test | ua:automation-agent | none: one document | none |
| task:test-end-date-today-link | a screen test proves the End date field's Today link saves today's date the way Intake's picker does | test | test: click Today in the End date field's calendar | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | proof.repository-details-end-date-today-link | task:end-date-field-save | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-today-link-stored | an automation test run proves the stored End date holds today's date after Today, and the document writes no history row | test | test: read the document row's stored endDate and history after Today | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.set-end-date~legal-repository-document.history.none | proof.repository-details-end-date-today-link | task:end-date-field-save | test | ua:automation-agent | none: one document | none |
| task:test-end-date-cleared | a screen test proves Clear empties the End date | test | test: press Clear on the End date field | legal-repository-document.set-end-date.r.clear-empties-the-end-date | proof.repository-details-end-date-cleared | task:end-date-field-save | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-cleared-stored | an automation test run proves the stored End date is empty after Clear | test | test: read the document row's stored endDate after Clear | legal-repository-document.set-end-date.r.clear-empties-the-end-date | proof.repository-details-end-date-cleared | task:end-date-field-save | test | ua:automation-agent | none: one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-end-date~legal-repository-document.history.none | the change does not add or remove a history write; the document still writes no history, audit, log or activity row on a set or a clear, as it does today | see legal-repository-document.history.none | Ana sets or clears a document's End date on screen.repository-details | task:test-end-date-today-link-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
