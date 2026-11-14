---
id: tasks.repository-list-column-sort
kind: tasks
slice: slice.repository-list-column-sort
change: chg.2026-11-14.repository-list-column-sort
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.repository-list-column-sort

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 3 | section 4 |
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
None: the code app already sorts by every heading and keeps the default order (section 4); blanks last both ways is done by the tenant automation Legal Repository | List, which runs today and the test re-checks, not changes.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.repository-list.k.default-sort-no-heading  (cases.md)
     screen.repository-list.k.sorted-column-grouped-away  (cases.md)
     legal-repository-document.r.every-heading-sorts-and-blanks-go-last  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-grouped-by-type  proves: legal-repository-document.r.one-level-of-grouping
     proof.repository-grouped-by-counterparty-hides-empty-groups  proves: legal-repository-document.r.one-level-of-grouping
     proof.repository-every-heading-sorts-blanks-last  proves: legal-repository-document.r.every-heading-sorts-and-blanks-go-last
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-every-heading-sorts-blanks-last | a screen test proves on opening, with no heading pressed, the rows are newest Created on first; End date sorts ascending with the arrow, then turned round, then back, with the document with no End date last every time; Counterparty sorts both ways with the blank last; and Name, Type, Status and Source each sort | test | test: Ana presses each heading of /repository in turn | legal-repository-document.r.every-heading-sorts-and-blanks-go-last, screen.repository-list.k.default-sort-no-heading | proof.repository-every-heading-sorts-blanks-last | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-sort-grouped-by-type | a screen test proves grouped by Type the Type column is gone, rows inside a group sit newest Created on first and follow an End date press; the Group menu offers only Counterparty and Type, and × takes grouping off | test | test: Ana groups /repository by Type and presses the End date heading | legal-repository-document.r.one-level-of-grouping, screen.repository-list.k.sorted-column-grouped-away | proof.repository-grouped-by-type | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-sort-grouped-by-counterparty | a screen test proves grouped by Counterparty the headers show A to Z with one No counterparty group, and a filter or a search leaves only the groups that still hold a document | test | test: Ana groups /repository by Counterparty, ticks a Status, unticks it and searches | legal-repository-document.r.one-level-of-grouping | proof.repository-grouped-by-counterparty-hides-empty-groups | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.every-heading-sorts-and-blanks-go-last | the code already makes each heading a sort button: a new column sorts ascending, the same one turns round, no press goes back to unsorted, and the field and direction go to List, whose answer puts blanks last both ways | fe:clavia/repository/repositoryView.ts "now.dir === 'asc' ? 'desc' : 'asc'" | the route /repository opened by a Legal user (actor.lawyer Ana) with the proof's documents, one of them with no End date and no counterparty, headings pressed in turn; the proof's test runs it | task:test-every-heading-sorts-blanks-last |
| screen.repository-list.k.default-sort-no-heading | the code already opens the list newest first by Created on, a field with no heading, and leaves that default out of the address | fe:data/repository.ts "DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" | the route /repository opened by a Legal user (actor.lawyer Ana) with no heading pressed; the proof's test reads the opening order | task:test-every-heading-sorts-blanks-last |
| screen.repository-list.k.sorted-column-grouped-away | the code already drops the grouped column from the table while rows inside each group keep the current sort | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" | the route /repository grouped by Type by a Legal user (actor.lawyer Ana), then the End date heading pressed; the proof's test runs it | task:test-sort-grouped-by-type |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and both other rows are answered by decided rules.
- proof.repository-grouped-by-type and proof.repository-grouped-by-counterparty-hides-empty-groups are also proofs of slice.legal-repository-list-group; the same Test Studio case may serve both slices.
- Blanks last in both directions is done by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and the screen test re-checks the order it answers. Sync its export into backend/entities/ before a later change to it.
