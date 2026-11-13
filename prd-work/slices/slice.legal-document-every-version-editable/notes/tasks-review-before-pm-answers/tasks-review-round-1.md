---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561
verdict: send-back
goes_to: none
cost: 1 reader run (local parse of tasks.md), about 120k tokens, about 25 minutes
task_count: 148
range: 78 to 249
judged: e0e8d68660e6629f8802e8117965eabc2e980bb58f5b2497770cf968ccfbc5d7
---

# Size check: slice.legal-document-every-version-editable

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen by Sujal Aggarwal (dec.2026-11-11.every-version-editable-depth) | yes |
| c.rows | rows to cover | 102 | 102 lines in the ROWS TO COVER list (cases.md, chg.md, dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it) | yes |
| c.nobuild | rows that need no build | 31 | 31 rows in section 4 | yes |
| c.build | rows to build | 71 | 102 - 31 = 71 | yes |
| c.items | build items | 17 | 16 automations + 1 code app, each at its highest saved version in backend/ (Add 27, Approval 0, Record Edit 1, Doc API 0, Change 2, SharePoint 26, Editor Sync 7, Sync Now 7, Word Add-in 4, Word Clash 0, Word Comments 25, Export 4, Clean Copy 5, Compare 10, Signing 16, DocuSign 12) | yes |
| c.layers | layers | 2 | automation, page | yes |
| c.moves | data moves | 0 | 0; no data move, per dec.2026-11-10.only-new-versions-get-an-editable-copy | yes |
| c.proofs | proofs | 54 | 54 proofs named by test tasks (53 lines in the list comment plus the Save as Version proof added in the move) | yes |
| c.range | range | 78 to 249 | build 24 to 142 (max(17, ceil(71/3)) to max(17, 71 x 2)), tests 54 to 107 (53 proofs counted twice), total 78 to 249 | yes |
| c.count | tasks | 148 | 148: 41 build (26 automation, 15 code app), 107 test; inside 78 to 249 | yes |
| c.per-row | rows per build task | at most 3 | at most 3 on every build task (P08 0) | yes |
| c.twins | test tasks per proof | 2 for 53 proofs | 53 pairs, and in 53 of 53 both twins carry the same full expected text (ev.size-check-test-twins.1) | no |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.add.r.each-new-version-gets-its-own-editable-doc | task:add-gives-each-new-version-its-own-doc | yes: Add numbers the next version from the list and keeps only one artifactId on the row; the task gives each version its own handle in versions. Waits on q.legal-document-add-a-versions-editable-doc-cannot-be-made and q.legal-document-add-who-may with today's way as the default; holds | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "int n = vs.size() + 1" |
| s.2 | legal-document.add.r.the-last-version-stored-before, legal-document.f.artifact-id | task:add-keeps-the-last-stored-version-live-doc | yes: the row's artifactId moves to the newest doc in the same write; propose-edits keeps writing the doc the row names, so its section 4 rows rest on this task | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "out.writePath = '/api/doc/' + aid + '/ops'" |
| s.3 | legal-document.add.k.same-time | task:add-reads-the-list-again-and-takes-no-snapshot | yes: Add writes vs + [version] from one read; the task reads again before the write per dec.2026-11-11.a-version-write-reads-the-list-again-first. Waits on q.legal-document-add-a-doc-left-when-the-version-write-fails, default writes and erases nothing; holds | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "setValue: vs + [version]" |
| s.4 | legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version | task:add-brings-words-from-word-into-their-version | yes: intoLiveDoc refuses a removed document and reads the one editorFile; the task routes Word's words to the file's version. Waits on q.legal-document-word-edit-line-per-version, default keeps one line per person per document; holds | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "if (doc.id && doc.removed == true) { out.error = 'that document was deleted'" |
| s.5 | legal-document.edit-in-place.r.an-edit-clears-the-versions-approval | task:approval-clears-an-edited-versions-approval | yes: Approval v0 has no clear op on an edit; the task adds one that re-reads the list | be:entities/WORKFLOW_DEFINITION/6addd575fabd1f57db8843f2_0.json "fieldName: 'properties.versions', setValue: vs]" |
| s.6 | legal-document.delete.r.a-delete-erases-every-versions-editable-doc | task:change-erases-every-versions-doc, task:doc-api-proves-and-allows-the-doc-erase | yes: Change v2's delete removes the row, its threads and the main document id only; nothing erases a doc. The Doc API task proves the erase first and stops to the PM (o.06) if there is none | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json "the row, with every version on it, and its comment threads go" |
| s.7 | legal-document.reclaim-as-version.k.timer-many-sessions | task:editor-sync-closes-every-versions-session | yes: the timer keys `seen` by document id, so a second session of one document is dropped; the task keys by document and version | be:entities/WORKFLOW_DEFINITION/6ae81b0ba34aee0d4eefa93d_7.json "seen.containsKey(str(x.id))" |
| s.8 | legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send | task:signing-refuses-while-any-version-is-in-word | yes: Signing reads one editorFile per document; the task reads every version's session | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json "Double rec = num(ef.reclaimedAt), opened = num(ef.openedAt)" |
| s.9 | legal-document.edit-in-place.r.a-read-only-document-says-why | task:page-gate-answers-per-version | yes: the gate refuses every version but the latest | fe:data/liveDoc.ts "if (!g.latest) return 'This is an older version. Go back to the latest to edit.'" |
| s.10 | legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:clean-copy-reads-each-version-as-it-stands | yes: the newest-or-snapshot test is in Clean Copy v5; waits on q.legal-email-attachment-keeps-the-words-sent with a write-nothing-new default; holds | be:entities/WORKFLOW_DEFINITION/6ae729e13687116aed75546c_5.json "boolean newestText = text && !(n < latest" |
| s.11 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | task:page-saves-clear-or-ask-per-version | yes, page side of the clear; waits on q.legal-document-restart-approval-on-tab-close | tasks.md section 3 |
| s.12 | legal-document.run-playbook.r.where-a-run-is-kept | task:a-run-names-the-version-it-read | yes; waits on q.legal-document-run-playbook-one-contract-per-version, and the stored key stays one per reader, document and playbook until then | fe:data/wordPlaybooks.ts "The automation keeps one contract per (reader, source 'word', document, playbook) and updates" |
| s.13 | legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | task:open-in-word-opens-the-version-on-show | yes; waits on q.legal-document-open-in-editor-re-read-while-open (R01/R04: no proof yet, open question) | tasks.md section 3 |
| s.14 | legal-document.save-version~legal-document.l.request, ~legal-activity.l.request (no build) | task:test-no-save-as-version-on-any-version-stored | holds: the source rule is status removed, and app/src holds no "Save as Version" outside tests | grep app/src "Save as Version": none |
| s.15 | legal-document.delete~legal-comment.l.document, ~legal-request.l.main-document, ~legal-email.l.document, ~legal-email.l.attachment-document (no build) | task:test-deleting-the-nda-takes-its-threads-and-keeps-the-email-stored | holds: Change v2 deletes legal_comment by documentId and unsets legal_request mainDocumentId; it has no legal_email step (its steps: The document, roles, What changes, Allowed?, A delete?, Delete its comment threads, Delete the document, Clear it as the main document, Activity, Save) | be:entities/WORKFLOW_DEFINITION/6add049ef14ba609d4f9200e_2.json "Clear it as the main document" |
| s.16 | legal-document.open-in-editor~legal-document.l.request (no build; source decided, not today) | task:test-the-first-open-in-word-makes-rq-1750s-folder-once-stored | holds: the folder is the library plus the request's number and title, one per request; the per-version file name is built in task:sharepoint-opens-each-version-as-its-own-file | be:entities/WORKFLOW_DEFINITION/6ae5fdc8bd879d1920878b09_26.json "String folderName = clean((str(rq.number) + ' ' + str(rq.title)).trim())" |
| s.17 | legal-comment.sync-comment~kind.legal-comment-origin.in-word (no build) | task:test-a-word-comment-on-v1-is-a-v1-thread-at-the-next-sync-stored | holds | be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes" |
| s.18 | legal-comment.sync-comment~kind.legal-comment-origin.in-google, legal-document.open-in-editor~kind.legal-document-editor.google (no build; source a field row) | test tasks named in section 4 | holds: legal-document.f.editor-file says "not yet for Google Docs" | prd/part-4-requests/legal-document/00-about.md line 40 |
| s.19 | legal-document.propose-edits-by-chat.r.which-version-a-chat-proposes-into (no build) | task:test-a-chat-proposes-into-v2-while-v1-is-on-show-stored | holds: Propose Edit names currentVersion and writes the row's doc | be:entities/WORKFLOW_DEFINITION/6aed5648ad938653b0173d49_4.json "Object cv = d.currentVersion" |
| s.20 | legal-document.add.k.version-that-is-never-a-doc, .k.empty-file, .k.call-fails, .k.doc-made-row-write-fails, .r.a-versions-editable-doc-cannot-be-made, .k.deleted-link, .k.empty-input (no build) | task:test-v3-keeps-its-own-doc-when-v4-comes-stored | holds: each quote is in Add v27 and each open question's default is today's way | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "if (!docOk && txt) version.text = txt.take(200000)" |
| s.21 | legal-document.download.k.signing-an-older-version, legal-document.f.locked (no build) | task:test-a-word-session-on-v1-refuses-sending-v3-stored, task:test-a-signed-nda-locks-every-version-stored | holds: Signing refuses all but the latest, and locked is one flag on the row | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json "can only be sent at its latest version, v" |
| s.22 | legal-document.run-playbook.r.where-a-run-is-kept (test pair) | task:test-a-delete-takes-the-runs-stored, task:test-a-delete-takes-the-runs-screen | no: both twins are told to check every part, screen and stored, so the screen test is asked to read OBJ_lb_contract rows and the automation test to see that no side pane is open | ev.size-check-test-twins.1 |

Too few: no item missing that I could find. Legal Document \| Propose Edit and Legal Intake \| Get Request are not build items; the first rides on Add moving the row's doc (s.2), the second is not the request page's document or comment read (app/src/data/gatedReads.ts uses List Documents and List Comments). The rename race on versions is a named gap left open by dec.2026-11-11.a-version-write-reads-the-list-again-first, not a planning miss.
Too big: none; no build task names more than 3 rows.
Read limits left out: the opened ones hold (Get Request, the Activity read that pages with Show earlier, the Word comment author lookup).

## 3. Send back
- task:test-*-stored and task:test-*-screen, 53 of 53 pairs (ev.size-check-test-twins.1): each twin repeats the proof's whole expected, so two tasks do one check and neither is scoped to what its agent can read. Cut each twin to its own oracle parts (stored, api, run for ua:automation-agent; screen for ua:test-author-agent), or, where the screen part only reads a value the API also returns (for example task:test-a-delete-takes-the-runs-screen, a document list), merge the pair into one ua:automation-agent task, as SKILL.md "Which agent runs a test" rule 3 allows. Then run weigh.py again only if the proof count moves; it does not, so the range stays.

## 4. Skill problems
- plan-tasks S5 (check.py P04/P05): two test tasks for one proof pass when both carry the full expected text; smallest fix: P05 checks that each twin's task cell holds only the expected parts of its own agent's oracle kinds.
