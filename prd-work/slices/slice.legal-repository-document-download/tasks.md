---
id: tasks.legal-repository-document-download
kind: tasks
slice: slice.legal-repository-document-download
change: chg.2026-11-14.repository-download-one
planned_by: sujal
status: draft
---

# Tasks: slice.legal-repository-document-download

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-download-and-delete | features.md row whose part holds the touched action |
| depth | full | features.md |
| rows to cover | 4 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 3 | section 4 |
| rows to build | 1 | rows to cover minus section 4 |
| proofs | 6 | <book>/proofs.md |
| build items | 2 | section 2 |
| layers | 2 | automation, page |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 8 to 13 | weigh.py, the size sum in SKILL.md |
| first range | 7 to 11 | size-first.json |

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
| automation: Legal Repository \| Download | automation | op "one"'s gone-check refuses as deleted the moment `deleteHeldAt` is set, stricter than the decided "gone" (deleted for good or erased); a download during another Legal user's still-open Undo hold must succeed, not refuse | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "if (!d.id \|\| num(d.deleteHeldAt) != null) return [ok: false, deleted: true, error: 'This document was deleted.'" | new, searched: "Legal Repository \| Download" in backend/entities/WORKFLOW_DEFINITION; id 6af6f0e72b51f02afcc90e53 exists on backend (version 7, deployed) but prd-work/inventory.json has no automation entry for it yet (stale; SYNC_FIRST applies) |
| code-app: Repository list — deleted row display | page | the row-menu Download is still the disabled stub on this worktree (branch feat/repository-download-delete-ui, PR #634, wires it with a `removedIds` set that drops a row from the list on a refused download — vanishing with no trace — instead of showing it in place as deleted per the generic deleted-link convention); the row's ⋯ menu must also stop offering Download or Delete on it once shown as deleted | fe:clavia/repository/RepositoryListScreen.tsx "{ label: 'Download', icon: 'download', disabled: true, why: NEXT, run: () => {} }" | new, searched: "removedIds\|deleted" in app/src/clavia/repository, app/src/clavia/shared; not in prd-work/inventory.json |

## 3. Tasks
<!-- ROWS TO COVER (start.py). Each one goes in a task's rows, or in section 4.
     legal-repository-document.download.k.deleted-link  (cases.md)
     legal-repository-document.download.r.the-stored-file-under-the-documents-name  (chg.md changed)
     legal-repository-document.download.t.downloading-row  (chg.md changed)
     legal-repository-document.download.t.downloading-details  (chg.md changed)
     PROOFS. Each one goes in exactly one test task.
     proof.repository-download-one-document-from-row-and-details  proves: legal-repository-document.download.r.the-stored-file-under-the-documents-name
     proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
     proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends
     proof.repository-download-succeeds-during-another-users-undo-hold  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link
     proof.repository-list-row-shows-as-deleted-when-its-download-is-refused  proves: legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends, legal-repository-document.download.k.deleted-link, conv.deleted-link.r.a-deleted-link-reads-as-deleted
-->
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:download-guard-allows-undo-hold-downloads | op "one"'s gone-check only refuses as deleted once a document is deleted for good or erased; while a document sits only inside another Legal user's still-open Undo hold (`deleteHeldAt` set, delete not yet made for good), the download succeeds and gives the stored file unchanged | backend | automation: Legal Repository \| Download | legal-repository-document.download.k.deleted-link | proof.repository-download-succeeds-during-another-users-undo-hold | none | automation | ua:automation-agent | none: one record read by id, same `storage_by_unifyapps_get_record_by_id` the guard already runs | none |
| task:list-row-shows-deleted-in-place | callers: "RepositoryListScreen" in app/src — only app/src/App.tsx's route; no other caller. When a row's Download (or Delete) is refused with `deleted: true`, the row stays in its place on the list, reading in words as deleted (per conv.deleted-link.r.a-deleted-link-reads-as-deleted) instead of being dropped via `removedIds`; its ⋯ menu no longer offers Download or Delete on it; every other row keeps drawing and working as before | frontend | code-app: Repository list — deleted row display | legal-repository-document.download.k.deleted-link | proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | none | page | ua:code-app-agent | none: one row's own state, no added read | none |
| task:test-download-one-screen | a screen test proves Raj's row-menu Download on "Acme MSA" shows "Downloading Acme MSA.pdf" and saves the file, and separately Meera's details-page Download on "Orbit SOW (1)" shows "Downloading Orbit SOW (1).docx" and saves a DOCX, in both cases byte for byte what was uploaded, with neither document's Last updated moving | test | test: pick Download on a row's ⋯ menu, and press Download on the details page | legal-repository-document.download.r.the-stored-file-under-the-documents-name, legal-repository-document.download.t.downloading-row, legal-repository-document.download.t.downloading-details | proof.repository-download-one-document-from-row-and-details | none | test | ua:test-author-agent | none: two documents | none |
| task:test-download-one-stored | an automation test run proves a run-time read of both documents shows the saved bytes match what was uploaded and neither document's Last updated has moved after either download | test | test: read both documents' stored file and Last updated after each download | legal-repository-document.download.r.the-stored-file-under-the-documents-name | proof.repository-download-one-document-from-row-and-details | none | test | ua:automation-agent | none: two documents | none |
| task:test-save-while-deleted-screen | a screen test proves that once Ana's delete of "Orbit SOW" is made (her message gone, no Undo pressed), Raj's still-open, unreloaded details page is refused with "This document was deleted." on his next save and shows the document as deleted with a way back to the list | test | test: Ana deletes the document and lets her message go; Raj, with the page still open, saves a field | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted | none | test | ua:test-author-agent | none: one document, two browsers | none |
| task:test-save-while-deleted-stored | an automation test run proves a run-time query finds 0 legal_repository_document rows named "Orbit SOW" after Ana's delete, so Raj's refused save changed nothing | test | test: read for a legal_repository_document row named "Orbit SOW" after the delete and the refused save | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-save-on-a-document-another-user-deleted-is-refused-as-deleted | none | test | ua:automation-agent | none: one document | none |
| task:test-two-deletes-at-once-screen | a screen test proves that when Ana's and Raj's deletes of the same "Orbit SOW" row both reach the server, Ana's (let run its full time first) takes the document for good, and Raj's later-answered dialog Delete is refused with "This document was deleted." | test | test: Ana's delete runs its full time with no Undo; Raj's own dialog Delete, pressed a moment before, is answered after | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins | none | test | ua:test-author-agent | none: one document, two browsers | none |
| task:test-two-deletes-at-once-stored | an automation test run proves a run-time query finds 0 legal_repository_document rows named "Orbit SOW" and no row or field is left changed by Raj's refused delete | test | test: read for a legal_repository_document row named "Orbit SOW" after both delete calls are answered | legal-repository-document.delete.r.a-gone-document-refuses-what-an-open-page-sends | proof.repository-two-people-delete-the-same-document-at-once-the-first-message-wins | none | test | ua:automation-agent | none: one document | none |
| task:test-download-during-undo-hold-screen | a screen test proves that while Ana's "Orbit SOW deleted." message and Undo still show, Raj's row-menu Download on the same row succeeds with "Downloading Orbit SOW.pdf" and saves the file, instead of being refused as deleted | test | test: Ana deletes the row and leaves her Undo message showing; Raj, on his own still-open list, picks Download on the same row before Undo is pressed | legal-repository-document.download.k.deleted-link | proof.repository-download-succeeds-during-another-users-undo-hold | task:download-guard-allows-undo-hold-downloads, task:list-row-shows-deleted-in-place | test | ua:test-author-agent | none: one document, two browsers | none |
| task:test-download-during-undo-hold-stored | an automation test run proves a run-time query, taken while Ana's message still shows, still finds the "Orbit SOW" row, its custom fields, its import and its file, all unchanged, after Raj's download | test | test: read the "Orbit SOW" row, its fields, its import and its file while the Undo message still shows | legal-repository-document.download.k.deleted-link | proof.repository-download-succeeds-during-another-users-undo-hold | task:download-guard-allows-undo-hold-downloads, task:list-row-shows-deleted-in-place | test | ua:automation-agent | none: one document | none |
| task:test-list-row-shows-deleted-screen | a screen test proves that once Ana's delete of "Orbit SOW" is made and Raj, without reloading, has his own Download refused on the same row, that row stays in place on Raj's list reading as deleted (never vanishing, never blank, never the raw id) with no Download or Delete offered, while "Acme MSA" and "Birch Labs NDA" keep drawing and working as before | test | test: Ana deletes "Orbit SOW" with no Undo pressed; Raj, without reloading, picks Download on the same row | legal-repository-document.download.k.deleted-link | proof.repository-list-row-shows-as-deleted-when-its-download-is-refused | task:list-row-shows-deleted-in-place, task:download-guard-allows-undo-hold-downloads | test | ua:test-author-agent | none: one document, two other unrelated rows | none |
| task:test-delete-held-on-server-stored | an automation test run proves the document stays stored and visible to other Legal users from the moment Delete is pressed until the message's time is up, held on the server independent of the pressing browser; this reads the same held state that task:download-guard-allows-undo-hold-downloads' guard reads, so Download's own during-hold success (above) depends on this rule holding | test | test: press Delete as one user, then read the document's stored row and another user's list while the message still shows | legal-repository-document.delete.r.when-the-delete-is-made | proof.repository-delete-held-on-server-until-the-message-goes | none | test | ua:automation-agent | none: one document | none |
| task:test-delete-held-on-server-screen | a screen test proves a second Legal user's own list still shows the "Orbit SOW" row, unchanged, while the first user's Undo message is on screen, which is what lets task:test-download-during-undo-hold-screen's download reach a still-held, still-listed document | test | test: press Delete as one user; a second user's list stays open on the same row while the message shows | legal-repository-document.delete.r.when-the-delete-is-made | proof.repository-delete-held-on-server-until-the-message-goes | none | test | ua:test-author-agent | none: one document, two browsers | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| legal-repository-document.download.r.the-stored-file-under-the-documents-name | the download automation (op "one") already gives the browser the stored file unchanged, named after the document with its stored format's extension; chg.md marks this rule's code as already followed | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json "String fn = str(d.name) + '.' + ext" | a Legal user downloads a document from the row menu or the details page | task:test-download-one-stored |
| legal-repository-document.download.t.downloading-row | the row menu's Download, built on a sibling branch not yet merged to this slice's base (so this worktree's own RepositoryListScreen.tsx still shows the old `disabled: true, why: NEXT` stub), already shows "Downloading <name>.pdf" from the automation's own fileName once that branch's code is in; see the notes for the person for the branch, and re-run this check once it is merged | see screen.repository-list.row-download | a Legal user picks Download on a row | task:test-download-one-screen |
| legal-repository-document.download.t.downloading-details | the details page's Download button, on the same not-yet-merged sibling branch, already shows the same "Downloading <name>.pdf" message from the same automation call | see screen.repository-details.download | a Legal user presses Download on the details page | task:test-download-one-screen |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 5000 | be:entities/WORKFLOW_DEFINITION/6af6f0e72b51f02afcc90e53_7.json:838 | legal_repository_document | left out: this is node n_gdocs's own page limit, reached only through the automation's op "group" branch; the touched action (op "one", legal-repository-document.download) takes the other branch of n_opQ straight to n_doc, a single get-record-by-id read with no page limit — see finders/scale.md |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
PR #634 (branch feat/repository-download-delete-ui, commit b42d74d9, "wire up row/group Download
and row Delete with Undo") is still open — not merged into this slice's base (origin/main does not
have it; `git merge-base --is-ancestor` fails). That one commit wires BOTH the Download controls
AND the row Delete-with-Undo dialog and toast. Until it merges, this worktree's own
`app/src/clavia/repository/RepositoryListScreen.tsx` still shows Delete, not only Download, as
`disabled: true, why: NEXT`, and `RepositoryDocumentPage.tsx` has no Download control at all yet
(not merely a disabled one). That reaches past the two "no build" Download rows in section 4: every
test task below whose setup is Ana deleting a row and letting her "<name> deleted." toast run (with
or without Undo) — task:test-save-while-deleted-screen, task:test-save-while-deleted-stored,
task:test-two-deletes-at-once-screen, task:test-two-deletes-at-once-stored,
task:test-download-during-undo-hold-screen, task:test-download-during-undo-hold-stored,
task:test-list-row-shows-deleted-screen — also depends on that same still-missing Delete-with-Undo
UI, not only on the Download wiring; none of them can run until #634 (or an equivalent Delete
build) lands, and #634 is outside this slice (it belongs to the sibling Delete slice). Re-check
section 2's and section 4's sources once #634 is merged, and merge or rebase onto it before the two
build tasks below start, since both touch files that PR also changes (RepositoryListScreen.tsx).
