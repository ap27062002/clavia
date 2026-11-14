---
id: tasks.legal-repository-document-set-end-date-edge
kind: tasks
slice: slice.legal-repository-document-set-end-date-edge
change: chg.2026-11-14.legal-repository-document-set-end-date-edge
planned_by: planner-1
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-document-set-end-date-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 3 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 2 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 2 to 4 | weigh.py, the size sum in SKILL.md |
| first range | 2 to 4 | size-first.json |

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

None: all 3 rows to cover need no build (section 4) — the backend's `endDate` case and the
frontend's shared `DatePicker` already do what each rule asks, so there is no object, automation
or page to change.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-end-date~legal-repository-document.history.none  (cases.md)
     legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock  (chg.md changed)
     legal-repository-document.set-end-date.r.today-saves-today-as-intake-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-end-date-change-reworks-the-clock  proves: legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock
     proof.repository-details-end-date-today-link  proves: legal-repository-document.set-end-date.r.today-saves-today-as-intake-does
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-end-date-reworks-clock-edge | a screen test proves a changed or cleared End date re-bases the 7-year retention clock from the new expiry, not the old, including on a document that is Terminated while in force | test | test: change a document's End date on screen.repository-details.end-date-day | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | proof.repository-details-end-date-change-reworks-the-clock | none | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-reworks-clock-edge-stored | an automation test run proves the stored `autoRenewalEndedOn` is emptied on the change, and a run-time check with a future `today` shows the retention clock counts from the new expiry (1 Jan 2031 for the Alpen Bank example), not the day Renewal left Auto | test | test: read the document row's stored `autoRenewalEndedOn` after the change, and call the Update automation again with a `today` 7 years past each candidate date | legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | proof.repository-details-end-date-change-reworks-the-clock | none | test | ua:automation-agent | none: one document | none |
| task:test-end-date-today-link-edge | a screen test proves the End date field's Today link saves today's date and closes the calendar, the way Intake's picker does | test | test: click Today in the End date field's calendar (screen.repository-details.end-date-today) | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | proof.repository-details-end-date-today-link | none | test | ua:test-author-agent | none: one document | none |
| task:test-end-date-today-link-edge-stored | an automation test run proves the stored End date holds today's date after Today, and the document writes no history row | test | test: read the document row's stored `endDate` and history after Today | legal-repository-document.set-end-date.r.today-saves-today-as-intake-does, legal-repository-document.set-end-date~legal-repository-document.history.none | proof.repository-details-end-date-today-link | none | test | ua:automation-agent | none: one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-end-date.r.a-new-end-date-reworks-the-clock | the Update automation's `endDate` case already clears `autoRenewalEndedOn` unconditionally on every change or clear, and `endDayOf` already checks `terminatedOn` (guarded by `terminatedWhileInForce`) before it looks at `autoRenewalEndedOn`, so "while the document is Terminated, its termination date still governs" already holds; `today.md` t.01 marks this agreed (`agree: yes`) | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "if (t != null && (isOn(d.terminatedWhileInForce) \|\| e == null)) return t" | a Legal user changes or clears the End date of a document whose Renewal already left Auto, including one that is Terminated while in force | task:test-end-date-reworks-clock-edge-stored |
| legal-repository-document.set-end-date.r.today-saves-today-as-intake-does | the End date field (`DateField` in RepositoryDocumentPage.tsx) opens the same shared `DatePicker` Intake's own date fields use, so its Today link is `DatePicker.tsx`'s own, feeding the same `onPick` path a picked day uses; the backend's `endDate` case treats a Today-picked day the same as any other picked day; `today.md` t.02 marks this agreed (`agree: yes`) | fe:clavia/shared/DatePicker.tsx "onClick={() => choose(new Date())}" | a Legal user clicks Today in the document's End date calendar on screen.repository-details.end-date-today | task:test-end-date-today-link-edge-stored |
| legal-repository-document.set-end-date~legal-repository-document.history.none | the `endDate` case's only writes are SET/UNSET ops on `properties.*` (`endDate`, `autoRenewalEndedOn`, `lastUpdated`, `eraseNotBefore`); it never writes an activity, log or history row, so the field stays "Not shown; written by set-renewal and cleared by set-end-date" with no history write, as `legal-repository-document.history.none` already has it | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "return out(ok: true, changed: true, docTarget: d.id, docUpdates: ups, warning: warning, names: names, document: view(nd, today), message: msg)" | a Legal user sets or clears a document's End date on screen.repository-details | task:test-end-date-today-link-edge-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
