---
slice: slice.legal-repository-import-upload-corner
kind: today
from: request
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: lb-864-upload-ui
made_at: 2026-11-15T14:55:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-15.repository-upload-corner
---

# Today: the upload runs in a corner card, Upload details retries failed files, Upload is off while one runs

Read on origin/main 5d6cf994, which holds the book of PR #663 (9b17bdb4) and the prototype of PR
#662. Before this PR the Repository drew one card per batch above the table, a line per file
with the six steps, a start message, a 7-year warning, the failed-files summary on the card with
Retry, Retry all and Skip, and a message after a retry (RepositoryUploads.tsx on main).

## 1. The ask
> 4. Corner card: bottom-right, on the list only. Title "Uploading N files", or "Importing N files from SharePoint" (or Google Drive). Cancel calls cancel and shows its message. The bar is progress, the step line "stepLabel · Step stepNo of 6". When done, show title and result, a tick when everything was added (otherwise a warning mark), View details only when something failed, and Close. Keep polling while retrying > 0.
> 5. Upload details: a centred dialog that closes only through Close or Retry all. It shows detailsSubtitle, then one folded section per summary entry under its heading. A row's retry icon shows when retryable and sends that File again; the row then shows a spinner, then a tick or a cross from result. A section's Retry stays on while left > 0. Retry all stays on while retryAll is true; it sends mode: "all" and moves the card to the returned new batch.
> 6. Upload off while a batch is processing (!done). Drop the start toast, the per-file card lines, the 7-year warning and the message after a retry.

(Atlas LB-864, UI asks 4 to 6, filed by Pranshu Lakhotia, the backend developer, under LB-843
Repository QA. Asks 1 to 3 are another slice and PR.)

| gap id | kind | book id | code does |
|---|---|---|---|

Seeds given to find_touched.py: the 15 rule ids of chg.2026-11-15.repository-upload-corner the UI builds (section 2, role changes).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| dec.2026-11-15.upload-in-the-corner-with-upload-details | decisions/dec.2026-11-15.upload-in-the-corner-with-upload-details.md | reads | the PM decision every seed rule cites | n/a: read, not changed |
| legal-repository-import | part-6-vault/legal-repository-import/00-about.md | reads | the thing of the seed rules; nothing stored on it changes shape | n/a: read, not changed |
| legal-repository-import.add-from-connection.k.input-while-busy | part-6-vault/legal-repository-import/add-from-connection.md | reads | a case a seed rule names; answered by the rule | n/a: read, not changed |
| legal-repository-import.add-from-device | part-6-vault/legal-repository-import/add-from-device.md | reads | the action of seed rules; its other rows are read, not changed | n/a: read, not changed |
| legal-repository-import.add-from-device.k.input-while-busy | part-6-vault/legal-repository-import/add-from-device.md | reads | a case a seed rule names; answered by the rule | n/a: read, not changed |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | part-6-vault/legal-repository-import/add-from-device.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.10 |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | part-6-vault/legal-repository-import/add-from-device.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.02 |
| legal-repository-import.add-from-device.t.started-one | part-6-vault/legal-repository-import/add-from-device.md | reads | words a seed rule names; drawn as written | n/a: read, not changed |
| legal-repository-import.add-from-device.x.a-second-batch | part-6-vault/legal-repository-import/add-from-device.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.add-from-device.x.one-file-only | part-6-vault/legal-repository-import/add-from-device.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.check | part-6-vault/legal-repository-import/check.md | reads | the action of seed rules; its other rows are read, not changed | n/a: read, not changed |
| legal-repository-import.check.k.time | part-6-vault/legal-repository-import/check.md | reads | a case a seed rule names; answered by the rule | n/a: read, not changed |
| legal-repository-import.check.r.the-six-steps-in-order | part-6-vault/legal-repository-import/check.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.02 |
| legal-repository-import.check.t.step-names | part-6-vault/legal-repository-import/check.md | reads | words a seed rule names; drawn as written | n/a: read, not changed |
| legal-repository-import.check.x.alpen-msa-passes | part-6-vault/legal-repository-import/check.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.f.batch | part-6-vault/legal-repository-import/00-about.md | reads | a field the seed rules name; the UI reads it from status, never writes it | n/a: read, not changed |
| legal-repository-import.f.state | part-6-vault/legal-repository-import/00-about.md | reads | a field the seed rules name; the UI reads it from status, never writes it | n/a: read, not changed |
| legal-repository-import.f.step | part-6-vault/legal-repository-import/00-about.md | reads | a field the seed rules name; the UI reads it from status, never writes it | n/a: read, not changed |
| legal-repository-import.r.a-retried-file-shows-in-process-in-the-list | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.07 |
| legal-repository-import.r.cancel-adds-nothing | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.04 |
| legal-repository-import.r.choosing-files-shows-the-card-at-once | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.01 |
| legal-repository-import.r.progress-is-one-card-per-batch | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.02 |
| legal-repository-import.r.the-card-shows-on-the-list-only | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.03 |
| legal-repository-import.r.the-failed-files-summary-words | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.06 |
| legal-repository-import.r.the-finished-card | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.05 |
| legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all | part-6-vault/legal-repository-import/00-about.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.06 |
| legal-repository-import.retry | part-6-vault/legal-repository-import/retry.md | reads | the action of seed rules; its other rows are read, not changed | n/a: read, not changed |
| legal-repository-import.retry.k.empty-input | part-6-vault/legal-repository-import/retry.md | reads | a case a seed rule names; answered by the rule | n/a: read, not changed |
| legal-repository-import.retry.k.part-done | part-6-vault/legal-repository-import/retry.md | reads | a case a seed rule names; answered by the rule | n/a: read, not changed |
| legal-repository-import.retry.r.a-reason-retry | part-6-vault/legal-repository-import/retry.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.07 |
| legal-repository-import.retry.r.one-file-in-the-window | part-6-vault/legal-repository-import/retry.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.07 |
| legal-repository-import.retry.r.retry-all | part-6-vault/legal-repository-import/retry.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.09 |
| legal-repository-import.retry.r.the-summary-follows-the-retries | part-6-vault/legal-repository-import/retry.md | changes | seed: a rule of chg.2026-11-15.repository-upload-corner the UI builds | t.08 |
| legal-repository-import.retry.t.added | part-6-vault/legal-repository-import/retry.md | reads | words a seed rule names; drawn as written | n/a: read, not changed |
| legal-repository-import.retry.t.retry | part-6-vault/legal-repository-import/retry.md | reads | words a seed rule names; drawn as written | n/a: read, not changed |
| legal-repository-import.retry.t.retry-all | part-6-vault/legal-repository-import/retry.md | reads | words a seed rule names; drawn as written | n/a: read, not changed |
| legal-repository-import.retry.x.a-scan-read-on-the-second-try | part-6-vault/legal-repository-import/retry.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.retry.x.two-scans-retried-together | part-6-vault/legal-repository-import/retry.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.retry.x.unreadable-twice | part-6-vault/legal-repository-import/retry.md | reads | an example of a seed rule; the unit tests follow it | n/a: read, not changed |
| legal-repository-import.s.in-process | part-6-vault/legal-repository-import/00-about.md | reads | a state the seed rules name; read from status | n/a: read, not changed |
| legal-repository-import.s.mid-check | part-6-vault/legal-repository-import/00-about.md | reads | a state the seed rules name; read from status | n/a: read, not changed |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/repositoryImport.ts | n/a | n/a | yes | added by reader: the Import calls and the card's pure rules |
| fe:clavia/repository/RepositoryUploads.tsx | n/a | n/a | yes | added by reader: the uploader, the batch, its polling, Cancel and the retries |
| fe:clavia/repository/uploadsContext.ts | n/a | n/a | yes | added by reader: what the list screen reads of the upload |
| fe:clavia/repository/UploadCornerCard.tsx | n/a | n/a | yes | added by reader: the corner card, new in this PR |
| fe:clavia/repository/UploadDetailsDialog.tsx | n/a | n/a | yes | added by reader: Upload details, new in this PR |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: Upload's button and where the card is drawn |
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_10.json | 10 | 10 | yes | added by reader: the Import export in the repo, older than QA's (no cancel, no stepNo); the contract was read from uacode PR #61393 scripts/legal-intake/legal_repository.py |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Choosing files showed a start message; now no message shows and the list goes back to its default order. | legal-repository-import.r.choosing-files-shows-the-card-at-once | fe:clavia/repository/RepositoryListScreen.tsx "onChosen={() => setList({ sort: DEFAULT_SORT })}" | no |
| t.02 | The card listed the six steps and a line per file; now it shows the title for N and the source, the bar from status `progress`, and only the current step with "Step n of 6". | legal-repository-import.r.progress-is-one-card-per-batch | fe:clavia/repository/UploadCornerCard.tsx "const title = cardTitle(b.n, b.source)" | no |
| t.03 | The card is drawn by the list screen only, so it shows on the list only and comes back as it stands. | legal-repository-import.r.the-card-shows-on-the-list-only | fe:clavia/repository/RepositoryListScreen.tsx "{uploads && <UploadCornerCard api={uploads}" | yes |
| t.04 | The card had Close, which hid it while files were checked; now Cancel calls the cancel op and shows its message. | legal-repository-import.r.cancel-adds-nothing | fe:data/repositoryImport.ts "cancel: (batch) => landed(() => send({ op: 'cancel', batch })" | no |
| t.05 | The finished card showed "N added · M not added" and the groups on the card; now it shows the server's title and result, a tick or a warning mark, View details and Close. | legal-repository-import.r.the-finished-card | fe:clavia/repository/UploadCornerCard.tsx "const fin = finishedOf(b.status, b.local, b.n)" | no |
| t.06 | There was no Upload details window; now a centred dialog lists the failed files by reason, folded, and Escape and a click outside do nothing. | legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all | fe:clavia/repository/UploadDetailsDialog.tsx "onEscape={() => {}} backdrop={false}" | no |
| t.07 | A retry closed the card for good; now a file's retry icon and a reason's Retry run in the window, a spinner then the server's tick or cross on the row. | legal-repository-import.retry.r.one-file-in-the-window | fe:data/repositoryImport.ts "export function fileView(f: DetailsFile, pending: ReadonlySet<string>): FileView {" | no |
| t.08 | A retry ended with a message; now no message shows and the card keeps reading status while `retrying` is above 0 or a press is unanswered. | legal-repository-import.retry.r.the-summary-follows-the-retries | fe:clavia/repository/RepositoryUploads.tsx "b.phase === 'done' && ((b.status?.retrying ?? 0) > 0" | no |
| t.09 | Retry all sent the files in the same batch; now it sends mode "all" and the card moves to the new batch it answers. | legal-repository-import.retry.r.retry-all | fe:data/repositoryImport.ts "{ op: 'retry', batch, files, mode: 'all' }" | no |
| t.10 | A second upload while one ran made a second card; now Upload is off while a batch is processing. | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | fe:clavia/repository/RepositoryListScreen.tsx "const ready = !!uploads?.ready && !busy" | no |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the UI stores nothing; Import's lines are the backend's (legal_repository_import) | 0 |
| used-by | grep for repositoryImport, uploadsContext and RepositoryUploads in app/src: the list screen, the Shell's provider and the tests only | 0 |
| history | an upload writes no history row the UI shows | 0 |
| timer | the 3 s status poll only (STATUS_POLL_MS), kept | 0 |
| shared-code | ClaviaDialog (shared) is used as is, with onEscape and backdrop off; WorkingCard's MARK icons are read only | 0 |
| copy | the prototype's rpUpPaint and rpUpDetails (prototype/src/repository.js) are the screens source; where they close on Escape or show a message after a retry, the book decides | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 | legal-repository-import.r.choosing-files-shows-the-card-at-once | no message, the list back in its default order | before this PR, a start message and the sort kept | wrong-fact |
| d.02 | t.02 | legal-repository-import.r.progress-is-one-card-per-batch | one card in the corner, the current step only | before this PR, a card above the table with six steps and a line per file | wrong-fact |
| d.03 | t.04 | legal-repository-import.r.cancel-adds-nothing | Cancel stops the batch and adds nothing | before this PR, no Cancel | wrong-fact |
| d.04 | t.05 | legal-repository-import.r.the-finished-card | Processing completed, the summary, View details and Close | before this PR, the result and the groups on the card, Skip | wrong-fact |
| d.05 | t.06 | legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all | a window that closes only by Close or Retry all | before this PR, no window | wrong-fact |
| d.06 | t.07 | legal-repository-import.retry.r.one-file-in-the-window | retry a file or a reason in the window, its result on its row | before this PR, a group's Retry closed the card | wrong-fact |
| d.07 | t.08 | legal-repository-import.retry.r.the-summary-follows-the-retries | the card and the subtitle follow each retry, no message | before this PR, a message after a retry | wrong-fact |
| d.08 | t.09 | legal-repository-import.retry.r.retry-all | Retry all runs again in the corner as a new batch | before this PR, the same batch, the card closed | wrong-fact |
| d.09 | t.10 | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | Upload off while a batch processes | before this PR, a second card | wrong-fact |

## 7. Already true?
Answer: part
- t.03 held before this PR; t.01, t.02 and t.04 to t.10 are built here.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | UAT, which the local app calls, still runs the earlier Import (no stepNo, canCancel, cancel or mode "all"); the UI was proven by unit tests and a browser render with a stand-in status, and needs a check on QA | no | t.04, t.09 |
| o.02 | After a reload while a batch runs, the card does not come back: status with no batch answers no lines, so the page cannot find the running batch (r.the-card-shows-on-the-list-only, ours: yes) | no | t.03 |
