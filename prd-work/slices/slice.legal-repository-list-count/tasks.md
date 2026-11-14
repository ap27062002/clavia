---
id: tasks.legal-repository-list-count
kind: tasks
slice: slice.legal-repository-list-count
change: chg.2026-11-14.legal-repository-list-count
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-list-count

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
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
None: the code app already draws All N and clears only the filters (section 4); the count itself comes from the tenant automation Legal Repository | List, which runs today and is re-checked by the test, not changed.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.all-n-clears-filters-only  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-all-n-clears-only-the-filters  proves: legal-repository-document.r.all-n-clears-filters-only
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-all-n-clears-only-filters-screen | a screen test proves that after All is pressed the button still reads All with the same count, the Source and End date chips read their bare names with nothing ticked, Clear filters is gone, and the search, the grouping and the sort stay | test | test: Ana sets a group, a sort, a search and two filters on /repository, then presses All | legal-repository-document.r.all-n-clears-filters-only | proof.repository-all-n-clears-only-the-filters | none | test | ua:test-author-agent | none: the test opens one list of the few documents its setup adds | none |
| task:test-all-n-clears-only-filters-run | a test run proves the All count equals a run-time query of legal_repository_document for the documents Ana can see, and that pressing All writes no record | test | test: run-time read of legal_repository_document beside the All count before and after the press | legal-repository-document.r.all-n-clears-filters-only | proof.repository-all-n-clears-only-the-filters | none | test | ua:automation-agent | none: the query reads only the documents the setup adds to an empty test Repository | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.all-n-clears-filters-only | the code already does it: the All button writes the address with only the filters set to none, so the search, the grouping and the sort stay; its number is the List answer's all, read from the server and never counted in the browser | fe:clavia/repository/RepositoryListScreen.tsx "const clearFilters = () => setList({ filters: NO_FILTERS })" | the route /repository opened by a Legal user (actor.lawyer Ana), with a search typed, a grouping and a sort set and filter ticks on, then All pressed; the proof's test runs it | task:test-all-n-clears-only-filters-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question.
- The count N is made by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the automation-agent test run re-checks it. Sync its export into backend/entities/ before a later change to it.
