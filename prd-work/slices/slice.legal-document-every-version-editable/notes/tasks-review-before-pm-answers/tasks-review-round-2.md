---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-round-2
verdict: send-back
round: 2
goes_to: none
cost: 2 reader runs (a local parse of tasks.md against prd/proofs.md; a grep and json scan for Reconnect), about 110k tokens, about 20 minutes
task_count: 148
range: 78 to 249
judged: 9e44286ef7955ad0b15d2050c684461586ae844a3b2dfc0aff30f8557155ffa5
---

# Size check: slice.legal-document-every-version-editable

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen by Sujal Aggarwal (dec.2026-11-11.every-version-editable-depth); cap 3 | yes |
| c.rows | rows to cover | 102 | 102 lines in the ROWS TO COVER list (cases.md, chg.md, dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it) | yes |
| c.nobuild | rows that need no build | 31 | 31 rows in section 4, each named in its test task's rows and words | yes |
| c.build | rows to build | 71 | 102 - 31 = 71 | yes |
| c.items | build items | 17 | 16 automations, each at the one saved version in backend/ (Add 27, Approval 0, Record Edit 1, Doc API 0, Change 2, SharePoint 26, Editor Sync 7, Sync Now 7, Word Add-in 4, Word Clash 0, Word Comments 25, Export 4, Clean Copy 5, Compare 10, Signing 16, DocuSign 12), every source quote found in its file; and 1 code app | yes |
| c.layers | layers | 2 | automation, page | yes |
| c.moves | data moves | 0 | 0, per dec.2026-11-10.only-new-versions-get-an-editable-copy | yes |
| c.proofs | proofs | 54 | 54 proofs named by test tasks, all agreed rows of prd/proofs.md | yes |
| c.range | range | 78 to 249 | build max(17, ceil(71/3)=24) = 24 to max(17, 71 x 2) = 142; tests 54 to 54 + 53 = 107; total 78 to 249 | yes |
| c.count | tasks | 148 | 148: 41 build (26 automation, 15 code app), 107 test; inside 78 to 249 | yes |
| c.per-row | rows per build task | at most 3 | at most 3 on every build task | yes |
| c.twins | round-1 fault: test twins repeat the whole expected | fixed | 53 of 53 pairs: each twin holds only its own oracle parts, in the proof's order (ev.size-check-test-twins.2) | yes |

## 2. Rows I opened
Round-1 reason re-checked on every pair (53, past the floor of 10): fixed. Examples read by eye: task:test-run-lists-the-nda-worst-first-stored/-screen, task:test-a-delete-takes-the-runs-stored/-screen, task:test-apply-as-a-tracked-change-stored/-screen, task:test-ana-types-into-v1-in-place-stored/-screen, task:test-switching-to-v1-shows-v1s-own-run-stored/-screen, task:test-one-contract-per-playbook-stored/-screen, task:test-undo-takes-each-apply-back-stored/-screen, task:test-an-older-version-takes-no-apply-stored/-screen, task:test-clavia-answers-quoting-the-nda-stored/-screen (run part alone), task:test-apply-with-a-comment-starts-a-thread-stored/-screen.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.reconnect-editor~legal-document.l.request (no build; source a decided rule, not today) | task:test-reconnecting-v1s-word-file-catches-up-in-order-stored, -screen | no: Reconnect is not built anywhere and no task builds it, so the re-check's input (press Reconnect on a "Not syncing, reconnect" band) cannot be made | ev.size-check-reconnect.2; prd/part-4-requests/legal-document/reconnect-editor.md "Not built yet (`ours: no-code-yet`)" |
| s.2 | legal-document.reclaim-as-version~legal-document.l.request (no build; source decided) | task:test-an-untouched-word-session-on-v1-closes-with-no-version-stored | holds: SharePoint v26 only reads legal_request (get_record_by_id, node n_req); Editor Sync v7 never names it | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "object_type": "legal_request" (read node only) |
| s.3 | legal-comment.sync-comment~legal-comment.l.request (no build; source decided) | task:test-a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync-stored | holds: Word Comments v25 reads legal_request twice (a find and get_record_by_id n_req) and writes it nowhere | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "object_type": "legal_request" |
| s.4 | legal-document.download.k.what-left-is-recorded (no build; source a field) | task:test-an-edited-v1-leaves-as-it-stands-stored | holds: waits on q.legal-email-attachment-keeps-the-words-sent (open, questions.md); default writes nothing new; the legal_email automations already write attachments | be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "attachments" |
| s.5 | legal-document.add.k.any-caller-makes-a-doc (no build; source a case waiting on a q.) | task:test-v3-keeps-its-own-doc-when-v4-comes-stored | holds: q.legal-document-add-who-may is status open in prd/part-4-requests/legal-document/add.md; default keeps today | prd/part-4-requests/legal-document/add.md line 381 |
| s.6 | legal-document.edit-in-place.r.one-edit-line-per-version-or-per-document | task:record-edit-writes-one-line-per-version | yes: the burst find filters requestId, ev and at >= cutoff only (limit 100); the task keys it by document, person and version | be:entities/WORKFLOW_DEFINITION/6aea050cad938653b0dc1951_1.json "cutoff: now - 600000L" |
| s.7 | legal-document.edit-in-place.r.an-older-versions-edit-line-names-it | task:record-edit-writes-one-line-per-version | yes: today the line takes dp.currentVersion; the task takes the version saved into | same file "cv = dp.currentVersion == null" |
| s.8 | legal-document.edit-in-place.r.who-is-told-when-an-edit-clears-an-approval | task:approval-clears-an-edited-versions-approval | yes: Approval v0 has only replace/decide paths; the task adds a clear with one Activity line and no message | be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json "ap.state = 'replaced'; ap.at = now" |
| s.9 | legal-document.edit-in-place.k.direct-call-to-another-version | task:doc-api-refuses-a-write-into-any-versions-doc | yes: Doc API v0 gates by method only | be:entities/WORKFLOW_DEFINITION/6adf4d01dc9159704c386e3d_0.json "if (!(method in ['GET', 'POST', 'PUT']))" |
| s.10 | legal-document.open-in-editor.k.add-in-finds-a-versions-file | task:word-add-in-finds-the-version-of-its-file | yes: the add-in finds one document per flat file path | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "this Word file is not a document of yours in Clavia" |
| s.11 | legal-document.open-in-editor.k.two-versions-open-at-once | task:word-clash-settles-on-the-versions-session, task:sync-now-syncs-the-version-of-the-file, task:sharepoint-syncs-each-versions-file-into-it | yes: clashes and the sync lock sit on the one editorFile | be:entities/WORKFLOW_DEFINITION/6aed7e12a3092015b2a682ee_0.json "editorFile.clashes"; 6af2b44dbee3263b44ea6eed_7.json "one sync of a document at a time" |
| s.12 | legal-document.reclaim-as-version.k.envelope-before-refusal | task:docusign-checks-sessions-before-the-envelope | yes: DocuSign v12 sends the envelope and then reports Signing's refusal | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json "DocuSign sent envelope ... but Signing refused it" |
| s.13 | legal-document.reclaim-as-version.k.old-version-file-sync-fails | task:signing-refuses-while-any-version-is-in-word | yes: Signing reads one editorFile | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json "Double rec = num(ef.reclaimedAt), opened = num(ef.openedAt)" |
| s.14 | legal-document.r.how-a-kept-comparison-follows-later-edits | task:compare-makes-a-kept-comparison-again, task:compare-dialog-shows-sides-as-they-stand | yes: Compare v10 has no remake op | be:entities/WORKFLOW_DEFINITION/6add049d4c0e205463f2d4de_10.json "the latest text version is the doc as it is now, typing included" |
| s.15 | legal-comment.sync-comment.k.too-many-threads | task:sharepoint-carries-each-versions-threads, task:word-comments-reads-each-version-as-it-stands | yes: SharePoint "Its threads, deleted ones too" and two Word Comments finds read legal_comment at limit 500, one page; both tasks page them | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "Its threads, deleted ones too" |
| s.16 | legal-document.delete.k.erase-stops-part-way, legal-document.delete.k.part-done | task:change-removes-word-files-and-finishes-on-a-rerun | yes: "Delete its comment threads" deletes legal_comment at limit 1000, offset 0, one page, and nothing outside the row is erased | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json "Delete its comment threads" |
| s.17 | legal-document.undo-suggestion.k.version-switched | task:undo-takes-the-apply-out-of-its-version | yes: undo writes /api/doc/${doc.artifactId}/ops, the row's doc | fe:documentHost/web/undo.ts "path: `/api/doc/${doc.artifactId}/ops`" |
| s.18 | legal-document.ask-in-pane.r.clavia-answers-from-the-document | task:ask-clavia-reads-the-version-on-show | yes: the pane takes the newest version and the row's artifactId | fe:clavia/intake/DocAsk.tsx "const newest = doc.versions[doc.versions.length - 1]" |
| s.19 | legal-document.track-changes.r.each-version-keeps-its-own-marks | task:track-changes-on-every-editable-version | yes: the editor is the latest version's only | fe:clavia/intake/LiveDocEditor.tsx "The latest version of a request's document, edited in place" |
| s.20 | legal-document.apply-suggestion.r.apply-works-on-the-version-on-show | task:apply-writes-into-the-version-on-show | yes: the gate turns Apply off on every version but the latest | fe:data/liveDoc.ts "if (!g.latest) return 'This is an older version. Go back to the latest to edit.'" |
| s.21 | legal-document.edit-in-place.k.switch-version-while-saving | task:editor-flushes-and-names-the-version | yes: the save path names no version today; the task passes it to Record Edit | fe:clavia/intake/LiveDocEditor.tsx, fe:data/intakeActions.ts |
| s.22 | legal-document.add~legal-activity.l.request (no build; source a today rule) | task:test-a-file-becomes-the-northwind-nda-and-then-its-v2-stored | holds: legal-document.add.r.a-file-becomes-a-document-or-the-next-version is status today | prd/part-4-requests/legal-document/add.md line 76 "status: today" |

Too few: one item missing, s.1 (Reconnect). No other: I grepped every quoted control text of the 54 proofs in app/src; only "Not syncing, reconnect" is missing (the rest are test data).
Too many: none. Single-row build tasks (task:compare-makes-a-kept-comparison-again, task:a-run-names-the-version-it-read, task:ask-clavia-reads-the-version-on-show, task:a-thread-stays-on-its-version, task:a-version-stored-before-opens-as-its-own-copy) are each one row on its own item, not smaller. No verify twins of build tasks. The test twins now each read a different part, so they are not padding; merging a pair whose screen part only reads what the API returns (SKILL.md "Which agent runs a test" rule 3, "Or") stays the planner's choice.
Tasks waiting on a q.: all 8 ids (8 waits on 7 tasks, R03) are open questions with a today default (questions.md, add.md, edit-in-place.md, open-in-editor.md); round 1 opened each task, and the tasks did not change.
Scale: Record Edit's 100 limit on legal_activity is handled by filtering the burst on the server; the 500 and 1000 limits are paged (s.15, s.16).

## 3. Send back
- legal-document.reconnect-editor~legal-document.l.request (section 4) and task:test-reconnecting-v1s-word-file-catches-up-in-order-stored / -screen: the no-build reason rests on legal-document.reconnect-editor.r.reconnecting-catches-up-what-was-queued, which is decided but `ours: no-code-yet`; 0 "Not syncing" hits and 0 Reconnect controls or ops in app/src, backend and the inventory, and 0 build tasks here or in slice.legal-document-open-in-editor (ev.size-check-reconnect.2). The proof's setup and action need the band and a press of Reconnect, so both tests fail at S8 whatever this slice builds. Either add the build of Reconnect's per-version catch-up (its SharePoint op and the page's band and button, as section 2 items with tasks), or, if Reconnect is not this slice's work, say so in section 6 and in the tasks' waits on, and send the proof's slice placement to write-proofs (then goes_to write-proofs). Run weigh.py again if section 2 grows.

## 4. Skill problems
- plan-tasks S5 (check.py P05/P08): a section 4 row whose source is a decided rule with `ours: no-code-yet` passes, though its re-check test needs an action nobody builds; smallest fix: P08 (or a new report) flags a no-build row whose `see` rule's action page says no-code-yet and that no task in the slice builds.
