---
id: tasks.legal-repository-document-set-type
kind: tasks
slice: slice.legal-repository-document-set-type
change: chg.2026-11-14.legal-repository-document-set-type
planned_by: planner-1
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-document-set-type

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
None: the code already does it. The Update automation's `type` op already holds the closed 8-value set and the refusal/no-op (today.md t.01), and the page already wires the Type row to it: `FieldPicker cell value={d.type} options={TYPE_OPTIONS} disabled={saving} onPick={(v) => void run('type', v)}` with `TYPE_OPTIONS = REPOSITORY_TYPES.map(...)` reusing the list's own 8-value set (today.md t.02, rules-in-code.md). Nothing here needs to change; the two rules are re-checked by the test tasks below.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-type~legal-repository-document.history.none  (cases.md)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-type-dropdown-offers-eight-and-saves  proves: legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types, legal-repository-document.set-type.r.a-picked-type-is-saved
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-type-dropdown-offers-eight | a screen test proves the Type dropdown offers Mutual NDA, One-way NDA, MSA, DPA, SoW, Order Form, Notice of Non-renewal, then Other, ticked on the current value, with no blank choice, and that picking DPA closes the dropdown and shows "Type set to DPA by Meera Rao." | test | test: open the Type dropdown on a document whose matcher left it as Other, then pick DPA | legal-repository-document.set-type.r.the-dropdown-offers-the-eight-types | proof.repository-details-type-dropdown-offers-eight-and-saves | none | test | ua:test-author-agent | none: one document, one Type field | none |
| task:test-type-picked-saved-stored | an automation test run proves the stored Type is DPA after the pick, Last updated moved, and the document writes no history row | test | test: read the document row's stored type, lastUpdated and history after the same pick | legal-repository-document.set-type.r.a-picked-type-is-saved, legal-repository-document.set-type~legal-repository-document.history.none | proof.repository-details-type-dropdown-offers-eight-and-saves | task:test-type-dropdown-offers-eight | test | ua:automation-agent | none: one document, one Type field | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-type~legal-repository-document.history.none | the change only wires the Type dropdown and control to the server's existing closed set and refusal (today.md t.01, t.02); it adds no history, audit, log or activity row and copies no value into one — the Update automation's `type` op writes only `type` and `lastUpdated`, as it does today | see legal-repository-document.history.none | Meera, a Legal Admin, picks a type on screen.repository-details.type-option | task:test-type-picked-saved-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question (questions.md: "None: no one-way doors").
