---
id: chg.2026-11-17.legal-repository-import-upload-progress
kind: change
title: Build the 16 Nov upload board: no In process rows, the time-left card, Upload details while it runs, one Retry, files added one by one
slice: slice.legal-repository-import-upload-progress
status: open
skill_version: git:746d10f0 files:882d9a07
---

# Build the 16 Nov upload board

## 1. Why
LB-906 (Hitansh Chandra). The rows are in the book through chg.2026-11-17.repository-upload-one-by-one
(#754, dec.2026-11-17.upload-adds-files-one-by-one, decided by Hitansh Chandra). This slice builds them.
PR #749 builds the screen parts (t.01 to t.12). Cancel already works on the server (t.14).
Adding each file as it passes is not built (t.13, d.01): Check v14 holds a passed file's document,
waiting, until its batch ends. It is a backend task.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.a-file-in-process-shows-in-no-row | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.01, t.02 |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.03, t.04, t.05 |
| legal-repository-import.r.the-failed-files-summary-words | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.06, t.07, t.08, t.09, t.10 |
| legal-repository-import.r.each-file-is-added-as-it-passes | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.13, d.01 |
| legal-repository-import.r.cancel-adds-nothing | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: t.14 |
| legal-repository-import.retry.t.retry-all | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: t.11, t.12 |
| legal-repository-import.retry.r.retry-all | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: t.11, t.12 |

## 3. New and changed rows in full

```change
id: chg.2026-11-17.legal-repository-import-upload-progress
why: build the rows chg.2026-11-17.repository-upload-one-by-one put in the book; t.13: adding each file as it passes is not built yet
decisions: [dec.2026-11-17.a-deleted-batch-file-is-reachable-today, dec.2026-11-17.the-upload-card-counts-from-its-latest-read]
added: []
changed: [legal-repository-import.r.a-file-in-process-shows-in-no-row, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.each-file-is-added-as-it-passes, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.retry.r.retry-all, legal-repository-import.retry.t.retry-all]
removed: []
```

#### legal-repository-import.r.a-file-in-process-shows-in-no-row · A file still being checked shows in no row of the list
**While** a file is In process, **the system shall** show no row for it in the Repository list, to its uploader or anyone else, and leave it out of every count, search and group; it shows only on its uploader's corner card and in Upload details' "Files in process" (legal-repository-import.r.the-failed-files-summary-words), and in the list once it is added (legal-repository-import.r.each-file-is-added-as-it-passes).

#### legal-repository-import.r.progress-is-one-card-per-batch · While an upload runs, one card in the list's bottom-right corner shows the time left and its current step
**While** a batch is processing, **the system shall** show one card floating in the bottom-right corner of the Repository list, moving nothing on the list, with the Clavia icon, the title "Uploading N files", or "Importing N files from <source>" for SharePoint or Google Drive, a Cancel button on the title line, under it the time left, "Less than a minute left · We'll notify you when it's done" or "About N min left · We'll notify you when it's done", a bar for the share of files checked, and only the current step's name, with a spinning mark and a Show progress link beside it that opens Upload details (legal-repository-import.r.the-failed-files-summary-words).

#### legal-repository-import.r.the-failed-files-summary-words · Upload details lists the failed files by reason, each reason folded until opened
**When** the uploader presses View details on the finished card, or Show progress while the batch runs, **the system shall** open a centred dialog over a dimmed page titled "Upload details"; while the batch runs, its subtitle reads "N files upload in process" and a list "Files in process" shows each file still being checked, with a spinner, and each file that fails moves under its reason as it fails; once the batch has ended, the subtitle reads "Y of N files could not be added." (or "Every file that failed has now been added." once none is left); there is one section per failure reason as a plain list with no cards and no dividers, each headed "<Reason> · n document(s) failed" with a chevron, folded until its heading is clicked and folded again on a second click, the chevron down when folded and up when open, and each failed file's name greyed out; the reasons are Not signed by all parties and Could not be read, and its footer holds Close and Retry.

#### legal-repository-import.r.each-file-is-added-as-it-passes · Each file is added as soon as it passes
**When** a file of a batch passes every check, **the system shall** add it as a document at once, showing as a normal row in the Repository list, while the rest of the batch is still being checked; files finish a few at a time, and the files added on retry are added the same way.

#### legal-repository-import.r.cancel-adds-nothing · Cancel stops the upload and adds nothing from it
**When** the uploader presses Cancel on the card while the batch is processing, **the system shall** stop it, close the card and Upload details if open, take back every document the batch had already added (each file is added as it passes, legal-repository-import.r.each-file-is-added-as-it-passes), check no more of its files, keep nothing of them, and show "Upload cancelled. Nothing was added."

#### legal-repository-import.retry.r.retry-all · The footer's Retry retries every retryable file left, in the corner card, from step 1
**When** the uploader presses Retry in Upload details' footer (named Retry all until 2026-11-17), **the system shall** close the window and run every file that could not be read and was not yet retried through the corner card again, from step 1, as one new upload, and when that run ends show a new summary that counts only those files; files not signed by all parties are never retried and not carried into the new summary. Retry is off while the batch is still processing, and when nothing is left to retry, as when every failure is a signature failure; while any file failed as not signed by all parties, pointing at Retry shows "Documents with signing errors cannot be retried. Re-upload with all signs."

### part-6-vault/legal-repository-import/retry.md, 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-repository-import.retry.t.retry-all | screen.repository-upload-details.retry-all | Retry; pointing at it while a file failed as not signed by all parties: Documents with signing errors cannot be retried. Re-upload with all signs. | the window closes and the files left to retry run through the corner card from step 1 | legal-repository-import.retry.r.retry-all | n/a: no code yet |

The rows are written in full on their pages.
