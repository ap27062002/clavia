---
id: chg.2026-11-15.repository-upload-corner
kind: change
title: An upload runs in a corner card, adds nothing until it ends, and failed files are retried in Upload details
status: draft
---

# An upload runs in a corner card, adds nothing until it ends, and failed files are retried in Upload details

## 1. Why
Hitansh Chandra wrote out the upload flow in chat on 2026-11-15, after updating the prototype to
match (prd-work/pm/request-2026-11-15-repository-upload-corner.md), and answered three cards: no
7-year warning after an upload, no message after a retry, and Upload off while one runs.
dec.2026-11-15.upload-in-the-corner-with-upload-details holds it and replaces
dec.2026-11-13.failed-files-summary-and-retry.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.choosing-files-shows-the-card-at-once | added | part-6-vault/legal-repository-import/00-about.md | the card at once, the list back in its default order, no message |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | the corner card: title, Cancel, bar, current step |
| legal-repository-import.r.the-card-shows-on-the-list-only | added | part-6-vault/legal-repository-import/00-about.md | on the list only; processing carries on elsewhere |
| legal-repository-import.r.cancel-adds-nothing | added | part-6-vault/legal-repository-import/00-about.md | Cancel stops the batch and adds nothing |
| legal-repository-import.r.files-are-added-when-the-batch-ends | added | part-6-vault/legal-repository-import/00-about.md | files are added together when the batch ends |
| legal-repository-import.r.the-finished-card | added | part-6-vault/legal-repository-import/00-about.md | Processing completed, the summary, View details, Close |
| legal-repository-import.r.the-failed-files-summary-words | changed | part-6-vault/legal-repository-import/00-about.md | Upload details, by reason, folded |
| legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all | added | part-6-vault/legal-repository-import/00-about.md | Escape and a click outside do nothing |
| legal-repository-import.r.a-retried-file-shows-in-process-in-the-list | changed | part-6-vault/legal-repository-import/00-about.md | decided: a spinner on the row, or In process rows for Retry all |
| legal-repository-import.add-from-device.r.the-start-message | removed | part-6-vault/legal-repository-import/add-from-device.md | no separate message |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | changed | part-6-vault/legal-repository-import/add-from-device.md | the card's title only |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | changed | part-6-vault/legal-repository-import/add-from-device.md | Upload is off while a batch processes |
| legal-repository-import.check.r.the-six-steps-in-order | changed | part-6-vault/legal-repository-import/check.md | the card shows the batch's one current step |
| legal-repository-import.check.r.a-pass-starts-the-add | changed | part-6-vault/legal-repository-import/check.md | the add waits for the batch to end |
| legal-repository-import.check.r.a-file-already-past-retention-is-added-with-a-warning | removed | part-6-vault/legal-repository-import/check.md | no 7-year warning after an upload |
| legal-repository-import.retry.r.one-file-in-the-window | added | part-6-vault/legal-repository-import/retry.md | a file's retry icon |
| legal-repository-import.retry.r.a-reason-retry | added | part-6-vault/legal-repository-import/retry.md | a reason's Retry |
| legal-repository-import.retry.r.the-summary-follows-the-retries | added | part-6-vault/legal-repository-import/retry.md | the card and subtitle follow each retry; no message |
| legal-repository-import.retry.r.retry-all | changed | part-6-vault/legal-repository-import/retry.md | runs again in the corner from step 1 |
| legal-repository-import.retry.r.passed-files-do-not-wait | removed | part-6-vault/legal-repository-import/retry.md | files are added when the batch ends |
| legal-repository-import.retry.r.the-message-after-a-retry | removed | part-6-vault/legal-repository-import/retry.md | no message after a retry |
| screen.repository-upload-details | added | screens/part-6-vault.md | the window and its 5 controls |
| screen.repository-upload-progress.cancel | added | screens/part-6-vault.md | Cancel on the card |
| screen.repository-upload-progress.view-details | added | screens/part-6-vault.md | View details on the card |
| screen.repository-upload-progress.reason-group | changed | screens/part-6-vault.md | gone: moved to Upload details |
| screen.repository-upload-progress.skip | changed | screens/part-6-vault.md | gone |
| screen.repository-list.row-more | changed | screens/part-6-vault.md | the row menu reads View details, Share, Download, Delete, as the prototype orders it |

The other retry rules keep their ids with new words; they are on the retry page. Thirteen proof
rows that checked the old card are dropped; write-proofs writes new ones.

## 3. New and changed rows in full

```change
id: chg.2026-11-15.repository-upload-corner
why: Hitansh Chandra wrote out the corner card, Cancel and Upload details flow
decisions: [dec.2026-11-15.upload-in-the-corner-with-upload-details]
added: [legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.files-are-added-when-the-batch-ends, legal-repository-import.r.the-finished-card, legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all, legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.a-reason-retry, legal-repository-import.retry.r.the-summary-follows-the-retries, screen.repository-upload-details, screen.repository-upload-progress.cancel, screen.repository-upload-progress.view-details]
changed: [legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.check.r.a-pass-starts-the-add, legal-repository-import.retry.r.retry-all, screen.repository-upload-progress.reason-group, screen.repository-upload-progress.skip, screen.repository-list.row-more]
removed: []
```

The removed rules keep their blocks with `status: removed`, as history.
