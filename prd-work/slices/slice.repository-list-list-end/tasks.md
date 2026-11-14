---
id: tasks.repository-list-list-end
kind: tasks
slice: slice.repository-list-list-end
change: chg.2026-11-14.repository-list-list-end
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.repository-list-list-end

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 1 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 3 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 6 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 6 | size-first.json |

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
None: the code app already loads, scrolls, keeps the address and fails as the Intake list does (section 4); the batches and their order come from the tenant automation Legal Repository | List, which runs today and the test runs re-check, not change.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.the-list-loads-as-the-intake-list-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-list-scrolls-in-batches-of-25  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
     proof.repository-shared-address-opens-the-same-list  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
     proof.repository-a-failed-read-and-a-re-sort  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-scrolls-in-batches-screen | a screen test proves while the first read is held the table shows Loading… and no empty-list words, then one batch of rows shows, the foot reads Loading more… while the next read is out, and at the end every document shows once; after a Status sort the tied rows across the batch edge show once each; there is no Previous, Next or page number | test | test: Ana scrolls /repository to the end, sorts by Status and scrolls again | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-list-scrolls-in-batches-of-25 | none | test | ua:test-author-agent | none: the proof itself sets how many rows are read and in what batches | none |
| task:test-scrolls-in-batches-run | a test run proves the rows shown, batch by batch, follow a run-time query of legal_repository_document ordered by createdOn newest first then the row id, and after the Status sort by status then the row id, with none repeated or skipped at the batch edge | test | test: run-time query of legal_repository_document in the list's order beside each batch | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-list-scrolls-in-batches-of-25 | none | test | ua:automation-agent | none: each query reads only the documents the setup adds | none |
| task:test-shared-address-screen | a screen test proves Ana opening Ravi's copied address gets the same filter and search with the table at the top, scrolls to the same documents, and after Clear filters the search stays and the table goes back to the top | test | test: Ravi filters, searches and scrolls /repository and copies the address; Ana opens it | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-shared-address-opens-the-same-list | none | test | ua:test-author-agent | none: one list opened from one address | none |
| task:test-shared-address-run | a test run proves the top row and the rows at the end of Ana's scroll match a run-time query of legal_repository_document with the address's filter and search, ordered by createdOn newest first then the row id | test | test: run-time query of legal_repository_document with the shared address's filter and search | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-shared-address-opens-the-same-list | none | test | ua:automation-agent | none: each query reads only the documents the setup adds | none |
| task:test-failed-read-and-re-sort-screen | a screen test proves a failed second batch shows More could not be loaded. with Retry while the first rows stay, Retry brings the rest once each, and a Name sort never empties the table nor changes a column's width while it is read | test | test: Ana scrolls /repository with the test browser failing one read, presses Retry, then sorts by Name | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-a-failed-read-and-a-re-sort | none | test | ua:test-author-agent | none: the proof itself sets how many rows are read | none |
| task:test-failed-read-and-re-sort-run | a test run proves after the Name sort the rows follow a run-time query of legal_repository_document ordered by name A to Z then the row id, at the first batch and at the end of the scroll | test | test: run-time query of legal_repository_document ordered by name beside the re-sorted list | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-a-failed-read-and-a-re-sort | none | test | ua:automation-agent | none: each query reads only the documents the setup adds | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | the code already reads one batch at a time through the Intake list's shared ScrollMore foot, reads the next only while the last says there is more, waits for Retry after a failed batch, keeps the rows on screen faded while a new sort, filter or search is read, and keeps every filter, the search, the sort and the grouping in the page address | fe:clavia/repository/RepositoryListScreen.tsx "<ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore}" | the route /repository opened by a Legal user (actor.lawyer Ana or Ravi) with more documents than one batch, scrolled to the end, re-sorted, shared by address, and with a failed read; the proofs' tests run it | task:test-scrolls-in-batches-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question.
- The batches, their order and the tie-break by row id are made by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the three automation-agent test runs re-check it. Sync its export into backend/entities/ before a later change to it.
