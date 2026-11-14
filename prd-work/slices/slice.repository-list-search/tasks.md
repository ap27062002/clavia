---
id: tasks.repository-list-search
kind: tasks
slice: slice.repository-list-search
change: chg.2026-11-14.repository-list-search
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.repository-list-search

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
| range | 1 to 1 | weigh.py, the size sum in SKILL.md |
| first range | 1 to 1 | size-first.json |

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
None: the code app already sends the trimmed search with the filters and keeps it through Clear filters and All N (section 4); the match on name, counterparty and type in any case is done by the tenant automation Legal Repository | List, which runs today and the test re-checks, not changes.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.search-matches-name-counterparty-and-type  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-search-name-counterparty-and-type  proves: legal-repository-document.r.search-matches-name-counterparty-and-type
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-search-name-counterparty-and-type | a screen test proves a search matches a document by its counterparty or its type even when its name lacks the word, in any case, together with a ticked Status; Clear filters and All keep the search; Escape empties the box and every document shows again | test | test: Ana searches /repository by counterparty, type and name words in several cases | legal-repository-document.r.search-matches-name-counterparty-and-type | proof.repository-search-name-counterparty-and-type | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.search-matches-name-counterparty-and-type | the code already sends the typed text, trimmed, to List with the filters, so the server matches it with them; Escape empties it; it lives in the address as q, which Clear filters and All N leave alone; List matches the name, the counterparty and the type in any case | fe:data/repository.ts "search: state.q.trim()," | the route /repository opened by a Legal user (actor.lawyer Ana) with the proof's documents, words typed in Search documents in several cases, a Status ticked, Clear filters and All pressed; the proof's test runs it | task:test-search-name-counterparty-and-type |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question.
- The match on name, counterparty and type in any case is done by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the screen test re-checks what it answers. Sync its export into backend/entities/ before a later change to it.
