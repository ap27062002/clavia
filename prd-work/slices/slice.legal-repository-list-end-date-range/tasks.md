---
id: tasks.legal-repository-list-end-date-range
kind: tasks
slice: slice.legal-repository-list-end-date-range
change: chg.2026-11-14.legal-repository-list-end-date-range
planned_by: task-planner-repo-list
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-list-end-date-range

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-list | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 4 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 2 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 4 | <book>/proofs.md |
| build items | 1 | section 2 |
| layers | 1 | page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 5 to 7 | weigh.py, the size sum in SKILL.md |
| first range | 5 to 7 | size-first.json |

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
| code-app: Legal Brain app | page | the End date menu draws an × beside a chosen range ("Remove the range") that no book row names; it stays or goes by the PM's answer to q.repository-list-range-taken-off-alone | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onChange({ ...value, from: '', to: '' })}" | fe |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     screen.repository-list.k.range-taken-off-alone  (cases.md)
     legal-repository-document.r.a-custom-range-includes-both-ends  (chg.md changed)
     legal-repository-document.r.end-date-windows-count-from-today  (chg.md changed)
     legal-repository-document.r.today-is-the-persons-own-date  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-end-date-windows-from-today  proves: legal-repository-document.r.end-date-windows-count-from-today
     proof.repository-today-is-the-browsers-own-date  proves: legal-repository-document.r.today-is-the-persons-own-date
     proof.repository-custom-range-picked-backwards-includes-both-ends  proves: legal-repository-document.r.a-custom-range-includes-both-ends
     proof.repository-custom-range-starts-over-goes-back-and-replaces  proves: legal-repository-document.r.a-custom-range-includes-both-ends
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:end-date-range-x-follows-the-answer | in app/src/clavia/repository/RepositoryListScreen.tsx (EndDateMenu), the way a chosen custom range comes off alone follows the PM's answer to q.repository-list-range-taken-off-alone: with the recommended answer the × beside the range stays as built and takes off only the range, keeping the windows and the other chips; with another answer the × goes and the range comes off the way the answer says; the range itself (both ends included, swapped when picked backwards, a third click starts over, Back keeps the old range) is already built and must not change; callers: EndDateMenu in app/src: RepositoryListScreen.tsx only | frontend | code-app: Legal Brain app | screen.repository-list.k.range-taken-off-alone, legal-repository-document.r.a-custom-range-includes-both-ends | proof.repository-custom-range-starts-over-goes-back-and-replaces | none | page | ua:code-app-agent | none: a menu control on the list already read, it reads no data | q.repository-list-range-taken-off-alone |
| task:test-end-date-windows-screen | a screen test proves the End date menu lists In the next 90 days, Later, Already passed and No end date of its own with their counts, then Custom range…; ticking two windows shows exactly the documents inside them (day 90 in, day 91 out) and the chip reads the first window +1; adding No end date of its own adds the documents with no end date | test | test: Ana opens the End date chip on /repository and ticks windows | legal-repository-document.r.end-date-windows-count-from-today | proof.repository-end-date-windows-from-today | none | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | none |
| task:test-end-date-windows-run | a test run proves that when the End date menu is read the browser has sent at most two reads of documents, each one batch, so the oldest documents were never read as rows, and that the window counts match a run-time query of legal_repository_document from the browser's today | test | test: run-time read of the List calls and of legal_repository_document while Ana reads the End date menu | legal-repository-document.r.end-date-windows-count-from-today | proof.repository-end-date-windows-from-today | none | test | ua:automation-agent | none: the proof itself bounds the reads the menu may cost | none |
| task:test-today-is-the-browsers-date | a screen test proves that with the browser in Pacific/Kiritimati the menu counts Harbour Lease under Already passed and the calendar marks the browser's own date as today, and in Pacific/Pago_Pago the same document counts under In the next 90 days; both time zones never give the same answer | test | test: Ana opens the End date menu on /repository in two browser time zones | legal-repository-document.r.today-is-the-persons-own-date | proof.repository-today-is-the-browsers-own-date | none | test | ua:test-author-agent | none: one document, two list opens | none |
| task:test-custom-range-picked-backwards | a screen test proves the calendar replaces the option list in the same menu, starts weeks on Monday and marks today; picking the later day first then the earlier one swaps them, Apply turns on, and after Apply the chip reads the range and the list shows exactly the documents ending on either end day and between | test | test: Ana picks a custom End date range backwards on /repository | legal-repository-document.r.a-custom-range-includes-both-ends | proof.repository-custom-range-picked-backwards-includes-both-ends | task:end-date-range-x-follows-the-answer | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | q.repository-list-range-taken-off-alone |
| task:test-custom-range-starts-over | a screen test proves a third day click starts the range over, Back shows the option list again with the old range kept, the range row reopens from the chosen range, and a new Apply replaces the old range; the calendar sits whole in the menu at desktop and phone widths | test | test: Ana starts a custom End date range over, goes back and replaces it on /repository | legal-repository-document.r.a-custom-range-includes-both-ends, screen.repository-list.k.range-taken-off-alone | proof.repository-custom-range-starts-over-goes-back-and-replaces | task:end-date-range-x-follows-the-answer | test | ua:test-author-agent | none: the test reads one list of the documents its setup adds | q.repository-list-range-taken-off-alone |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.r.end-date-windows-count-from-today | the code already lists the windows in the book's order with the counts the List answer gives, and ticks several at once; which documents fall in each window is counted by the tenant automation Legal Repository \| List from the today the browser sends, re-checked by the test run | fe:data/repository.ts "export const END_WINDOWS = ['next90', 'later', 'passed', 'none'] as const" | the route /repository opened by a Legal user (actor.lawyer Ana) with the proof's documents, End date chip opened and windows ticked; the proof's tests run it | task:test-end-date-windows-screen |
| legal-repository-document.r.today-is-the-persons-own-date | the code already takes today from the browser's own date once when the list opens and sends it to List, so the windows and the calendar's today follow the browser's time zone, never the server's | fe:clavia/repository/RepositoryListScreen.tsx "const [today] = useState(todayIso)" | the route /repository opened by a Legal user (actor.lawyer Ana) with the test browser set to two different time zones; the proof's test runs it | task:test-today-is-the-browsers-date |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- task:end-date-range-x-follows-the-answer and the two custom range tests (task:test-custom-range-picked-backwards, task:test-custom-range-starts-over) wait on q.repository-list-range-taken-off-alone (screen words only; open; default wait). The × is on screen today, so the recommended answer means no code change and the two tests can run as soon as it is given.
- The window counts are made by the orbit automation Legal Repository | List (id 6af6f0d52b51f02afcc9084b, called through data source e_6af78154bba6107ebbf1bd88). Its export is not in backend/ on this branch and not in prd-work/inventory.json, so no section 2 item quotes it; it runs on the tenant today and task:test-end-date-windows-run re-checks it. Sync its export into backend/entities/ before a later change to it.
