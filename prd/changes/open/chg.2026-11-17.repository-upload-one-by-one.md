---
id: chg.2026-11-17.repository-upload-one-by-one
kind: change
title: An upload adds each file as it passes, shows no In process rows, and retries from the file or the footer's Retry
status: draft
---

# An upload adds each file as it passes, shows no In process rows, and retries from the file or the footer's Retry

## 1. Why
Hitansh Chandra asked for the 16 Nov version of the PM's Repository board to go into the prototype
(branch `prototype-repository-v3`) and into the book. He approved the brief written from it on
2026-11-17, "let it be 1 by 1 and write to PRD"
(prd-work/pm/request-2026-11-17-repository-upload-one-by-one.md).
dec.2026-11-17.upload-adds-files-one-by-one holds it. It does not replace
dec.2026-11-15.upload-in-the-corner-with-upload-details, whose card, summary and reasons stand.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.a-file-in-process-shows-in-no-row | added | part-6-vault/legal-repository-import/00-about.md | a file being checked has no row in the list, for anyone |
| legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top | removed | part-6-vault/legal-repository-import/00-about.md | no In process rows at the top of the uploader's list |
| legal-repository-import.r.an-added-row-follows-the-filter-at-once | removed | part-6-vault/legal-repository-import/00-about.md | nothing turns Added in place under a filter |
| legal-repository-import.r.passed-files-are-added-together-at-the-end | changed | part-6-vault/legal-repository-import/00-about.md | was files-are-added-when-the-batch-ends: each file is added as it passes |
| legal-repository-import.r.a-retried-file-shows-no-in-process-row | changed | part-6-vault/legal-repository-import/00-about.md | was a-retried-file-shows-in-process-in-the-list: a row's spinner or the card, no list row |
| legal-repository-import.r.upload-details-closes-only-by-close-or-retry | changed | part-6-vault/legal-repository-import/00-about.md | was upload-details-closes-only-by-close-or-retry-all: the button is now Retry |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | the time left and Show progress, in place of Step n of 6 |
| legal-repository-import.r.cancel-adds-nothing | changed | part-6-vault/legal-repository-import/00-about.md | Cancel takes back what the batch already added |
| legal-repository-import.r.the-failed-files-summary-words | changed | part-6-vault/legal-repository-import/00-about.md | opens while running from Show progress, with Files in process; footer Retry |
| legal-repository-import.r.choosing-files-shows-the-card-at-once | changed | part-6-vault/legal-repository-import/00-about.md | its note: no In process rows |
| legal-repository-import.x.nothing-in-the-list-until-added | added | part-6-vault/legal-repository-import/00-about.md | example |
| legal-repository-import.x.details-while-it-runs | added | part-6-vault/legal-repository-import/00-about.md | example |
| legal-repository-import.retry.r.a-reason-retry | removed | part-6-vault/legal-repository-import/retry.md | a reason's heading has no Retry |
| legal-repository-import.retry.r.a-second-press-starts-nothing | changed | part-6-vault/legal-repository-import/retry.md | a file is retried once; no reason Retry to turn off |
| legal-repository-import.retry.r.retry-all | changed | part-6-vault/legal-repository-import/retry.md | named Retry, off while the batch runs, says why signing errors are not retried |
| legal-repository-import.retry.r.no-retry-for-a-file-not-signed | changed | part-6-vault/legal-repository-import/retry.md | no reason Retry; the footer's Retry says why |
| legal-repository-import.retry.r.focus-after-a-retry | changed | part-6-vault/legal-repository-import/retry.md | Tab order without a reason Retry |
| legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start | changed | part-6-vault/legal-repository-import/retry.md | two ways to retry, not three |
| legal-repository-import.retry.t.retry | changed | part-6-vault/legal-repository-import/retry.md | screen text of the reason Retry: gone |
| legal-repository-import.retry.t.retry-all | changed | part-6-vault/legal-repository-import/retry.md | Retry, with the signing-errors words |
| legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted | removed | part-6-vault/legal-repository-document/delete.md | there is no In process row to delete |
| legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered | changed | part-6-vault/legal-repository-document/download-group.md | no In process rows to leave out |
| legal-repository-document.r.a-chip-offers-only-values-in-use | changed | part-6-vault/legal-repository-document/00-about.md | wording: a file being checked is in no count |
| feat.repository-list.scope.in-process-rows | changed | part-6-vault/feature-repository-list.md | a file being checked has no row; it joins the list once added |
| feat.repository-download-and-delete.scope.download-zip | changed | part-6-vault/feature-repository-download-and-delete.md | no In process rows to leave out |
| screen.repository-upload-progress.show-progress | added | screens/part-6-vault.md | Show progress on the running card |
| screen.repository-upload-details | changed | screens/part-6-vault.md | also opened from Show progress |
| screen.repository-upload-details.retry-reason | changed | screens/part-6-vault.md | gone: no reason Retry |
| screen.repository-upload-details.retry-all | changed | screens/part-6-vault.md | words: Retry |
| screen.repository-list.row-open | changed | screens/part-6-vault.md | no In process row to open |
| word.in-process | changed | part-0-front/glossary.md | no row in the list |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.repository-upload-one-by-one
why: Hitansh Chandra approved the 16 Nov board's upload, files added one by one
decisions: [dec.2026-11-17.upload-adds-files-one-by-one]
added: [legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.x.nothing-in-the-list-until-added, legal-repository-import.x.details-while-it-runs, screen.repository-upload-progress.show-progress, screen.repository-upload-details.k.direct-link, screen.repository-upload-details.k.filter-cleared, screen.repository-upload-details.k.partly-loaded, screen.repository-upload-details.k.piece-fails]
changed: [legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top, legal-repository-import.r.an-added-row-follows-the-filter-at-once, legal-repository-import.retry.r.a-reason-retry, legal-repository-document.delete.r.an-in-process-row-cannot-be-deleted, legal-repository-import.r.passed-files-are-added-together-at-the-end, legal-repository-import.r.a-retried-file-shows-no-in-process-row, legal-repository-import.r.upload-details-closes-only-by-close-or-retry, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.x.added-under-an-expired-filter-leaves, legal-repository-import.retry.r.a-second-press-starts-nothing, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.r.no-retry-for-a-file-not-signed, legal-repository-import.retry.r.focus-after-a-retry, legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, legal-repository-import.retry.t.retry, legal-repository-import.retry.t.retry-all, legal-repository-document.download-group.r.the-zip-holds-the-group-as-filtered, legal-repository-document.r.a-chip-offers-only-values-in-use, feat.repository-list.scope.in-process-rows, feat.repository-download-and-delete.scope.download-zip, screen.repository-upload-details, screen.repository-upload-details.retry-reason, screen.repository-upload-details.retry-all, screen.repository-list.row-open, word.in-process]
removed: []
```

The removed rules keep their blocks with `status: removed`, as history. proofs.md is write-proofs'
own: the rows that prove a removed or renamed rule wait for its next run.
