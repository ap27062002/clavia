---
id: tasks.legal-repository-document-delete-edge
kind: tasks
slice: slice.legal-repository-document-delete-edge
change: chg.2026-11-14.repository-delete-edge-cases
planned_by: sonnet-planner
status: draft
---

# Tasks: slice.legal-repository-document-delete-edge

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-download-and-delete | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 8 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 8 | section 4 |
| rows to build | 0 | rows to cover minus section 4 |
| proofs | 10 | <book>/proofs.md |
| build items | 0 | section 2 |
| layers | 0 | none |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 10 to 19 | weigh.py, the size sum in SKILL.md |
| first range | 10 to 19 | size-first.json |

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
None: this slice has no build items. Every row it touches is already built (by the open repository delete/download UI pull request or the already-deployed delete automation) or shares a newly-decided mechanism whose own build item and task are planned under the sibling slice.legal-repository-document-delete.

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.delete~legal-repository-import.l.document  (cases.md)
     legal-repository-document.delete~legal-repository-document.history.none  (cases.md)
     legal-repository-document.delete.k.same-time  (cases.md)
     legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends  (chg.md changed)
     legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted  (chg.md changed)
     legal-repository-document.delete.r.leaving-the-page-sends-it  (chg.md changed)
     legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows  (chg.md changed)
     legal-repository-document.delete.r.when-the-delete-is-made  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-delete-gone-for-good-takes-fields-import-and-file  proves: legal-repository-document.delete.r.gone-for-good-once-the-message-goes, legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.delete~legal-repository-import.l.document
     proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run  proves: legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file, legal-repository-document.delete~legal-repository-document.s.past-retention
     proof.repository-delete-leaving-the-page-or-closing-the-browser-deletes-it-while-the-message-shows  proves: legal-repository-document.delete.r.leaving-the-page-sends-it
     (an in-process row's delete proof dropped: its rule, legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, was removed by dec.2026-11-17.upload-adds-files-one-by-one)
     proof.repository-delete-held-on-server-until-the-message-goes  proves: legal-repository-document.delete.r.when-the-delete-is-made
     proof.repository-delete-browser-cut-off-still-deletes-on-the-servers-own-timer  proves: legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows
     proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
     proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
     proof.repository-download-succeeds-during-another-users-undo-hold  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link
     proof.repository-list-row-shows-as-deleted-when-its-download-is-refused  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link, conv.deleted-link.r.a-deleted-link-reads-as-deleted
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:edge-gone-for-good-cascade-screen | a screen test proves deleting a document already waiting for the retention erase removes its row from the list at once, same as any other delete | test | test: delete a document that is already waiting for the retention erase | legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.history.none | proof.repository-delete-gone-for-good-takes-fields-import-and-file | none | test | ua:test-author-agent | none: one document | none |
| task:edge-gone-for-good-cascade-stored | an automation test run proves the cascade takes the document, its fields, its import and its file together, and that no history row was written either | test | test: delete a past-retention document, then read for the document, its fields, its import and its file | legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete~legal-repository-document.history.none | proof.repository-delete-gone-for-good-takes-fields-import-and-file | none | test | ua:automation-agent | none: one document | none |
| task:edge-past-retention-leaves-nothing | an automation test run proves that deleting a document already waiting for the retention erase leaves nothing for the later retention timer run to find | test | test: delete a past-retention document, then let the retention timer run | legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file | proof.repository-delete-of-a-document-already-past-retention-leaves-nothing-for-the-run | none | test | ua:automation-agent | none: one document | none |
| task:edge-leaving-page-screen | a screen test proves leaving the Repository, opening a document, or closing the browser while the '<name> deleted.' message still shows deletes the document for good then, with the message going with it so Undo is no longer offered | test | test: press Delete, then navigate away or close the tab before the message's own time is up | legal-repository-document.delete.r.leaving-the-page-sends-it | proof.repository-delete-leaving-the-page-or-closing-the-browser-deletes-it-while-the-message-shows | none | test | ua:test-author-agent | none: one document | none |
| task:edge-leaving-page-stored | an automation test run proves a run-time read finds the document gone for good immediately once the page is left or the browser closed, without waiting for the message's own timer | test | test: press Delete, navigate away, then read the document's stored row at once | legal-repository-document.delete.r.leaving-the-page-sends-it | proof.repository-delete-leaving-the-page-or-closing-the-browser-deletes-it-while-the-message-shows | none | test | ua:automation-agent | none: one document | none |
| task:edge-in-process-refused-screen | a screen test proves picking Delete on a row still In process is refused with '<name> is still being imported.' and opens no dialog | test | test: pick Delete on a row still showing In process | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | none: its proof was dropped, since its rule was removed by dec.2026-11-17.upload-adds-files-one-by-one | none | test | ua:test-author-agent | none: one document | none |
| task:edge-in-process-refused-stored | an automation test run proves the refusal changes nothing in storage for the row still being imported | test | test: call the delete automation directly for a row still In process | legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | none: its proof was dropped, since its rule was removed by dec.2026-11-17.upload-adds-files-one-by-one | none | test | ua:automation-agent | none: one document | none |
| task:edge-held-on-server-stored | an automation test run proves the document stays stored and visible to other Legal users from the moment Delete is pressed until the message's time is up, held on the server independent of the pressing browser; this mechanism's own build is planned under slice.legal-repository-document-delete (task:delete-held-schedule-confirm there), not duplicated here | test | test: press Delete as one user, then read the document's stored row and another user's list while the message still shows | legal-repository-document.delete.r.when-the-delete-is-made | proof.repository-delete-held-on-server-until-the-message-goes | none | test | ua:automation-agent | none: one document | none |
| task:edge-held-on-server-screen | a screen test proves a second Legal user's own list still shows the row, unchanged, while the first user's Undo message is on screen; this mechanism's own build is planned under slice.legal-repository-document-delete, not duplicated here | test | test: press Delete as one user; a second user's list stays open on the same row while the message shows | legal-repository-document.delete.r.when-the-delete-is-made | proof.repository-delete-held-on-server-until-the-message-goes | none | test | ua:test-author-agent | none: one document | none |
| task:edge-browser-cutoff-stored | an automation test run proves that cutting the browser's connection while the message shows still lets the server's own schedule erase the document for good once the message's time is up; this mechanism's own build is planned under slice.legal-repository-document-delete, not duplicated here, and this task also carries the same slice's own k.same-time case, settled by the same decision | test | test: press Delete, drop the connection before the message's time is up, then read the document's stored row after that time passes | legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows, legal-repository-document.delete.k.same-time | proof.repository-delete-browser-cut-off-still-deletes-on-the-servers-own-timer | none | test | ua:automation-agent | none: one document | none |
| task:edge-browser-cutoff-screen | a screen test proves a second Legal user's list stops showing the row once the cut-off browser's own hold timer has run out, with no Undo ever offered; this mechanism's own build is planned under slice.legal-repository-document-delete, not duplicated here | test | test: one user's browser is cut off while the message shows; a second user's list is read after the hold's own time is up | legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | proof.repository-delete-browser-cut-off-still-deletes-on-the-servers-own-timer | none | test | ua:test-author-agent | none: one document | none |
| task:edge-save-on-gone-doc-screen | a screen test proves a save on a document another user already deleted for good is refused with 'This document was deleted.', with the page showing the document as deleted and a way back to the list | test | test: one user deletes the document for good; a second user's still-open page saves a field | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted | none | test | ua:test-author-agent | none: one document | none |
| task:edge-save-on-gone-doc-stored | an automation test run proves the refused save changed nothing in storage | test | test: one user deletes the document for good; read the document's stored row after the refused save | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted | none | test | ua:automation-agent | none: one document | none |
| task:edge-two-people-delete-race-screen | a screen test proves that when two Legal users delete the same document at once, the first message to go wins and the second user's later Delete is refused as already deleted | test | test: two users both pick Delete on the same row within the same message window | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins | none | test | ua:test-author-agent | none: one document | none |
| task:edge-two-people-delete-race-stored | an automation test run proves a run-time read finds 0 rows for the document after both delete calls are answered, and the second call changed nothing | test | test: run both delete calls, then read for the document row | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins | none | test | ua:automation-agent | none: one document | none |
| task:edge-download-during-hold-screen | a screen test proves a download succeeds, unchanged, for a document still only inside another Legal user's open Undo hold, rather than being refused as deleted | test | test: one user deletes a row and leaves the Undo message showing; a second user downloads the same row | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link | proof.repository-download-succeeds-during-another-users-undo-hold | none | test | ua:test-author-agent | none: one document | none |
| task:edge-download-during-hold-stored | an automation test run proves a run-time read taken while the message still shows finds the document, its fields, its import and its file all unchanged after the download | test | test: read the document's stored row, fields, import and file while the Undo message still shows, after the download | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link | proof.repository-download-succeeds-during-another-users-undo-hold | none | test | ua:automation-agent | none: one document | none |
| task:edge-list-row-shows-deleted | a screen test proves a row whose download is refused as deleted reads as deleted in place on the list, never vanishing and never blank | test | test: one user deletes a document for good; a second user's unreloaded list tries to download the same row | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link | proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | none | test | ua:test-author-agent | none: one document | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | the deployed delete automation already cascades the import with the document on erase; chg.md marks this ripple row as answered by that rule, already decided and not reopened by this slice | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "The import it came from" | the message leaves the screen with no Undo | task:edge-gone-for-good-cascade-stored |
| legal-repository-document.delete~legal-repository-document.history.none | delete already writes no history row, matching the book exactly | see legal-repository-document.delete | the message leaves the screen with no Undo | task:edge-gone-for-good-cascade-stored |
| legal-repository-document.delete.k.same-time | settled by the same decision as the browser-cut-off rule: the server-held schedule is the one mechanism that must act either way, so the frontend's own "leave the page" send only moves that same held delete earlier rather than racing a second trigger; decided, not built by this slice | see legal-repository-document.delete.r.when-the-delete-is-made | two sends (the frontend's "now" and the server's own schedule) race on the same held document | task:edge-browser-cutoff-stored |
| legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | an open repository delete/download UI pull request already wires the row menu and the details page to show "This document was deleted." and a way back to the list, and the delete automation's own plan step already refuses as the rule asks | see legal-repository-document.delete | a save, a download or a second delete arrives for a document already gone | task:edge-save-on-gone-doc-screen |
| legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | the delete automation's plan step already refuses a row still In process with the rule's own words, and the same open UI pull request already wires the row menu to show it | see legal-repository-document.delete | a Legal user picks Delete on a row still In process | task:edge-in-process-refused-screen |
| legal-repository-document.delete.r.leaving-the-page-sends-it | the same open UI pull request already wires the page-leave and browser-close hook that sends the automation's "now" op; chg.md marks this row's code as already following it | see legal-repository-document.delete | a Legal user leaves the Repository, opens a document, or closes the browser while the message shows | task:edge-leaving-page-screen |
| legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows | the mechanism this rule needs (the server's own held schedule, independent of the browser) is the same one `legal-repository-document.delete.r.when-the-delete-is-made` needs; its own build task is planned under slice.legal-repository-document-delete (task:delete-held-schedule-confirm there), not duplicated here | see legal-repository-document.delete.r.when-the-delete-is-made | the browser crashes or loses its connection while the message shows | task:edge-browser-cutoff-stored |
| legal-repository-document.delete.r.when-the-delete-is-made | its own build task (confirming and, where needed, finishing the server-held schedule) is planned under slice.legal-repository-document-delete (task:delete-held-schedule-confirm there), not duplicated here | see legal-repository-document.delete | Delete is pressed | task:edge-held-on-server-stored |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
None: limits.md and the covered rules name no read limit.

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
- Depth: full, chosen by the person (dec.2026-11-12.repository-depth), for feat.repository-download-and-delete. Not proposed-only.
- This slice has no build items of its own: all 8 of its rows are either already built by the open repository delete/download UI pull request (a-gone-document-refuses, an-in-process-row, leaving-the-page-sends-it), already-deployed automation cascade (delete~import.l.document, delete~history.none), or share a newly-decided mechanism whose own build is planned under the sibling slice.legal-repository-document-delete — `legal-repository-document.delete.r.when-the-delete-is-made` and `legal-repository-document.delete.r.a-browser-cut-off-while-the-message-shows` (task:delete-held-schedule-confirm there), and `legal-repository-document.delete.k.same-time`, settled by the same decision. This slice's own tasks for those three rows are test-only, naming the proof and the rule, and do not duplicate that build task.
- No task in this slice waits on a one-way question: the shared mechanism's decisions are already agreed by Sujal Aggarwal, 2026-11-15.
