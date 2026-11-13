---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-round-3
verdict: send-back
round: 3
goes_to: none
cost: 2 reader runs (a local parse of tasks.md; a regex scan of the 88 workflows, the inventory and app/src for the Reconnect pause and re-authorise), about 120k tokens, about 25 minutes
task_count: 150
range: 78 to 251
judged: 675f7503b1ae6799529ea4eb7a507418e2367180349675a82eacd3e51f7ea829
---

# Size check: slice.legal-document-every-version-editable

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen by Sujal Aggarwal (dec.2026-11-11.every-version-editable-depth); cap 3 | yes |
| c.rows | rows to cover | 102 | 102 distinct lines in the ROWS TO COVER list (ev.size-check-count.3) | yes |
| c.nobuild | rows that need no build | 30 | 30 rows in section 4; Reconnect's row moved out of it | yes |
| c.build | rows to build | 72 | 102 - 30 = 72; 0 rows neither built nor in section 4, 0 in both | yes |
| c.items | build items | 17 | 16 automations, each at its highest saved version in backend/ (Add 27, Approval 0, Record Edit 1, Doc API 0, Change 2, SharePoint 26, Editor Sync 7, Sync Now 7, Word Add-in 4, Word Clash 0, Word Comments 25, Export 4, Clean Copy 5, Compare 10, Signing 16, DocuSign 12), and 1 code app | yes |
| c.layers | layers | 2 | automation, page | yes |
| c.moves | data moves | 0 | 0, per dec.2026-11-10.only-new-versions-get-an-editable-copy | yes |
| c.proofs | proofs | 54 | 54 named by test tasks: 53 twins, 1 single (proof.a-comparison-takes-v1-as-it-stands) | yes |
| c.range | range | 78 to 251 | build max(17, ceil(72/3)=24) = 24 to max(17, 144) = 144; tests 54 to 107; total 78 to 251 | yes |
| c.count | tasks | 150 | 150: 43 build (27 automation, 16 code app), 107 test; inside 78 to 251 | yes |
| c.per-row | rows per build task | at most 3 | at most 3 on every build task | yes |
| c.reconnect | round-2 fault: Reconnect had no build task | fixed | 2 build tasks added, but neither makes the paused state they both read, and neither re-authorises (s.1) | no |

## 2. Rows I opened
Round-2 reason re-checked first, then 24 more rows, 1 in 4 of 102, most of them not opened in rounds 1 and 2. Every section 4 row whose source is a decided rule (not today) was re-read against the code at the highest version.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.reconnect-editor~legal-document.l.request | task:sharepoint-reconnect-catches-up-each-version, task:document-row-shows-not-syncing-and-reconnect | no, not all of it: the catch-up op and the band are now planned, but the band shows "per version whose Word session is paused" and the op "marks each session live again", and nothing writes a paused mark: SharePoint v26 treats an expired token as a failed read where "nothing changes", and editorFile has no paused field. The proof's action also "signs in to the test SharePoint account", and no task re-authorises: the op starts "once the connection is authorised again", and the only Reconnect in app/src (ConnectorDetailPage.tsx) sets a local store and calls no platform connection | ev.size-check-reconnect-pause.3; be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "an expired token, a wrong site) is a failed read: nothing changes" |
| s.2 | legal-document.delete.k.run-contracts | task:change-takes-the-runs-of-every-version | yes: Change v2 names no OBJ_lb_contract or review clause object (0 hits); its 7 object steps are legal_document, legal_comment and legal_request | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json "Delete its comment threads" |
| s.3 | legal-document.delete.r.each-versions-word-file-on-delete | task:change-removes-word-files-and-finishes-on-a-rerun | yes: Change v2 has 0 SharePoint or editorFile steps, so no Word file goes today | same file |
| s.4 | legal-document.keep.for-ever, legal-document.delete~legal-document.l.artifact | task:change-erases-every-versions-doc (after task:doc-api-proves-and-allows-the-doc-erase) | yes: Change v2 has 0 artifact hits; the Doc API task proves the erase first and stops to the PM if there is none | same file |
| s.5 | legal-document.add.k.no-snapshot-once-every-version-editable | task:add-reads-the-list-again-and-takes-no-snapshot | yes: Add v27 still names the typed-in text as a snapshot before an upload (LB-459) | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Doc API: name the typed-in text as a snapshot; a failure does not stop the upload" |
| s.6 | legal-document.add.r.a-new-version-is-the-next-after-the-newest | task:add-reads-the-list-again-and-takes-no-snapshot | yes: the number is already the next after the newest; the task keeps it while it adds the re-read, and the proof's v4 setup needs v2 typed into, which the page task builds | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "int n = vs.size() + 1" |
| s.7 | legal-document.open-in-editor.k.file-name-per-version | task:sharepoint-opens-each-version-as-its-own-file | yes: the file name is the document title only, so two versions would share one name | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "String fileName = (clean(str(d.title)" |
| s.8 | legal-document.f.editor-file | task:sharepoint-opens-each-version-as-its-own-file | yes: editorFile is one map per document (version, uniqueId, openedBy); the task keeps the session per version inside it, with no object change | fe:data/intakeRecords.ts "/** the version the file holds */" |
| s.9 | legal-document.download.k.reader-copies-read-the-row-doc | task:export-reads-each-version-as-it-stands, task:word-comments-reads-each-version-as-it-stands, task:compare-reads-each-side-as-it-stands, task:clean-copy-reads-each-version-as-it-stands, task:signing-refuses-while-any-version-is-in-word | yes: Export, Compare and Word Comments each read str(d.artifactId), the row's one doc, and an older version from its named snapshot | be:entities/WORKFLOW_DEFINITION/6add049f4c0e205463f2d4f5_4.json "boolean text = num(v.docVersion) != null && str(d.artifactId)" |
| s.10 | legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:export-reads-each-version-as-it-stands, task:word-comments-reads-each-version-as-it-stands | yes: an older version is read from '/snapshot?entityVersion=', not as it stands | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "boolean liveDoc = docBacked && !(n < vs.size()" |
| s.11 | legal-document.r.a-comparison-shows-each-version-as-it-stands-now | task:compare-reads-each-side-as-it-stands | yes: the same newest-or-snapshot test | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json "the latest text version is the doc as it is now, typing included" |
| s.12 | legal-comment.sync-comment~legal-comment.l.document | task:sharepoint-carries-each-versions-threads | yes: the thread reads find legal_comment by documentId at limit 500, one page, not by version | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "\"limit\": 500" |
| s.13 | legal-comment.r.a-thread-stays-on-its-version-when-it-is-edited | task:a-thread-stays-on-its-version | yes: the page leaves version out, which the automation reads as the current version | fe:data/intakeActions.ts "left out it means \"the document's current version\"" |
| s.14 | legal-document.accept-reject-change.r.settles-only-the-version-on-show | task:accept-and-reject-settle-the-version-on-show | yes: the gate refuses every version but the latest, so nothing settles on an older one today | fe:data/liveDoc.ts "if (!g.latest) return 'This is an older version. Go back to the latest to edit.'" |
| s.15 | legal-document.edit-in-place.r.every-version-added-since-is-typed-into | task:page-types-into-an-older-version | yes: same gate | same line |
| s.16 | legal-document.run-playbook~legal-document.l.contract (no build) | task:test-one-contract-per-playbook-stored | holds: nothing writes legal_document.contractId; the only automation that names legal_document among the contract ones (LB \| contract.open_from_request v3) only reads it ("Read the request's documents") | prd/part-4-requests/legal-document/00-about.md line 39 "Nothing writes it"; be:entities/WORKFLOW_DEFINITION/6ae1a1900b29da15b974fb0c_3.json |
| s.17 | legal-document.download~legal-document.l.request (no build; source today) | task:test-each-download-of-v1-is-a-fresh-copy-for-its-presser-stored | holds: Word Comments v25 reads legal_request twice and writes it nowhere; Export v4 never names it | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "The request the document is on" |
| s.18 | legal-document.add~legal-document.l.request (no build; source today) | task:test-a-file-becomes-the-northwind-nda-and-then-its-v2-stored | holds: Add v27 writes the request in one step only, "Set the request's NDA kind", which is today and which the change does not touch | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Set the request's NDA kind" |
| s.19 | legal-document.edit-in-place.k.word-edit-line-per-version (no build; waits on q.) | task:test-a-word-edit-clears-v2s-approval-stored | holds: Add finds the Word edit lines per request for 10 minutes, one per person per document; the default keeps that | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Word edit lines on this request in the last 10 minutes" |
| s.20 | legal-document.reclaim-as-version~legal-document.l.request (no build; source decided) | task:test-an-untouched-word-session-on-v1-closes-with-no-version-stored | holds at v26: SharePoint's only legal_request step is the read n_req | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "object_type": "legal_request" |
| s.21 | legal-comment.sync-comment~legal-comment.l.request (no build; source decided) | task:test-a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync-stored | holds at v25: its two legal_request steps are reads | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "The request the document is on" |
| s.22 | legal-document.open-in-editor~legal-document.l.request (no build; source decided) | task:test-the-first-open-in-word-makes-rq-1750s-folder-once-stored | holds: the folder is the request's number and title, one per request; the per-version file is s.7's task | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "String folderName = clean((str(rq.number) + ' ' + str(rq.title)).trim())" |
| s.23 | legal-document.delete~legal-email.l.document, ~legal-email.l.attachment-document (no build; source decided) | task:test-deleting-the-nda-takes-its-threads-and-keeps-the-email-stored | holds: Change v2's object steps name no legal_email | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json |
| s.24 | legal-document.add.k.which-doc-the-row-names | task:add-keeps-the-last-stored-version-live-doc | yes: Reader copies (s.9) and Propose Edit read the row's artifactId, so the row must name the newest version's doc; the task moves it in the same write | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "out.writePath = '/api/doc/' + aid + '/ops'" |

Too few: the Reconnect pause and the re-authorise (s.1). No other item missing that I found: the remaining section 4 rows whose source is a decided rule each rest on code that exists at the highest version (s.20 to s.23), and the today-sourced ones I opened hold (s.17, s.18).
Too many: none. The two new tasks are one row each on two different items, not smaller than one row on one item. No verify twins of build tasks; the test twins still each read their own parts.
Tasks waiting on a q.: the waits I opened (s.19, and the Add tasks' waits) keep today as the default; none changed since round 2.
Scale: Word Comments' and SharePoint's legal_comment reads at limit 500 are paged by task:sharepoint-carries-each-versions-threads and task:word-comments-reads-each-version-as-it-stands; the reconnect catch-up names no limit of its own.

## 3. Send back
- task:sharepoint-reconnect-catches-up-each-version and task:document-row-shows-not-syncing-and-reconnect (row legal-document.reconnect-editor~legal-document.l.request): both read a paused Word session that nothing writes; SharePoint v26 handles an expired token as a failed read where nothing changes, and editorFile has no paused field (0 hits for paused, queue, not syncing or reconnect in the 88 workflows and the inventory, ev.size-check-reconnect-pause.3). Add who writes the pause: the sync run (SharePoint, Editor Sync and Sync Now) marks the version's session paused, with when, on an expired token, so the band can show and the catch-up knows where to start, as a task or as part of one with its own row count kept at 3 or fewer.
- the same two tasks: the proof's action signs in to SharePoint again, and no task re-authorises the connection. The op starts "once the connection is authorised again", the band's Reconnect only calls the op, and the only Reconnect in app/src (ConnectorDetailPage.tsx) sets a local store and calls no platform connection (ev.size-check-reconnect-pause.3). Name how the band's Reconnect re-authorises (a platform connection sign-in the page opens, then the op) in a task, or, if that is not buildable in the app, say so in section 6 and send the proof's action to write-proofs.
- This is the third send-back on this slice: by SKILL.md's fresh size check step the faults now go to the person, Sujal Aggarwal, with this evidence. Run weigh.py again if the build items or the task count grow.

## 4. Skill problems
- plan-tasks S5 (check.py P08 or a new report): a build task can read a stored state ("paused") that no task writes and no code writes today, and every check passes; smallest fix: a report that lists, per build task, the stored fields or marks its words say it reads and that neither the code at the highest version nor another task writes.
