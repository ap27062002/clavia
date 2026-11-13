---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-c2
verdict: send-back
round: 1
goes_to: make-decisions, write-proofs
cost: 1 reader run (local python over tasks.md and the saved automations, no tenant call), about 150k tokens, about 22 minutes
task_count: 168
range: 89 to 295
judged: 9f3ec3a4b5708f1480567478c6f394fc1dd718870935d787e350b69cc80a5cc8
---

# Size check: slice.legal-document-every-version-editable

Round 1 of a new size-check cycle after the PM's LB-561 answers (Apoorva Ankit, 2026-11-11: 1A, 2A, 3B, 4A, 5A, 6 and 7B keep today, 8B, 9B). The earlier cycle is in notes/tasks-review-before-pm-answers/.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, dec.2026-11-11.every-version-editable-depth (size.json: stored shape and door words in chg.md) | yes |
| c.rows | rows to cover | 112 | 112 in the ROWS TO COVER list (cases.md, chg.md changed, the two dec.2026-11-10 run rows, and 3 rows added from P02) | yes |
| c.nobuild | rows that need no build | 23 | 23 rows in section 4 | yes |
| c.build | rows to build | 89 | 112 - 23 = 89 | yes |
| c.proofs | proofs | 59 | 59 distinct proof ids named by tasks, each by its test tasks | yes |
| c.count | tasks | 168 | 168 rows in section 3: 33 automation, 18 page, 117 test; inside 89 to 295 | yes |
| c.per-row | tasks per row to build | at most 3 rows per task | 51 build tasks for 89 build rows; no build task names more than 3 rows | yes |
| c.new | tasks added since the last passed plan (150) | 19 | 18 new ids (8 build, 10 test) against the committed tasks.md; 150 + 18 = 168. The planner's "19" is a miscount, not a fault | yes |

Too many? No: the 10 new tests are one stored and one screen task per new proof, which P05 asks for. Too few? Yes, see section 3: DocuSign is reached by 8B and has no task for it.

## 2. Rows I opened
New rows to cover from the PM answers: 12. Opened: 11 of them, and 2 older rows the new work reaches.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-document.add.r.a-versions-editable-doc-cannot-be-made, legal-document.add.k.empty-file | task:add-adds-nothing-when-a-versions-doc-cannot-be-made | yes: the fallback the task removes is there in Add v27, and the page already shows Add's reason | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "if (!docOk && txt) version.text = txt.take(200000)"; fe:clavia/intake/RequestPage.tsx "failureMessage(failure, 'Legal Document \| Add did not finish.')" |
| s.2 | legal-document.add.r.a-failed-add-removes-what-it-made, legal-document.add.k.doc-made-row-write-fails | task:add-removes-what-a-failed-add-made | part (b), the doc erase, is blocked on o.06 and says so: holds. Part (a) is called "buildable now", but no saved automation has a step that removes an uploaded stored file, Add v27 included (ev.c2-size-check-file-removal.1); the task's own fallback is "stops and goes back to the person". Fault f.3 | ev.c2-size-check-file-removal.1 |
| s.3 | legal-document.add.r.who-may-add, legal-document.add.k.who-may, legal-document.add.k.any-caller-makes-a-doc | task:add-checks-who-may-add | the legal half holds: Add v27 already reads the caller and their roles (LEGAL_ROLES, standard_entities_fetch_users_roles). The "requester while they submit" half has nothing to read: RequestForm makes the request first and calls Add after it, and nothing stored or sent tells a submit's Add from a later Add by the requester. The task leaves the choice to build time, and a new stored mark is a one-way door with no q. id. Fault f.1 | fe:clavia/intake/RequestForm.tsx "The request itself is already submitted either way."; be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "Set LEGAL_ROLES" |
| s.4 | legal-document.edit-in-place.r.a-word-edit-line-per-version, legal-document.edit-in-place.k.word-edit-line-per-version | task:add-writes-one-word-line-per-version | yes: the seen test keys on document and person only, and the line refs the current version, as the task says | be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "ref: [docId: str(doc.id), v: cur]" |
| s.5 | legal-document.delete.r.refused-until-every-copy-can-be-erased, legal-document.delete.k.copy-cannot-be-erased, legal-document.delete.k.call-fails | task:change-refuses-a-delete-while-a-copy-cannot-be-erased | yes: the refusal comes before any erase or delete, a document with no per-version copy still deletes, and the page shows Change's reason as it is | fe:clavia/intake/RequestPage.tsx "could not be deleted." |
| s.6 | legal-document.delete.r.a-delete-erases-every-versions-editable-doc, legal-document.delete.r.each-versions-word-file-on-delete | task:doc-api-proves-and-allows-the-doc-erase, task:change-erases-every-versions-doc, task:change-removes-word-files-and-finishes-on-a-rerun and their 6 tests | yes: each says BLOCKED or NOT RUN NOW on o.06 in its cell, and section 6 lists them; the delete part is not shipped as if erase existed, since the refusal (s.5) holds until the erase is proven | tasks.md section 6 "Blocked on o.06" |
| s.7 | legal-document.delete.k.run-contracts | task:change-takes-the-runs-of-every-version, task:test-a-delete-takes-the-runs-stored/-screen | the build task holds for documents with no per-version copy. Its proof deletes the Northwind NDA, whose versions each have their own doc, so under 9B the delete is refused and both tests fail as written; the tests wait on nothing. Fault f.4 (the planner saw it, notes/task-planner-lb561b.md) | prd/proofs.md proof.a-delete-takes-the-runs |
| s.8 | legal-document.delete.k.request-delete-and-a-copy-that-cannot-be-erased (section 4) | re-check in task:test-a-delete-is-refused-while-a-copy-cannot-be-erased-stored | holds as out of slice: Legal Request \| Delete deletes legal_document rows itself and never calls Change, so this slice leaves it unchanged; the open one-way q.legal-request-delete-refused-while-a-copy-cannot-be-erased has owners. Note for the person: once Add makes per-version docs, a request delete leaves them with nothing naming them until that slice lands | be:entities/WORKFLOW_DEFINITION/6ae43df83687116aedfd403d_2.json "The request's documents, read before the delete so their versions can be counted" |
| s.9 | legal-document.download.k.signing-an-older-version, legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:signing-sends-any-version-not-a-comparison | yes for Signing: the "only the latest" refusal is there, and the task keeps a comparison refused | be:entities/WORKFLOW_DEFINITION/6addd56ffabd1f57db884308_16.json "can only be sent at its latest version, v" |
| s.10 | same rows | task:send-dialog-offers-every-version-not-a-comparison | yes: sendableVersion and firstPick give only the latest, and both send starts (header and document menu) use this one dialog | fe:clavia/intake/sendSignature.ts "The one version that may go: the latest that isn't a comparison" |
| s.11 | same rows, and legal-document.reclaim-as-version.k.envelope-before-refusal | task:docusign-checks-sessions-before-the-envelope | no for 8B: DocuSign v12 repeats Signing's refusals before it makes the envelope, but has no comparison refusal, and when no v is given it takes the last version, where Signing takes the latest that is not a comparison. After 8B, a send that names a comparison, or names no v on a document whose last version is a comparison, makes a real envelope and emails the signers, and then Signing refuses it. No task changes DocuSign for 8B. Fault f.2 | be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json "int v = num(it.v) != null ? (num(it.v) as int) : n" |
| s.12 | legal-document.edit-in-place.r.restart-approval-after-a-closed-tab, legal-document.edit-in-place.k.next-open-ask-is-stored | task:page-asks-at-the-next-open-after-a-closed-tab and its two tests | yes: all three wait on q.legal-document-restart-approval-ask-is-stored and store nothing until it is answered | tasks.md waits on column |
| s.13 | legal-document.open-in-editor.r.the-page-re-reads-while-word-has-the-file | task:open-in-word-opens-the-version-on-show | holds: waits on q.legal-document-open-in-editor-re-read-while-open, the same as in the last passed plan | tasks.md waits on column |

## 3. Send back
- f.1 task:add-checks-who-may-add: under 3B the requester may add only "while they submit", but the server has nothing that tells a submit's Add from a later Add by the requester (RequestForm makes the request, then calls Add). The task says it will stop at build time and ask. That choice is a new stored mark, or a rule nobody decided, such as a time window or "no documents yet", so it is a one-way door with no q. id, and the question said no option changes a stored shape. goes_to make-decisions: ask how a submit's Add is told apart, then re-plan the task.
- f.2 task:docusign-checks-sessions-before-the-envelope / task:signing-sends-any-version-not-a-comparison: 8B changes what Signing refuses, but DocuSign v12, which repeats Signing's refusals before it makes the envelope, gets no change for it. Add to the DocuSign task, or a new DocuSign task: refuse a comparison version, and default to the latest version that is not a comparison, both before the envelope. Without this, a refused send still emails real signers (s.11).
- f.3 task:add-removes-what-a-failed-add-made: part (a) is called "buildable now", but it calls a stored-file removal that no saved automation has (ev.c2-size-check-file-removal.1). Mark part (a) as unproven, the way o.06 is marked, with a probe step or a named person, and stop calling it buildable now. Its test task:test-an-empty-docx-adds-nothing-and-says-why-stored checks that removal step and waits on nothing.
- f.4 task:test-a-delete-takes-the-runs-stored and task:test-a-delete-takes-the-runs-screen: under 9B the delete in proof.a-delete-takes-the-runs is refused, because its NDA has per-version docs, so both tests fail as written and wait on nothing. goes_to write-proofs: give that proof a document with no per-version copy, or make it run only once o.06 is proven (the planner's own note asks for this).

## 4. Skill problems
- plan-tasks, waits on: the column takes only q. ids, so a task blocked on an open item of today.md (o.06) names an answered question (q.legal-document-delete-when-a-copy-cannot-be-erased) and reads as unblocked to anyone who sorts by waits; smallest fix: let waits on take a today.md o. id, and make P10 check that it exists.
- plan-tasks, size-checker card: the card says "do not read the planner's notes before your own pass", but the main session's brief points the checker at them first; smallest fix: the card or LINE.md says the brief must not name the planner's notes.
