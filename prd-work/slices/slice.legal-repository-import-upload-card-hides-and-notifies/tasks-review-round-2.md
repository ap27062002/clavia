---
id: tasks-review.legal-repository-import-upload-card-hides-and-notifies
kind: tasks-review
slice: slice.legal-repository-import-upload-card-hides-and-notifies
reviewed_by: size-checker-lb906-round-1b
verdict: send-back
goes_to: none
cost: 1 reader run (this agent), about 110k tokens, about 20 minutes; local reads only, no tenant call
task_count: 76
range: 44 to 83
judged: ec9640504d37e7f11c08a8a39669f0a63ce184f5e113e0b261b3ba858c2c9e4b
skill_version: git:746d10f06 files:882d9a07
---

# Size check: slice.legal-repository-import-upload-card-hides-and-notifies

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth); cap 3 rows per build task | yes |
| c.rows | rows to cover | 29 | 22 in cases.md sections 3 to 7 (4 ripple, 0 part-way, 0 step kind, 4 history, 14 other) + 7 changed rule ids in chg.md = 29 | yes |
| c.nobuild | rows that need no build | 8 | 8: the 4 ripple keeps and the 4 history.none keeps | yes |
| c.build | rows to build | 21 | 29 - 8 = 21 | yes |
| c.items | build items | 1 | 1, code-app: Legal Brain app (app/src). No backend task is needed: Import v13's status answer already carries the source (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "progress: done ? 100 : progress, source: src"), the × sends no call, and Check v14 already holds passed documents with `properties.waiting` and unsets it at the batch's end (n_bDocs), so the list-side hold-back is not missing either | yes |
| c.proofs | proofs | 37 | 37 agreed rows (27 + the 10 new rows of a91feecc; proof.repository-upload-details-while-the-batch-runs was edited, not new) | yes |
| c.range | range | 44 to 83 | build 7 (max(1, ceil(21/3))) to 21 (21 x 1 layer); proofs 37 to 62 (25 need both agents by test_agents); sum 44 to 83 | yes |
| c.count | tasks | 76 | 14 build + 62 test = 76, inside 44 to 83 | yes |
| c.per-row | tasks per row to build | 14 for 21 | 14 build tasks of 1 to 3 rows, one item; no write/verify twins; no 1-row re-check tasks (the 8 section 4 rows ride on 4 run tasks, each with a "Re-checks (section 4)" tail) | yes |
| c.new-proofs | the 10 new proof rows | each named by a build task | each is named by the build task that builds what it tests, and has its test task(s) with the agent test_agents picks (end-read-after-a-reload has a run and a screen task; the other 9 a screen task) | yes |
| c.hard-parts | kept hard parts | in a task or out of slice | 30 kept: 19 named by id in a task cell; 7 land through the k. row or decision they became (hide-held-above-the-list, hide-and-notice-across-a-reload, upload-off-while-hidden, notice-and-card-together, notice-closed-on-the-list, end-under-upload-details, hidden-card-hides-read-errors, keyboard-and-focus-for-the-x-and-notice); notice-rests-on-an-open-question in section 6; backend-half, stale-step-words, notice-in-the-message-area, batch-over-1000, status-read-past-5000 stated out of slice. 2 dropped (view-all-below-the-fold, render-cost) | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-import.add-from-device~legal-repository-import.l.started-by (no build) | task:test-card-hides-with-its-x-run | holds: add-files writes `startedBy: uid`; the × is page state with no call. The reason's "unsets it only in its ack branch" is not exact: Retry all's n_rtAck also unsets startedBy on the old batch's added lines; the conclusion still holds, since the × sends neither | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" · same file, node n_rtAck "properties.startedBy" |
| s.2 | legal-repository-import.add-from-connection~legal-repository-import.l.started-by (no build) | task:test-drive-pick-a-folder-of-three-run | holds: same add-files call; re-check tail reads startedBy | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.3 | legal-repository-import.check~legal-repository-import.l.document (no build) | task:test-one-file-runs-the-six-steps-run | holds: Check v14 writes repositoryDocumentId; re-check tail reads it | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "properties.repositoryDocumentId" |
| s.4 | legal-repository-import.retry~legal-repository-import.l.started-by (no build) | task:test-retry-every-file-left-from-the-footer-run | holds: the retry branch builds each line with startedBy the caller | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.5 | the 4 history.none rows (no build) | the 4 run tasks above | holds: Import v13 and Check v14 name no activity object (object_type list: legal_repository_import, legal_repository_document, legal_document, legal_request, legal_intake_settings, ai_agent); each run task's tail reads the activity tables | prd/part-6-vault/legal-repository-import/00-about.md "legal-repository-import.history.none" |
| s.6 | legal-repository-import.r.hiding-the-card | task:card-has-a-round-x-that-hides-it, task:engine-holds-the-hide-per-batch-in-the-browser | yes: UploadsApi has cancel, close, retry, retryAll and no hide today; the task adds hide and keeps it off close/ack | fe:clavia/repository/uploadsContext.ts "close: (key: string) => void" |
| s.7 | legal-repository-import.check.k.end-on-another-shell-page | task:engine-watches-from-every-shell-page | yes: the engine mounts only once `want` is called, and only useRepositoryUploads calls it | fe:clavia/repository/RepositoryUploads.tsx "{wanted && REPOSITORY_IMPORT && <UploadEngine publish={setApi} />}" |
| s.8 | legal-repository-import.check.k.end-on-a-document-page | task:list-tells-the-engine-the-card-is-in-sight | yes: /repository and /repository/:documentId are two routes | fe:App.tsx "path=\"/repository/:documentId\"" |
| s.9 | legal-repository-import.r.the-failed-files-summary-words | task:details-words-subtitle-and-count | yes: mergeLines drops a local line by file name alone today | fe:data/repositoryImport.ts "const seen = new Set(server.map((l) => l.fileName))" |
| s.10 | legal-repository-import.r.the-finished-card (the tick) | task:card-turns-finished-under-the-dialog-with-a-tick | no, wrong file (f.2): UploadCornerCard.tsx sets no colour; the white disc comes from repository.css, which task:look-values-in-the-stylesheet also claims | fe:clavia/repository/repository.css ".rp-up-ic .wc-ic { width: 12px; height: 12px; margin: 0; color: #fff; }" · fe:clavia/shared/WorkingCard.tsx "fill=\"currentColor\"" |
| s.11 | legal-repository-import.add-from-device.k.upload-while-hidden, add-from-device.r.a-second-upload-while-one-runs | task:list-upload-off-says-a-notice-will-come | yes: Upload uses the native disabled and today's tooltip says to cancel | fe:clavia/repository/RepositoryListScreen.tsx "busy ? 'Wait until your upload finishes, or cancel it.'" |
| s.12 | legal-repository-import.add-from-device.k.focus-after-hide | task:list-upload-off-says-a-notice-will-come, task:card-has-a-round-x-that-hides-it | yes: the heading has no tabIndex today | fe:clavia/repository/RepositoryListScreen.tsx "<h1 className=\"view-title\">Repository</h1>" |
| s.13 | hp.new-reason-steals-focus (in r.the-failed-files-summary-words) | task:details-reasons-first-five-then-view-all | yes: the first reason heading takes autoFocus today | fe:clavia/repository/UploadDetailsDialog.tsx "autoFocus={first}" |
| s.14 | proof.repository-upload-long-names-and-many-failed-files | task:test-long-names-and-many-failed-files-run | no (f.1): the cell reads "a test run proves" and nothing after it | prd-work/slices/slice.legal-repository-import-upload-card-hides-and-notifies/tasks.md "a test run proves  \|" |

No task waits on a q. id (R03 0). Round-1 faults: f.1 fixed (10 proof rows agreed in a91feecc, each named by its build task); f.2 fixed (section 5 now gives Import v13 line 2219 the stall-check reason and line 4096 the status-read reason); f.3 fixed (each of the 4 run tasks has a "Re-checks (section 4)" tail with its input).

## 3. Send back
- f.1 (planner) task:test-long-names-and-many-failed-files-run has an empty claim, "a test run proves  |". The proof's oracle is screen only; the run task exists only because the setup reads at run time that the 0-byte files have failed while the signed scans are still in process (the proof's own setup words). Write that gate into the cell (read the run's imports for that state, else mark the row not runnable, and hand the go to task:test-long-names-and-many-failed-files-screen), or the automation agent gets a brief with nothing to do.
- f.2 (planner) task:card-turns-finished-under-the-dialog-with-a-tick says the all-added tick is fixed "in app/src/clavia/repository/UploadCornerCard.tsx ... by no longer setting the glyph's colour to white", but that file sets no colour: the white comes from repository.css `.rp-up-ic .wc-ic { ... color: #fff; }` (MARK.done fills its circle with currentColor). task:look-values-in-the-stylesheet already claims "the all-added mark a solid green circle with a white tick" in repository.css. Give the tick to the stylesheet task only (it then also names legal-repository-import.r.the-finished-card or keeps naming its own rows), and drop it from the card task, so two tasks do not each build it in a different file.

Not faults: task:engine-holds-the-hide-per-batch-in-the-browser is still the fattest task (hide api, session storage, read-back, refused parts, busyBatch switch, the minute clock), within the 3-row cap. The proofs written for dec.2026-11-19.an-error-while-the-card-is-hidden (a-refused-part..., a-refused-first-part..., a-refusal-naming-her-running-upload..., and the hidden-card minute row it already names) are built by that task, but only the minute row sits in its proofs cell; naming the refused-part ones there too would tell the builder what to run. s.1's "only in its ack branch" wording can be made exact (n_rtAck also unsets) when the row is touched.

## 4. Skill problems
- plan-tasks, P04/P05 make a second (run) test task for a screen-only proof whose setup holds a run-time read (BACKEND_SETUP_WORDS), but nothing checks that the task cell then says what the run does: here it is empty and every check passes; smallest fix: P05 blocks a test task whose cell has no words after "proves", and SKILL.md "Which agent runs a test" says a setup-only run task states the setup read and hands off to the screen task.
- plan-tasks, P09 compares rows on an item, so two tasks that build the same visible change under different rows in different files (the tick here) pass; smallest fix: none by script is cheap; add to size-checker.md section 3 "two task cells describing the same change" as a thing to look for.
- decide-cases / plan-tasks (still open from round 1), "out of slice: <slice id>" names slice ids that exist nowhere else in prd-work or prd (slice.legal-repository-import-end-past-1000-rows, -status-read-past-5000, -files-together-at-the-end, -stale-upload-words), so section 5's left-out reasons point at no home; smallest fix: a check that each out-of-slice id has a gap row or a slice folder.
- plan-tasks (still open from round 1), the run/screen twins of one proof share one run's tag and batch, but their needs do not order them (task:test-card-hides-with-its-x-run does not need its -screen twin); smallest fix: SKILL.md says the screen twin runs first and the run twin needs it.
