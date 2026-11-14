---
id: tasks.legal-repository-document-set-renewal
kind: tasks
slice: slice.legal-repository-document-set-renewal
change: chg.2026-11-14.legal-repository-document-set-renewal
planned_by: planner-lb752
status: draft
---

# Tasks: slice.legal-repository-document-set-renewal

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

None: the Renewal pick (`case 'renewal':` in the Update op) and the Renewal `FieldPicker` with its
three options (Auto, Manual, None) are already built, exactly as the book's rules say
(`hp.renewal-erase-warning-never-fires`, `hp.renewal-clear-condition-differs-from-end-date`,
`hp.renewal-ui-confirm-wiring-is-shared-not-per-field` in hard-parts.md all confirm this against the
code, not only the book). The gap rows that opened this slice (`missing-action:legal-repository-document.set-renewal`,
`missing-screen-control:screen.repository-details.renewal`) say the book had no page for this action yet,
not that the code is missing it. This slice has nothing to build, only to prove.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-renewal~legal-repository-document.history.none  (cases.md)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-renewal-picked-reworks-status  proves: legal-repository-document.set-renewal.r.a-picked-renewal-is-saved
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-renewal-picked-reworks-status | an automation test run proves a Renewal pick saves at once and the status and Last renewal are worked out again from it: None on an auto-renewing document past its End date reads Expired with a blank Last renewal, and Auto picked on an already-past-retention-risk document reads Active with its Last renewal worked out, and the retention timer that runs that night does not erase it. The same run's stored read confirms the change writes no history, audit, log or activity row | test | test: read the document row and the message/document returned by the Legal Repository \| Update op (`op: 'renewal'`), before and after each pick, and the retention run's own output that night | legal-repository-document.set-renewal.r.a-picked-renewal-is-saved, legal-repository-document.set-renewal~legal-repository-document.history.none | proof.repository-details-renewal-picked-reworks-status | none | test | ua:automation-agent | none: one document, one Renewal pick at a time, one retention run | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-renewal~legal-repository-document.history.none | this slice only wires the already-built Renewal `FieldPicker` to the already-built Update op's `renewal` case; the op's write step for `renewal` sets only `renewal`, `autoRenewalEndedOn`, `eraseNotBefore` and `lastUpdated` on the document row itself, the same shape as every other Document Field save, and writes no history, audit, log or activity row | see legal-repository-document.history.none | a Legal user picks Auto, Manual or None in a document's Renewal field on screen.repository-details | task:test-renewal-picked-reworks-status |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
