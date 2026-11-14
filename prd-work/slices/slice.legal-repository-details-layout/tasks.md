---
id: tasks.legal-repository-details-layout
kind: tasks
slice: slice.legal-repository-details-layout
change: chg.2026-11-14.legal-repository-details-layout
planned_by: check
status: draft
---

# Tasks: slice.legal-repository-details-layout

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.<name> | features.md row whose part holds the touched action |
| depth | <weigh.py> | features.md |
| rows to cover | 2 | start.py: chg.md changed 2 |
| rows that need no build | <weigh.py> | section 4 |
| rows to build | <weigh.py> | rows to cover minus section 4 |
| proofs | 2 | start.py: <book>/proofs.md |
| build items | <weigh.py> | section 2 |
| layers | <weigh.py> | section 2 |
| data moves | <weigh.py> | section 2 |
| rows per task at most | <weigh.py> | small 8, medium 5, full 3 |
| range | <weigh.py> | the size sum in SKILL.md |
| first range | <weigh.py> | size-first.json |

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

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.the-details-page-opens-in-place  (chg.md changed)
     legal-repository-document.r.the-divider-keeps-25-to-75-percent  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-opens-in-place-and-gives-the-list-back  proves: legal-repository-document.r.the-details-page-opens-in-place
     proof.repository-details-divider-stays-25-to-75-resets-and-is-not-stored  proves: legal-repository-document.r.the-divider-keeps-25-to-75-percent
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
