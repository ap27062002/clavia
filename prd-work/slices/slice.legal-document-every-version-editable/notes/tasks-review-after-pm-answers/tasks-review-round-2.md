---
id: tasks-review.legal-document-every-version-editable
kind: tasks-review
slice: slice.legal-document-every-version-editable
reviewed_by: size-checker-lb561-c2r2
verdict: send-back
round: 2
goes_to: write-proofs
cost: 1 reader run (local python and grep over tasks.md, the saved automations in this worktree and in the main checkout's Nebula sync, and app/src; no tenant call), about 120k tokens, about 20 minutes
task_count: 170
range: 89 to 297
judged: dd0e4351aa52db89384be4cf7399826d135a853bc59d360e373426a7ee9ee6e3
---

# Size check: slice.legal-document-every-version-editable

Round 2 of the size-check cycle after the PM's LB-561 answers. A fresh checker: I wrote no task and did not do round 1. My own pass came before the planner's section 6 notes.

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, dec.2026-11-11.every-version-editable-depth | yes |
| c.rows | rows to cover | 113 | 113 in the ROWS TO COVER list (112 in round 1, plus legal-document.add.k.asker-still-submitting) | yes |
| c.nobuild | rows that need no build | 23 | 23 rows in section 4 | yes |
| c.build | rows to build | 90 | 113 - 23 = 90; every one is named by a task | yes |
| c.proofs | proofs | 59 | 59 distinct proof ids, each named by test tasks | yes |
| c.count | tasks | 170 | 170: 34 backend, 19 frontend, 117 test; inside 89 to 297 | yes |
| c.new | tasks added since round 1 (168) | 2 | task:docusign-sends-the-version-picked-and-refuses-a-comparison, task:request-form-sends-its-papers-with-the-submit | yes |
| c.waits | tasks that wait on a q. id | 20 | 20 | yes |

Too many? No: no twin "verify" tasks, the two new tasks each change a different item. Too few? Yes, see section 3: the DocuSign code the plan changes is no longer in Legal Intake | DocuSign at its highest saved version.

## 2. Rows I opened
Round 1's four reasons first, then 6 other rows.

| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | round 1 f.1: legal-document.add.r.who-may-add, legal-document.add.k.asker-still-submitting | task:add-checks-who-may-add, task:request-form-sends-its-papers-with-the-submit, task:test-only-legal-and-priya-while-submitting-add-stored/-screen | fixed: the open one-way q.legal-document-add-who-is-still-submitting (questions.md, recommended and default written) now holds the choice; all four tasks wait on it; only the caller-and-role read with legal let through is built now, which refuses nobody, and no stored mark is built before the answer. A task that waits on an open question is fine | questions.md "How is \"while they submit\" told apart from later?" |
| s.2 | round 1 f.2: legal-document.download.k.signing-an-older-version, legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:docusign-sends-the-version-picked-and-refuses-a-comparison | fixed in the plan: a new task refuses a comparison and takes the latest non-comparison before the envelope. But see s.7: the code it changes moved at DocuSign v18 | tasks.md task cell |
| s.3 | round 1 f.3: legal-document.add.r.a-failed-add-removes-what-it-made | task:add-removes-what-a-failed-add-made, task:test-an-empty-docx-adds-nothing-and-says-why-stored | fixed: part (a) is now UNPROVEN, not buildable now, with a find-or-probe first step that runs nothing destructive and a named approver (Sujal Aggarwal); the test's file-removal parts are NOT RUN NOW for the same reason | tasks.md "Part (a), UNPROVEN, not buildable now" |
| s.4 | round 1 f.4: legal-document.run-playbook.r.where-a-run-is-kept | task:test-a-delete-takes-the-runs-stored/-screen | fixed by round 1's second way: both tests are NOT RUN NOW until o.06 is proven, like the other delete tests. The proof was not restated; task:change-takes-the-runs-of-every-version has no runnable proof until then (section 6 asks write-proofs to restate it) | tasks.md "NOT RUN NOW: blocked on today.md o.06" |
| s.5 | legal-document.add.r.a-versions-editable-doc-cannot-be-made | task:add-adds-nothing-when-a-versions-doc-cannot-be-made | yes: the 200,000-character fallback the task removes is still in Add at its newest sync (v30, LB-578 changed only the tracked-change read) | be:6add049cf14ba609d4f92000_30.json "take(200000)" (main checkout sync) |
| s.6 | legal-document.download.k.signing-an-older-version | task:signing-sends-any-version-not-a-comparison | yes: Signing v17 (newest sync) still refuses "can only be sent at its latest version, v"; v17 changed only the DocuSign connection | be:6addd56ffabd1f57db884308_17.json "can only be sent at its latest version, v" |
| s.7 | legal-document.reclaim-as-version.k.envelope-before-refusal, legal-document.reclaim-as-version.r.a-session-on-any-version-refuses-the-send, and the two 8B rows | task:docusign-checks-sessions-before-the-envelope, task:docusign-sends-the-version-picked-and-refuses-a-comparison | no: both tasks quote DocuSign v12. At its highest saved version, v18 (LB-521, deployed), DocuSign has 8 steps and hands the whole send to a called automation 6af2bb475a29e6a9be4f9408 "DocuSign actions"; the version pick and the refusals are not in DocuSign any more, and that automation is not in section 2, not in the inventory and not saved locally (ev.c2r2-size-check-docusign-moved.1). Fault f.1 | ev.c2r2-size-check-docusign-moved.1 |
| s.8 | same DocuSign rows | proof.a-word-session-on-v1-refuses-sending-v3, proof.an-edited-v1-leaves-as-it-stands | no: both proofs say "no screen reaches the signing automations from the app yet" and call Signing by hand. The app's send dialog does reach them: useSendForSignature calls Legal Intake \| DocuSign op send, DocuSign by default. So no proof runs the path the screen uses, and the DocuSign tasks pass even if DocuSign is wrong. The planner wrote this gap in section 6. Fault f.2 | fe:app/src/data/signing.ts "DocuSign — `Legal Intake \| DocuSign` (`6ae5ad4f6db84f2d75f8c4c9`) `op: \"send\"`" |
| s.9 | legal-document.download.r.an-edited-older-version-leaves-as-it-stands | task:send-dialog-offers-every-version-not-a-comparison | yes: sendableVersion still gates isSendable to one version; the task changes the existing list | fe:app/src/clavia/intake/sendSignature.ts "sendableVersion(d) != null" |
| s.10 | Editor Sync's one entry per document | the Editor Sync task | holds: v8 (newest sync, LB-535) now syncs each document through Sync Now, and still keys the timer's entries on the document id | be:6ae81b0ba34aee0d4eefa93d_8.json "seen.containsKey(str(x.id))" |
| s.11 | the other build items' cited code | Doc API, Change, SharePoint, Word Comments, Export, Compare tasks | holds: each has a newer version in the main checkout's sync (v5, v3, v31, v27, v5, v12), and each quoted line is still there (ev.c2r2-size-check-docusign-moved.1, last line) | ev.c2r2-size-check-docusign-moved.1 |

## 3. Send back
- f.1 task:docusign-checks-sessions-before-the-envelope / task:docusign-sends-the-version-picked-and-refuses-a-comparison: Legal Intake | DocuSign v18 has 0 copies of the quoted v12 line and passes the send to a called automation 6af2bb475a29e6a9be4f9408 that is not a build item or in the inventory (ev.c2r2-size-check-docusign-moved.1). Sync the backend, read v18 and 6af2bb475a29e6a9be4f9408, add that automation to section 2 and the inventory, and point both DocuSign tasks at the code that really picks the version.
- f.2 proof.a-word-session-on-v1-refuses-sending-v3 and proof.an-edited-v1-leaves-as-it-stands: their setup says no screen reaches the signing automations, but app/src/data/signing.ts sends through Legal Intake | DocuSign by default, so no proof runs DocuSign's comparison refusal, its default version, or its session check before the envelope. goes_to write-proofs: add a proof, or restate one, that sends through DocuSign from the send dialog to a test signer (a comparison named, and no v on a document whose last version is a comparison: refused, no envelope made); then the planner names it on the DocuSign tasks.

## 4. Skill problems
- plan-tasks, size checker reads: the worktree's backend/entities can be older than the app's last Nebula sync (here DocuSign v12 in the worktree, v18 deployed), and nothing in plan-tasks makes the planner sync or compare before quoting "the highest saved version"; smallest fix: check.py warns when a quoted entity has a higher _<n>.json in the main checkout's sync, or the planner card says to sync first.
- plan-tasks, waits on (repeat of round 1): the column takes only q. ids, so tasks blocked on o.06 name the answered q.legal-document-delete-when-a-copy-cannot-be-erased; smallest fix: let waits on take a today.md o. id, and make P10 check that it exists.
