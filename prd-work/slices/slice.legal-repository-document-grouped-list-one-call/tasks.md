---
id: tasks.legal-repository-document-grouped-list-one-call
kind: tasks
slice: slice.legal-repository-document-grouped-list-one-call
change: chg.2026-11-19.repository-grouped-list-one-call
planned_by: planner-lb921
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Tasks: slice.legal-repository-document-grouped-list-one-call

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 1 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 4 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 4 to 8 | weigh.py, the size sum in SKILL.md |
| first range | 4 to 8 | size-first.json |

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
None: nothing needs building. The code already does what the row's own text now says. Frontend:
commit ea923082 on this branch (PR #807, already merged into it) in `fe:clavia/repository/RepositoryListScreen.tsx`
("if (!seed) return", "This group could not be loaded.", "seededWith.current?.asked === asked &&
seededWith.current.seed === seed") and `fe:clavia/repository/repositoryView.ts`, proven by
`RepositoryListScreen.groupRowsSeed.dom.test.ts`, 4/4 passing (today.md claims t.08 to t.12).
Backend: automation "Legal Repository List" (`6af6f0d52b51f02afcc9084b`) already answers
`firstGroups`/`groupLimit` with `groupRows`, live on QA as v52, deployment 39
(`be:docs/automations/legal-repository-list-group-rows.md` "Live on QA (List v52, deployment 39)"),
proven by a real server-side fixture run, with a group whose rows fail to build left out of
`groupRows` while the others still answer (today.md claims t.01 to t.07).

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.r.the-list-loads-as-the-intake-list-does  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-list-scrolls-in-batches-of-25  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
     proof.repository-shared-address-opens-the-same-list  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
     proof.repository-a-failed-read-and-a-re-sort  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
     proof.repository-grouped-batches-survive-a-background-refetch  proves: legal-repository-document.r.the-list-loads-as-the-intake-list-does
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-screen-repository-scroll-batches-of-25 | a screen test proves the Repository list re-checks: it loads 25 documents a time, shows Loading… then Loading more…, each document once in order, and ties at the batch edge survive a sort, with no page number or scroll position in the address | test | test: scroll a 32-document Repository list to its end, sort by Status, scroll to its end again | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-list-scrolls-in-batches-of-25 | none | test | ua:test-author-agent | none: drives the screen only; the batch size is the rule's own number, proven by the scenario, not set by this task | none |
| task:test-run-repository-scroll-batches-of-25 | a test run proves the documents read behind that scroll sends one batch at a time, ordered createdOn newest first then row id, and a sort by Status sends a newly sorted read rather than sorting rows already in the browser | test | test: the documents reads the scroll-and-sort scenario sends | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-list-scrolls-in-batches-of-25 | none | test | ua:automation-agent | none: reads the slice's own seeded fixture only | none |
| task:test-screen-repository-shared-address-opens-list | a screen test proves a copied address opens with the same filter tick and search text, scrolled back to the top on its own matching rows, and Clear filters keeps the search and returns to the top | test | test: Ravi filters and searches the list, Ana opens his copied address and clears filters | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-shared-address-opens-the-same-list | none | test | ua:test-author-agent | none: drives two screens only | none |
| task:test-run-repository-shared-address-opens-list | a test run proves the search box's typing sends exactly one documents read, after typing stops, never a read a letter | test | test: the documents reads the shared-address scenario's typing sends | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-shared-address-opens-the-same-list | none | test | ua:automation-agent | none: reads the slice's own seeded fixture only | none |
| task:test-screen-repository-failed-read-and-re-sort | a screen test proves a failed batch shows "More could not be loaded." with Retry while earlier rows stay, a sort by Name never empties or resizes the table, and a failed first read or a failed count shows an error line, never an empty-list message or a 0 count | test | test: fail one batch, one sort's read and one count read, in turn, on the Repository list | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-a-failed-read-and-a-re-sort | none | test | ua:test-author-agent | none: drives the screen, with the test browser's own failed reads | none |
| task:test-run-repository-failed-read-and-re-sort | a test run proves the Name sort sends a server read sorted by name instead of sorting the 32 rows already in the browser, and a Status chip tick sends a count read even while every documents read is failing | test | test: the sorted and count reads the failed-read-and-re-sort scenario sends | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-a-failed-read-and-a-re-sort | none | test | ua:automation-agent | none: reads the slice's own seeded fixture only | none |
| task:test-screen-repository-grouped-batches-background-refetch | a screen test proves a grouped Repository list's 5 groups and their first rows come from the one List call that opened the grouped view, and after a background refetch (a tab switch and back) the same groups, counts and rows still show, with no group empty, no row repeated, no group's own error and no page-wide error | test | test: group the Repository list by Counterparty, then switch tabs and back | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-grouped-batches-survive-a-background-refetch | none | test | ua:test-author-agent | none: drives the screen only; the grouping already hides empty groups by an unchanged rule | none |
| task:test-run-repository-grouped-batches-background-refetch | a test run proves the one combined List call that opens the grouped view answers groupRows for the first groups, and the one background re-read a refocus triggers answers with the same groups' rows, never leaving an older read's rows behind | test | test: the documents reads the grouped-view and background-refetch scenario sends | legal-repository-document.r.the-list-loads-as-the-intake-list-does | proof.repository-grouped-batches-survive-a-background-refetch | none | test | ua:automation-agent | none: reads the slice's own seeded fixture only | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | the code already loads, scrolls, re-sorts, keeps its address and shows loading and error states this way, grouped or not: an unseeded group falls through to its own fallback call, that group alone shows its own "could not be loaded" line with Retry, and a group already seeded takes a new page answer's rows instead of its old ones. Already true on this branch (PR, commit ea923082 of RepositoryListScreen.tsx and repositoryView.ts, today.md claims t.08 to t.12) and in the backend automation already deployed to QA (today.md claims t.01 to t.07) | fe:clavia/repository/RepositoryListScreen.tsx "seededWith.current?.asked === asked && seededWith.current.seed === seed" | the actor.lawyer screen.repository-list journeys the slice's 4 proofs run: plain scroll/sort, a shared address, a failed read plus re-sort, and a background refetch of a grouped page | task:test-screen-repository-grouped-batches-background-refetch |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 5000 | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_39.QA.json:980 | legal_repository_document | left out: out of slice: slice.legal-repository-document-grouped-list-scale-hardening (hp.groups-and-first-groups-truncated-at-5000-document-cap already caps groups/facets at 5000 before this slice; this slice is the first time that set also decides the firstGroups/groupLimit fast path, but fixing the cap is explicitly deferred to that out-of-slice hard part) |
| 500 | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_39.QA.json:1246 | legal_repository_import | left out: a different read ("The caller's files being checked", an in-process-import count), unrelated to the grouped list read this slice changes, and already in place before this slice |
| 5000 | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json:1014 | legal_repository_document | left out: out of slice: slice.legal-repository-document-grouped-list-scale-hardening (same cap as above, now at the current QA export) |
| 500 | be:docs/automations/exports/6af6f0d52b51f02afcc9084b_51.QA.json:1280 | legal_repository_import | left out: the same unrelated in-process-import read as above, in the current QA export |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:685 | legal_repository_document | left out: out of slice: slice.legal-repository-document-grouped-list-scale-hardening (same cap, in the linked-solution export) |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:856 | legal_counterparty_name | left out: a different read ("The stored counterparty names"), used to join a counterparty id to its name, unrelated to the grouped read or its firstGroups/groupLimit fast path this slice adds |
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:911 | legal_request | left out: a different read, joining a request's counterparty name, unrelated to the grouped read or its firstGroups/groupLimit fast path this slice adds |
| 500 | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json:1119 | legal_repository_import | left out: the same unrelated in-process-import read as above, in the linked-solution export |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
