---
id: tasks.legal-repository-document-set-terminated
kind: tasks
slice: slice.legal-repository-document-set-terminated
change: chg.2026-11-14.legal-repository-document-set-terminated
planned_by: me
status: draft
---

# Tasks: slice.legal-repository-document-set-terminated

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 1 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 1 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 1 to 2 | weigh.py, the size sum in SKILL.md |
| first range | 1 to 2 | size-first.json |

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

None: the one row to cover (the history row) needs no build — the change only runs the already-built
Update automation's `terminated` op through the already-built Status/Undo control; no object, automation,
AI agent or page changes to reach it. The two build-fidelity gaps `hard-parts.md` found
(`hp.undo-is-a-separate-button-not-the-dropdown`, `hp.stale-mounted-today-can-misdate-a-termination`)
were routed by S2/S3 to `proof:`/`out of slice:`, not to a row this slice must build; they stay residual
risk for the person (section 6), not a plan-tasks build item.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-terminated~legal-repository-document.history.none  (cases.md)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-terminated-and-undone  proves: legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-terminated-and-undone-screen | a screen test proves Ana terminates "Birch Labs NDA" and undoes it the next day, Meera terminates an already-expired "Orbit MSA" and an auto-renewing "Kestrel DPA 2015", and each Status cell and Last updated reads back as proof.repository-details-terminated-and-undone's expected lines say | test | test: pick Terminated and Active on screen.repository-details.status for three documents | legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date | proof.repository-details-terminated-and-undone | none | test | ua:test-author-agent | none: three documents, one Status pick each | none |
| task:test-terminated-and-undone-stored | an automation test run proves the stored terminatedOn/terminatedWhileInForce for all three documents after the picks in task:test-terminated-and-undone-screen match proof.repository-details-terminated-and-undone's stored lines (7 years from the termination day for Birch and Kestrel, from the old expiry day for Orbit), and that the document still writes no history row, as legal-repository-document.set-terminated~legal-repository-document.history.none already answers | test | test: read the three documents' stored terminatedOn, terminatedWhileInForce and history after the picks | legal-repository-document.set-terminated.r.terminated-ends-it-that-day, legal-repository-document.set-terminated.r.undo-clears-the-date, legal-repository-document.set-terminated~legal-repository-document.history.none | proof.repository-details-terminated-and-undone | task:test-terminated-and-undone-screen | test | ua:automation-agent | none: three documents, one read each | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-terminated~legal-repository-document.history.none | the change only wires the Status field's Terminated choice and its Undo to the Update automation's existing `terminated` op; it adds no history, audit, log or activity row and copies no field into one. The document still writes no history row on a termination or an undo, as it does today | see legal-repository-document.history.none | Ana or Meera picks Terminated, or undoes it, on screen.repository-details.status | task:test-terminated-and-undone-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: no task waits on a one-way door. Depth is chosen (full), not only proposed.

Residual risk, not a task of this slice (see decisions-review.md): `hp.undo-is-a-separate-button-not-the-dropdown`
and `hp.stale-mounted-today-can-misdate-a-termination` found the shipped code deviating from, or at risk
against, the book's own words for this action, but neither is a row this slice must build or an agreed
proof.md row yet. Either can only be caught once a proof is written for it (write-proofs, a later run);
until then the two test tasks above check the one proof that is agreed, not these two gaps.
