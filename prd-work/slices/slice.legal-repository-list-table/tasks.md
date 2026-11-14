---
id: tasks.legal-repository-list-table
kind: tasks
slice: slice.legal-repository-list-table
change: chg.2026-11-14.legal-repository-list-table
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-list-table

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 3 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 5 | weigh.py, the size sum in SKILL.md |
| first range | 4 to 5 | size-first.json |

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
| code-app: Legal Brain app | page | the details page opens in place and Escape and ← Repository give the list back as it was, but it has no × yet, which the rule names as a third way back | fe:clavia/repository/RepositoryDocumentPage.tsx "BackLink to={back}" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.cut-text-shows-in-full-on-hover  (chg.md changed)
     legal-repository-document.r.status-and-source-show-their-icon  (chg.md changed)
     legal-repository-document.r.the-details-page-opens-in-place  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-status-and-source-show-their-icons  proves: legal-repository-document.r.status-and-source-show-their-icon
     proof.repository-long-text-is-cut-and-shows-on-hover  proves: legal-repository-document.r.cut-text-shows-in-full-on-hover
     proof.repository-details-opens-in-place-and-gives-the-list-back  proves: legal-repository-document.r.the-details-page-opens-in-place
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:details-page-gets-its-close | in app/src/clavia/repository/RepositoryDocumentPage.tsx, the details page gets a × beside its title that goes back to /repository with the list's address from the navigation state, the same way as ← Repository and Escape, so filters, search, grouping and sort come back as they were; Escape keeps leaving the page only when no open menu took the key first (the defaultPrevented check stays); callers: RepositoryDocumentPage in app/src: App.tsx route /repository/:documentId only | frontend | code-app: Legal Brain app | legal-repository-document.r.the-details-page-opens-in-place | proof.repository-details-opens-in-place-and-gives-the-list-back | none | page | ua:code-app-agent | none: a button on a page already read, it reads no more data | none |
| task:test-status-and-source-icons | a screen test proves in the Source and Status menus each value shows its own icon before the word, all different, and each row's Source and Status cells show the same icon as that value in the menu | test | test: Ana opens the Source and Status chips on /repository and reads each row | legal-repository-document.r.status-and-source-show-their-icon | proof.repository-status-and-source-show-their-icons | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-long-text-cut-shows-on-hover | a screen test proves at desktop and phone widths a long name and a long counterparty end in … and show in full on hover, the short cells show whole, no text spills past its cell and no row is taller than the others, and every toolbar control sits inside the window | test | test: Ana rests the pointer on a long Name and Counterparty on /repository at two window widths | legal-repository-document.r.cut-text-shows-in-full-on-hover | proof.repository-long-text-is-cut-and-shows-on-hover | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-details-in-place-screen | a screen test proves a row click opens the details page in place of the list with the rail kept, the first Escape closes only the open Renewal dropdown, and the second Escape, ← Repository and × each bring the list back grouped, sorted, filtered and searched as it was | test | test: Ana opens a document from a grouped, sorted, filtered and searched /repository and goes back three ways | legal-repository-document.r.the-details-page-opens-in-place | proof.repository-details-opens-in-place-and-gives-the-list-back | task:details-page-gets-its-close | test | ua:test-author-agent | none: one document opened, one list read back | none |
| task:test-details-in-place-stored | a test run proves by a run-time read that the document's Renewal is unchanged after the dropdown was opened and closed with Escape | test | test: run-time read of the document's legal_repository_document row after the details page round trip | legal-repository-document.r.the-details-page-opens-in-place | proof.repository-details-opens-in-place-and-gives-the-list-back | task:details-page-gets-its-close | test | ua:automation-agent | none: one row read by id | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.cut-text-shows-in-full-on-hover | the code already cuts a cell's text that does not fit with … and puts the full text in the cell's title, so it shows on hover; a blank cell shows a dash | fe:clavia/repository/RepositoryListScreen.tsx "title={text}" | the route /repository opened by a Legal user (actor.lawyer Ana) with a document whose name and counterparty are long, at desktop and phone widths; the proof's test runs it | task:test-long-text-cut-shows-on-hover |
| legal-repository-document.r.status-and-source-show-their-icon | the code already draws Status and Source cells through StatusCell and SourceCell, which put the same icon before the word as the chip menus do | fe:clavia/repository/RepositoryListScreen.tsx "return <StatusCell status={r.status} label={r.statusLabel} />" | the route /repository opened by a Legal user (actor.lawyer Ana) with documents of every source and status, Source and Status chips opened; the proof's test runs it | task:test-status-and-source-icons |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Nothing waits on a person: depth full was chosen (dec.2026-11-12.repository-depth), and the slice has no open question.
- proof.repository-details-opens-in-place-and-gives-the-list-back opens the Renewal dropdown on screen.repository-details. That field comes with feat.repository-details (no slice folder yet); the details page here is a placeholder. So the two details tests can pass only after that page is built; until then rule-differs:screen.repository-list.how-records-open stays open. task:details-page-gets-its-close adds the × to today's page; the details layout work must keep it.
- The rows the list draws come from the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json; nothing here changes it.
