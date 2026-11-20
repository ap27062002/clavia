---
id: tasks-review.legal-repository-import-upload-card-hides-and-notifies
kind: tasks-review
slice: slice.legal-repository-import-upload-card-hides-and-notifies
reviewed_by: size-checker-lb906-round-1
verdict: send-back
goes_to: write-proofs
cost: 1 reader run (this agent), about 150k tokens, about 25 minutes; local reads only, no tenant call
task_count: 65
range: 34 to 72
judged: 9b3d27a02e5d20ceb17aebf0f678caa95ff7818746e25e96bb67dbfcf6dde55a
skill_version: git:746d10f06 files:882d9a07
---

# Size check: slice.legal-repository-import-upload-card-hides-and-notifies

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth); cap 3 rows per build task | yes |
| c.rows | rows to cover | 29 | 22 rows in cases.md sections 3 to 7 (4 ripple, 4 history, 14 other) + 7 rule ids in chg.md changed (the 10 screen ids are not counted) = 29 | yes |
| c.nobuild | rows that need no build | 8 | 8: the 4 ripple keeps and the 4 history.none keeps | yes |
| c.build | rows to build | 21 | 29 - 8 = 21 | yes |
| c.items | build items | 1 | 1: code-app: Legal Brain app. No automation, object or data move needed: Import v13's status answer already carries `source: src` and the finished subtitle words ("could not be added." / "Every file that failed has now been added."); the × is page state | yes |
| c.proofs | proofs | 27 | 27 agreed rows; 24 have oracle screen + stored (or + run), 3 are screen only | yes |
| c.range | range | 34 to 72 | build 7 (max(1, ceil(21/3))) to 21 (21 x 1 layer); proofs 27 to 51 (27 + 24 doubled); sum 34 to 72 | yes |
| c.count | tasks | 65 | 14 build + 51 test = 65, inside 34 to 72 | yes |
| c.per-row | tasks per row to build | 14 for 21 | 14 build tasks, each 1 to 3 rows, all on one item; no write/check twins, no 1-row re-check tasks | yes |
| c.tests | test twins | 24 pairs | each pair splits the proof's own parts (the -screen cell holds the screen parts, the -run cell the stored parts); the screen parts read page-made words (card, notice, dialog) the API does not return, so SKILL.md rule 3's one-task option does not apply. Not padding | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-import.add-from-device~legal-repository-import.l.started-by (no build) | task:test-card-hides-with-its-x-run | the no-build reason holds: add-files writes startedBy on each line, the × in task:engine-holds-the-hide-per-batch-in-the-browser sends no close/ack. But the run task's words never say to reload and read startedBy (see f.3) | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.2 | legal-repository-import.check~legal-repository-import.l.document (no build) | task:test-one-file-runs-the-six-steps-run | holds: Check v14 writes repositoryDocumentId; the slice touches no backend | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "properties.repositoryDocumentId" |
| s.3 | legal-repository-import.retry~legal-repository-import.l.started-by (no build) | task:test-retry-every-file-left-from-the-footer-run | holds: the retry branch builds each line with `startedBy: uid` | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.4 | the 4 history.none rows (no build) | the 4 run tasks above | holds: `see legal-repository-import.history.none`, a book row that writes nothing for any import action | prd/part-6-vault/legal-repository-import/00-about.md "legal-repository-import.history.none" |
| s.5 | legal-repository-import.check.k.read-fails-while-hidden | task:status-read-has-a-time-limit, task:engine-holds-the-hide-per-batch-in-the-browser | yes: today a failed read sets readError and the card draws it; a poll skips while a read is out (`polling.current.has(key)`), so the time limit is needed for a hung read to count; the hide task adds the silent minute | fe:clavia/repository/RepositoryUploads.tsx "patch(key, (x) => ({ ...x, readError: answer.error }))" |
| s.6 | legal-repository-import.add-from-device.k.reload-while-hidden | task:engine-holds-the-hide-per-batch-in-the-browser | builds it: today the rebuild on open makes a fresh shown card from `calls.status()`; the task reads the session-storage flag back. No proof row reloads with the card hidden (f.1) | fe:clavia/repository/RepositoryUploads.tsx "if (a.batch && !now.current.length)" |
| s.7 | legal-repository-import.check.k.end-on-a-document-page | task:list-tells-the-engine-the-card-is-in-sight | yes: /repository and /repository/:documentId are two routes in App.tsx, and only RepositoryListScreen calls useRepositoryUploads, so "mounted on its own route" is right | fe:App.tsx "path=\"/repository/:documentId\"" |
| s.8 | legal-repository-import.check.k.end-outside-the-shell | task:engine-watches-from-every-shell-page | builds it: RepositoryUploadsProvider sits round the Shell's Outlet only, so the task's "outside the Shell the provider is unmounted" is today's mount. No proof row visits a route outside the Shell (f.1) | fe:clavia/Shell.tsx "<RepositoryUploadsProvider>" |
| s.9 | legal-repository-import.r.the-finished-card | task:card-turns-finished-under-the-dialog-with-a-tick | yes: the dialog is the 2nd child of the running section and the 3rd of the finished one, so React remounts it today; the tick colour fix sits in the card's style | fe:clavia/repository/UploadCornerCard.tsx "{dialog}" |
| s.10 | legal-repository-import.r.the-failed-files-summary-words | task:details-words-subtitle-and-count, task:details-reasons-first-five-then-view-all | yes, page only: the finished subtitle already comes from the server in the book's words; the running one is `inProcessSubtitle` in the page; today the dialog lists files in process above the reasons, the task reverses it | fe:data/repositoryImport.ts "subtitle: own && status.detailsSubtitle ? status.detailsSubtitle : detailsSubtitle(total, added)" |
| s.11 | legal-repository-import.r.progress-is-one-card-per-batch | task:card-words-time-left-and-rebuilt-source | yes: timeLeft today appends " · We'll notify you when it's done", and the rebuild hard-codes `source: 'device-upload'` while the status answer carries `source: src` | fe:data/repositoryImport.ts "We'll notify you when it's done" · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "progress: done ? 100 : progress, source: src" |
| s.12 | read limit 5000 at Import v13 lines 2219 and 4096 | section 5 | the left-out reasons are swapped (f.2): 2219 is the stall check's batch read, 4096 is the status read | ev.size-check-import-reads.1 |

No task waits on a q. id (R03 0), so none to open for that.

## 3. Send back
- f.1 (goes_to: write-proofs) hard-parts.md's kept "becomes: proof: <what>" lines never became rows of prd/proofs.md, so these build-task rows have no test that runs them: k.reload-while-hidden and k.end-after-a-reload (task:engine-holds-the-hide-per-batch-in-the-browser, task:engine-raises-the-notice-once-on-a-watched-end), k.end-on-another-shell-page after a reload and k.end-outside-the-shell (task:engine-watches-from-every-shell-page), k.over-a-waiting-finished-card (task:engine-tabs-and-new-upload-over-a-waiting-card), hp.notice-fires-on-a-real-end-only and hp.hide-and-notice-keyed-by-batch (task:engine-raises-the-notice-once-on-a-watched-end), hp.which-n (task:details-words-subtitle-and-count), hp.new-reason-steals-focus (task:details-reasons-first-five-then-view-all), the notice half of hp.keyboard-and-focus-for-the-x-and-notice (task:notice-shows-top-right-with-status-and-x), hp.rebuilt-card-title (task:card-words-time-left-and-rebuilt-source). Each of these tasks names a proof that proves its r. rule but does none of these actions, so P05 and R01 pass while the row ships untested. The proofs step writes the rows (decide-cases SKILL.md: "the proofs step's writer turns it into a row"); then the planner points each task at the new row. ev.size-check-hp-proofs.1
- f.2 (planner) section 5: the reasons for Import v13 line 2219 and line 4096 are swapped. Line 2219 is n_slImp, the stall check's read filtered by batch; line 4096 is n_bimp "The person's files", the status read filtered by startedBy only, which feeds `mineAll`. Give 4096 the out-of-slice reason (slice.legal-repository-import-status-read-past-5000) and 2219 the stall-check reason. ev.size-check-import-reads.1
- f.3 (planner) the 8 section 4 rows ride as re-checks on task:test-card-hides-with-its-x-run, task:test-drive-pick-a-folder-of-three-run, task:test-one-file-runs-the-six-steps-run and task:test-retry-every-file-left-from-the-footer-run by row id only. Each task's words say only the proof's stored parts, never the re-check: read startedBy on the imports after a reload while the batch runs, read the activity tables for the run's tag. Add a "Re-checks:" tail with each section 4 input, or the test agent, which reads the task cell, will not run them. ev.size-check-rechecks.1

Not faults (advice for the redo): task:engine-holds-the-hide-per-batch-in-the-browser is the fattest task (hide api, session storage, rebuild read-back, refused part, busyBatch switch, the 1-minute failed-read clock); it stays within the 3-row cap, but the errors-while-hidden half could join task:status-read-has-a-time-limit, which already names the same two rows. No backend task is truly needed (c.items). Every kept hard part lands in a build task or names an out-of-slice slice.

## 4. Skill problems
- plan-tasks, P05/R01 count a row as proved when any named proof proves the rule a k. ("other") row points at, so a case row whose own action no proof does passes; smallest fix: R01 also reports each cases.md row whose hard part says "becomes: proof:" and whose task names no proof row citing that hp id or row id.
- write-proofs / decide-cases, a kept hard part's "becomes: proof: <what>" has no check that a proof row was written for it (`grep -c "hp\." prd/proofs.md` is 0 here); smallest fix: write-proofs' check lists each such line of the slice's hard-parts.md with no proof row whose source names the hp id.
- decide-cases / plan-tasks, "out of slice: <slice id>" names slice ids found nowhere else in prd-work or prd (slice.legal-repository-import-files-together-at-the-end, -stale-upload-words, -end-past-1000-rows, -status-read-past-5000), so the left-out work has no home; smallest fix: a check that each out-of-slice id has a gap row or a slice folder.
- plan-tasks, rule 3 of "Which agent runs a test" gives one proof two test tasks run by two agents, but a stored part often reads what the screen action made (task:test-card-hides-with-its-x-run "after the press"); the run agent cannot press the ×, and nothing says how the two share one run's tag and batch; smallest fix: say in SKILL.md that the twins run as one run, the screen task first, handing its tag to the run task through needs.
