---
id: tasks.legal-repository-document-set-counterparty
kind: tasks
slice: slice.legal-repository-document-set-counterparty
change: chg.2026-11-14.legal-repository-document-set-counterparty
planned_by: planner-1
status: draft
skill_version: git:a264ba28 files:829bc25f
---

# Tasks: slice.legal-repository-document-set-counterparty

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-details | features.md row whose part holds the touched action |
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
None: the one row this slice covers (history.none) needs no build, and the three proofs it owns test code that is already built and merged on this branch. Nothing here is new.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.set-counterparty~legal-repository-document.history.none  (cases.md)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-details-counterparty-picked-already-stored  proves: legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
     proof.repository-details-counterparty-typed-new-name-trimmed  proves: legal-counterparty-name.add.r.a-typed-name-is-new-unless-exactly-stored, legal-counterparty-name.add.r.spaces-around-a-name, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list
     proof.repository-details-counterparty-dropdown-reads-25-at-a-time  proves: legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:test-counterparty-picked | a screen test proves picking an already-stored counterparty name sets the document's counterparty at once and adds no new counterparty-name row | test | test: pick an already-stored name in the Counterparty dropdown | legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | proof.repository-details-counterparty-picked-already-stored | none | test | ua:test-author-agent | none: one document, one counterparty list | none |
| task:test-counterparty-picked-stored | an automation test run proves the stored document row's counterparty and the stored counterparty-name count after the pick, and that the save writes no history row | test | test: read legal_repository_document and legal_counterparty_name after the pick | legal-repository-document.set-counterparty.r.a-picked-name-becomes-the-counterparty, legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list, legal-repository-document.set-counterparty~legal-repository-document.history.none | proof.repository-details-counterparty-picked-already-stored | none | test | ua:automation-agent | none: one document, one counterparty list | none |
| task:test-counterparty-typed-new-name | a screen test proves a typed, spaced counterparty name saves trimmed on the document, and an only-spaces type-in commits nothing | test | test: type a spaced new counterparty name, then an only-spaces one, into the Counterparty field | legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:test-author-agent | none: one document, one counterparty list | none |
| task:test-counterparty-typed-new-name-stored | an automation test run proves the document's stored counterparty is trimmed, exactly one new counterparty-name row is written for it, and the only-spaces try writes no row and leaves the other document's counterparty unchanged | test | test: read legal_repository_document and legal_counterparty_name after the typed-new-name save and the only-spaces try | legal-repository-document.set-counterparty.r.every-saved-name-goes-to-the-name-list | proof.repository-details-counterparty-typed-new-name-trimmed | none | test | ua:automation-agent | none: one document, one counterparty list | none |
| task:test-counterparty-dropdown-paging | a screen test proves the Counterparty dropdown first shows 25 names, pages in more on scroll, and a search sends a server call rather than filtering what is already read | test | test: open the Counterparty dropdown on the proof's own stored list, scroll it, then search and pick a name | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time | proof.repository-details-counterparty-dropdown-reads-25-at-a-time | none | test | ua:test-author-agent | none: paging is already built; the test sets up the proof's own stored list | none |
| task:test-counterparty-dropdown-paging-run | an automation test run proves the dropdown's open, scroll and search each send one call, none of which returns more than 25 names | test | test: watch the network calls the Counterparty dropdown's open, scroll and search send | legal-repository-document.set-counterparty.r.the-dropdown-reads-25-names-at-a-time | proof.repository-details-counterparty-dropdown-reads-25-at-a-time | none | test | ua:automation-agent | none: paging is already built; the test watches the calls it already sends | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.set-counterparty~legal-repository-document.history.none | the change only wires the Counterparty dropdown, its typed-name path and the hand-off to legal-counterparty-name.add to the Update automation's existing counterparty case; it adds no history, audit, log or activity row and copies no field into one, and the document still writes no history row on a counterparty change, as it does today | see legal-repository-document.history.none | Ana picks or types a counterparty name on a document open on screen.repository-details | task:test-counterparty-picked-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
