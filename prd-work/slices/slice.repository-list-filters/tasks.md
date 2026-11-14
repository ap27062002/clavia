---
id: tasks.repository-list-filters
kind: tasks
slice: slice.repository-list-filters
change: chg.2026-11-14.repository-list-filters
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.repository-list-filters

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 3 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 7 | weigh.py, the size sum in SKILL.md |
| first range | 4 to 7 | size-first.json |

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
| code-app: Legal Brain app | page | a chip menu lists a ticked value no document has now with a count of 0 so it can be unticked, a case the book does not name; it stays or goes by the PM's answer to q.repository-list-ticked-value-no-document-has | fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.repository-list.k.ticked-value-no-document-has  (cases.md)
     legal-repository-document.r.a-chip-offers-only-values-in-use  (chg.md changed)
     legal-repository-document.r.chips-or-within-and-and-across  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-chips-offer-only-values-in-use  proves: legal-repository-document.r.a-chip-offers-only-values-in-use
     proof.repository-ticks-or-within-a-chip-and-across-chips  proves: legal-repository-document.r.chips-or-within-and-and-across
     proof.repository-chip-menus-open-and-close  proves: legal-repository-document.r.chips-or-within-and-and-across
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:ticked-value-no-document-has-follows-the-answer | in app/src/clavia/repository/RepositoryListScreen.tsx (ConnectedList, the chip menu options), a value ticked in the address that no document has now follows the PM's answer to q.repository-list-ticked-value-no-document-has: with the recommended answer it stays listed with 0 so it can be unticked, as built; with another answer it is left out or comes off the way the answer says; every other value still comes only from the List answer's counts, so a chip offers only values in use; callers: the options list is local to ConnectedList in RepositoryListScreen.tsx; FilterPop in app/src/clavia/shared/Menus.tsx is shared and not changed | frontend | code-app: Legal Brain app | screen.repository-list.k.ticked-value-no-document-has, legal-repository-document.r.a-chip-offers-only-values-in-use | proof.repository-chips-offer-only-values-in-use | none | page | ua:code-app-agent | none: builds the menu from the answer already read, reads no data | q.repository-list-ticked-value-no-document-has |
| task:test-chips-offer-values-in-use-screen | a screen test proves without scrolling the Status, Source, Counterparty and Type menus offer exactly the values some added document has, with their counts, in A to Z order for Counterparty and Type, Other in its place, and no value no document has; In process rows show at the top and are not counted | test | test: Ana opens the four value chips on /repository without scrolling | legal-repository-document.r.a-chip-offers-only-values-in-use, screen.repository-list.k.ticked-value-no-document-has | proof.repository-chips-offer-only-values-in-use | task:ticked-value-no-document-has-follows-the-answer | test | ua:test-author-agent | none: the test reads the menus of one list | q.repository-list-ticked-value-no-document-has |
| task:test-chips-offer-values-in-use-run | a test run proves each chip's values and counts match a run-time query of legal_repository_document, including the counterparties and types on the batch documents the menus never scrolled to, and that the menus come from the List answer, not from the rows read | test | test: run-time query of legal_repository_document values and counts beside the four chip menus | legal-repository-document.r.a-chip-offers-only-values-in-use | proof.repository-chips-offer-only-values-in-use | task:ticked-value-no-document-has-follows-the-answer | test | ua:automation-agent | none: one grouped query on the documents the setup adds | q.repository-list-ticked-value-no-document-has |
| task:test-ticks-or-within-and-across-screen | a screen test proves each tick applies at once with no other press, two ticks in one chip show documents with either value and the chip reads its first value +1, ticks in two chips show documents with both, a search narrows further, and Clear filters empties all five chips while the search stays | test | test: Ana ticks values in several chips on /repository, searches, then presses Clear filters | legal-repository-document.r.chips-or-within-and-and-across | proof.repository-ticks-or-within-a-chip-and-across-chips | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-ticks-or-within-and-across-run | a test run proves after each tick the rows shown equal a run-time query of legal_repository_document with OR within a chip and AND across chips, and that ticking writes no record | test | test: run-time query of legal_repository_document for each tick set beside the list | legal-repository-document.r.chips-or-within-and-and-across | proof.repository-ticks-or-within-a-chip-and-across-chips | none | test | ua:automation-agent | none: each query reads only the documents the setup adds | none |
| task:test-chip-menus-open-and-close | a screen test proves each chip's menu opens directly under it with no text box, a click outside, Escape or a second click closes it ticking nothing, and clicking another chip closes the first menu and opens its own | test | test: Ana opens and closes the five chips on /repository | legal-repository-document.r.chips-or-within-and-and-across | proof.repository-chip-menus-open-and-close | none | test | ua:test-author-agent | none: opens menus on one list | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.chips-or-within-and-and-across | the code already applies a tick at once by writing it into the address, with no Apply, labels a chip with its first value and +N, and sends the ticks of all five chips to List together; List matches any value within a chip and every chip together, re-checked by the test run | fe:data/repository.ts "filters: state.filters," | the route /repository opened by a Legal user (actor.lawyer Ana) with the proof's documents, values ticked in several chips and a search typed; the proofs' tests run it | task:test-ticks-or-within-and-across-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- task:ticked-value-no-document-has-follows-the-answer and the two tests of proof.repository-chips-offer-only-values-in-use wait on q.repository-list-ticked-value-no-document-has (two-way, screen words only, open, default wait). The recommended answer is what the code does now, so with it the build task changes no code.
- Which values each chip offers, their counts and A to Z order, and OR within a chip with AND across, are made by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the two automation-agent test runs re-check it. Sync its export into backend/entities/ before a later change to it.
