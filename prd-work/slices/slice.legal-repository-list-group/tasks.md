---
id: tasks.legal-repository-list-group
kind: tasks
slice: slice.legal-repository-list-group
change: chg.2026-11-14.legal-repository-list-group
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-list-group

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 2 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 3 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 3 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 3 | size-first.json |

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
None: the code app already groups one level and names each header with its count (section 4); which groups show, their A to Z order and their counts come from the tenant automation Legal Repository | List, which runs today and the tests re-check, not change.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.a-group-header-says-its-name-and-count  (chg.md changed)
     legal-repository-document.r.one-level-of-grouping  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-grouped-by-type  proves: legal-repository-document.r.one-level-of-grouping
     proof.repository-grouped-by-counterparty-hides-empty-groups  proves: legal-repository-document.r.one-level-of-grouping
     proof.repository-group-header-says-name-and-count  proves: legal-repository-document.r.a-group-header-says-its-name-and-count
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-grouped-by-type | a screen test proves grouped by Type the button reads Group: Type, one level of headers shows in A to Z order with Other in its place, the Type column is gone, rows sit newest Created on first and follow an End date sort; the Group menu offers only Counterparty and Type, picking Counterparty replaces Type, and × takes grouping off | test | test: Ana groups /repository by Type, sorts, regroups by Counterparty, then removes grouping | legal-repository-document.r.one-level-of-grouping | proof.repository-grouped-by-type | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-grouped-by-counterparty-hides-empty | a screen test proves grouped by Counterparty the headers show A to Z with one No counterparty group, a filter leaves only the groups that still hold a document, and a search leaves only the groups whose documents match | test | test: Ana groups /repository by Counterparty, ticks a Status, unticks it and searches | legal-repository-document.r.one-level-of-grouping | proof.repository-grouped-by-counterparty-hides-empty-groups | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-group-header-name-and-count | a screen test proves each group header shows its chevron, name, count and ⋯, and its accessible name gives the name and the count in words, singular for one document | test | test: Ana tabs onto the group headers of /repository grouped by Counterparty | legal-repository-document.r.a-group-header-says-its-name-and-count | proof.repository-group-header-says-name-and-count | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.one-level-of-grouping | the code already offers Counterparty and Type as one level of grouping kept in the address, drops the grouped column from the table, names a blank counterparty No counterparty, and draws the groups the List answer gives, in the current sort and filters | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" | the route /repository opened by a Legal user (actor.lawyer Ana) with the proof's documents, Group then Type or Counterparty picked; the proofs' tests run it | task:test-grouped-by-type |
| legal-repository-document.r.a-group-header-says-its-name-and-count | the code already draws each header with a chevron, the group's name, its count and a ⋯, and gives screen readers the name and the count in words, singular for one | fe:clavia/repository/RepositoryListScreen.tsx "documentsWord(g.count)" | the route /repository grouped by Counterparty by a Legal user (actor.lawyer Ana), focus moved onto the headers with Tab; the proof's test runs it | task:test-group-header-name-and-count |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question.
- Which groups show, their order and their counts are made by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the screen tests re-check what it answers. Sync its export into backend/entities/ before a later change to it.
