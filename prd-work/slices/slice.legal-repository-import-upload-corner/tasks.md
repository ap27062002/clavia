---
id: tasks.legal-repository-import-upload-corner
kind: tasks
slice: slice.legal-repository-import-upload-corner
change: chg.2026-11-15.legal-repository-import-upload-corner-ui
planned_by: lb-864-upload-ui
status: draft
---

# Tasks: slice.legal-repository-import-upload-corner

`start.py` wrote nothing: the slice's rules have no agreed proof row yet (PR #663 dropped 13 rows
that checked the old card, and write-proofs has not run for feat.repository-add since). The proofs
step is owed by an agent that does not build; until it runs, the unit tests below are this
slice's evidence. The tasks were planned by hand, UI only: no backend entity changes (LB-864 says
the backend is done and live on QA).

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.repository-add | legal-repository-import.retry `feature:` (scope failed-files-summary) |
| rows to cover | 15 | chg.md |
| rows to build | 14 | chg.md less t.03, already true |
| proofs | 0 agreed | prd/proofs.md (write-proofs owed) |
| build items | 4 | section 2 |
| layers | 1 | UI |
| data moves | 0 | none |

## 2. Tasks
| id | task | side | rows | evidence | order |
|---|---|---|---|---|---|
| task.1 | Import calls: read status's step, progress, title, result, canCancel, summary by reason with each file's result, detailsSubtitle, retryAll and retrying; add cancel; retry with mode "all" answering a new batch; drop the start message, the retry message and the 7-year warning (app/src/data/repositoryImport.ts) | UI | legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.the-summary-follows-the-retries | src/data/repositoryImport.test.ts | 1 |
| task.2 | The upload engine: one card, Upload off while a batch processes, Cancel that waits for an add-files on its way, a file's or a reason's retry in the same batch with a spinner until the server's result, Retry all moving the card to the new batch, polling while retrying (RepositoryUploads.tsx, uploadsContext.ts) | UI | legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.a-reason-retry, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list | src/clavia/repository/UploadCornerCard.test.ts (polling, Upload off) | 2 |
| task.3 | The corner card (UploadCornerCard.tsx): title for N and source, Cancel, bar, current step and "Step n of 6"; when done, the title, result, tick or warning mark, View details only when a file failed, and Close | UI | legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.r.the-finished-card, legal-repository-import.r.the-card-shows-on-the-list-only | src/clavia/repository/UploadCornerCard.test.ts | 3 |
| task.4 | Upload details (UploadDetailsDialog.tsx): centred, closes only by Close or Retry all, subtitle, folded sections, row retry icon, reason Retry, Retry all; the list screen draws the card, turns Upload off and puts the list back in its default order | UI | legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all, legal-repository-import.r.choosing-files-shows-the-card-at-once | src/clavia/repository/UploadCornerCard.test.ts; browser render on localhost:5234 | 4 |
