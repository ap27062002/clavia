---
id: tasks-review.legal-repository-import-upload-card-hides-and-notifies
kind: tasks-review
slice: slice.legal-repository-import-upload-card-hides-and-notifies
reviewed_by: size-checker-lb906-round-2
verdict: pass
goes_to: none
cost: 1 reader run (this agent), about 130k tokens, about 25 minutes; local reads only, no tenant call
task_count: 76
range: 44 to 83
judged: 54cbd3a83e51679a851c65efcd07e481b9c6710484a4cabbd74452af76a52060
skill_version: git:746d10f06 files:882d9a07
---

# Size check: slice.legal-repository-import-upload-card-hides-and-notifies

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen (dec.2026-11-12.repository-depth; size-first.json depth how: chosen) | yes |
| c.rows | rows to cover | 29 | 22 rows in cases.md sections 3 to 7 (4 ripple, 4 history, 14 other) + 7 rule ids changed in chg.md (the 10 screen ids are not row kinds that count) = 29 | yes |
| c.nobuild | rows that need no build | 8 | 8 in section 4 (4 ripple, 4 history) | yes |
| c.build | rows to build | 21 | 29 - 8 = 21 (7 rules + 14 k rows) | yes |
| c.items | build items | 1 | 1: code-app Legal Brain app; Import v13's status already answers source: src, so no automation, object or data move | yes |
| c.layers | layers | 1 | 1 (page) | yes |
| c.moves | data moves | 0 | 0 | yes |
| c.proofs | proofs | 37 | 37 agreed rows in prd/proofs.md proving an id the slice touches; 25 need both test agents by test_agents (24 with a stored or run part, 1 by its setup), 12 screen only | yes |
| c.range | range | 44 to 83 | build 7 (ceil 21/3) to 21 (21 x 1) + proofs 37 to 62 + moves 0 = 44 to 83 | yes |
| c.count | tasks | 76 | 76: 14 build + 62 test (37 + 25), inside 44 to 83 | yes |
| c.per-row | rows per build task | at most 3 | 14 build tasks for 21 build rows, each 1 to 3 rows, all on one code app in named files | yes |
| c.tests | test tasks per proof | one, or two when both agents | every proof's test task count equals len(test_agents(oracle, setup, action)); no mismatch | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | legal-repository-import.r.hiding-the-card | task:engine-holds-the-hide-per-batch-in-the-browser, task:card-has-a-round-x-that-hides-it, task:status-read-has-a-time-limit | yes: no hide exists today, and a failed read shows at once; the tasks add hide(key), the per-tab flag by server batch, the error returns and the minute clock; the time limit is needed because poll skips while a read is out | fe:clavia/repository/RepositoryUploads.tsx "a failed read stops nothing: the card says why" · fe:clavia/repository/RepositoryUploads.tsx "if (!b?.batch \|\| polling.current.has(key)) return" |
| s.2 | legal-repository-import.r.progress-is-one-card-per-batch | task:card-words-time-left-and-rebuilt-source | yes: timeLeft today appends the notify words, and the card rebuilt on open is always device-upload; Import's status already returns the source, so this is UI only | fe:data/repositoryImport.ts "· We'll notify you when it's done" · fe:clavia/repository/RepositoryUploads.tsx "source: 'device-upload'," · be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "source: src" |
| s.3 | legal-repository-import.check.k.end-on-another-shell-page | task:engine-watches-from-every-shell-page | yes: today only the Repository screen's want boots the engine, so after a reload on another page nothing watches; the task boots it from the provider when this tab holds a running batch | fe:clavia/repository/uploadsContext.ts "called by the Repository screen, so nobody else boots it" |
| s.4 | legal-repository-import.check.k.end-after-a-reload | task:engine-raises-the-notice-once-on-a-watched-end | yes: the rebuild on open sets phase done straight from a.done; the task raises the notice only on a watched move to done, so a rebuilt end raises none | fe:clavia/repository/RepositoryUploads.tsx "phase: a.done ? 'done' : 'checking'," |
| s.5 | legal-repository-import.check.k.end-under-upload-details | task:card-turns-finished-under-the-dialog-with-a-tick, task:list-tells-the-engine-the-card-is-in-sight | yes: the running and finished cards are two return branches that each draw {dialog}, so the dialog remounts at the end; the task keeps one element; the list task counts the card in sight | fe:clavia/repository/UploadCornerCard.tsx "if (b.phase !== 'done') {" |
| s.6 | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | task:list-upload-off-says-a-notice-will-come | yes: Upload is native disabled with 'Wait until your upload finishes, or cancel it.'; the task makes it aria-disabled with the decided tooltip | fe:clavia/repository/RepositoryListScreen.tsx "disabled={!ready}" |
| s.7 | legal-repository-import.r.the-failed-files-summary-words | task:details-words-subtitle-and-count, task:details-reasons-first-five-then-view-all, task:look-values-in-the-stylesheet | yes: three files (repositoryImport.ts, UploadDetailsDialog.tsx, repository.css); the dialog height is 290px today | fe:clavia/repository/repository.css ".pb-dlg.rp-ud { width: min(448px, calc(100vw - 32px)); height: 290px;" |
| s.8 | legal-repository-import.r.the-finished-card (the tick) | task:look-values-in-the-stylesheet | yes: the white glyph comes from the stylesheet, and only the stylesheet task now builds the tick (round 2 f.2 fixed) | fe:clavia/repository/repository.css ".rp-up-ic .wc-ic { width: 12px; height: 12px; margin: 0; color: #fff; }" |
| s.9 | legal-repository-import.add-from-device~legal-repository-import.l.started-by (section 4) | task:test-card-hides-with-its-x-run | holds: Import v13 is the highest saved copy (no _14) and writes startedBy: uid; the × is page state with no call; the run task re-checks startedBy after the press and a reload | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.10 | legal-repository-import.add-from-connection~legal-repository-import.l.started-by (section 4) | task:test-drive-pick-a-folder-of-three-run | holds: same add-files branch; the run task re-checks startedBy while the batch runs | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.11 | legal-repository-import.retry~legal-repository-import.l.started-by (section 4) | task:test-retry-every-file-left-from-the-footer-run | holds: the retry line also takes startedBy: uid; re-checked on the new imports | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "startedBy: uid" |
| s.12 | legal-repository-import.check~legal-repository-import.l.document (section 4) | task:test-one-file-runs-the-six-steps-run | holds: Check v14 is the highest saved copy; the slice changes no backend; the run task re-checks repositoryDocumentId once Added | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "properties.repositoryDocumentId" |
| s.13 | the 4 history.none rows (section 4) | the four run tasks above | holds: the history table row has no status column, so I opened the code: the slice changes only app/src page state, and Import v13 and Check v14 name no activity table; each run task reads the activity tables for the run's tag | see legal-repository-import.history.none |

No task waits on a q. id (R03 0).

## 3. Send back
None: every count matches my own, every opened row is built or re-checked by its task at the highest saved version, and round 2's faults are fixed: f.1, task:test-long-names-and-many-failed-files-run now states the setup's run-time read and its hand-off to the screen test; f.2, the tick is built by task:look-values-in-the-stylesheet only, and task:card-turns-finished-under-the-dialog-with-a-tick says so. No padding: no build task is cut smaller than one row on one item, and no build task has a twin verify task. The second test task of each of the 25 two-agent proofs is what "Which agent runs a test" asks for. No fat task: each build task names at most 3 rows. No missing task: the status answer already carries source, so no backend item is missing. Section 5's left-out reasons hold for every limit in an automation the slice does not change. For the person: hp.status-read-past-5000 (Import's status reads one page of 5000 rows, so done can turn true early and the notice can come too soon) is left to slice.legal-repository-import-status-read-past-5000 by decide-cases. That slice does not exist yet in prd-work/slices or the gap list.

## 4. Skill problems
- plan-tasks, scripts/common.py BACKEND_SETUP_WORDS: "schedule" matches inside a file name in a proof's setup ("every schedule annexe", proof.repository-upload-long-names-and-many-failed-files), so test_agents asks for a run task for a screen-only proof. Here the run task has a real job (the setup's run-time read), so no harm this time. Smallest fix: skip quoted names and file names (text ending in .pdf, .docx) before the word match.
- plan-tasks, check P11: section 5 accepts "left out: out of slice: slice.<id>" when that slice exists nowhere (no folder in <work>/slices, no gap row). So a read limit the slice's rules touch can be dropped with no owner (slice.legal-repository-import-status-read-past-5000, slice.legal-repository-import-end-past-1000-rows). Smallest fix: P11 checks that the named slice has a folder or a gap row, and reports it when it has neither.
