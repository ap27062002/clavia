---
id: chg.2026-11-15.legal-repository-import-upload-corner-ui
kind: change
slice: slice.legal-repository-import-upload-corner
status: open
title: "LB-864 asks 4 to 6: the upload corner card, Upload details and Upload off while one runs; the code follows the book"
---

# The upload corner card, Upload details and Upload off while one runs: the code follows the book

## 1. Why
Atlas LB-864 (UI asks 4, 5 and 6) builds the UI half of chg.2026-11-15.repository-upload-corner,
written by Hitansh Chandra (PM) in PR #663 and decided in
dec.2026-11-15.upload-in-the-corner-with-upload-details. The backend half (Legal Repository |
Import's status fields, the cancel op, retry mode "all", add-files refused while another upload
runs) is Pranshu Lakhotia's, live on QA. This slice adds no book row (F2): every row below is
`changed`, its text kept; the code must follow it (t.01 to t.10).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-import.r.choosing-files-shows-the-card-at-once | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.01, t.01 |
| legal-repository-import.r.progress-is-one-card-per-batch | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.02, t.02 |
| legal-repository-import.r.the-card-shows-on-the-list-only | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code already follows it; why: t.03 |
| legal-repository-import.r.cancel-adds-nothing | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.03, t.04 |
| legal-repository-import.r.the-finished-card | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.04, t.05 |
| legal-repository-import.r.the-failed-files-summary-words | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.05, t.06 |
| legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.05, t.06 |
| legal-repository-import.r.a-retried-file-shows-in-process-in-the-list | changed | part-6-vault/legal-repository-import/00-about.md | target text kept; the code must follow it; why: d.06, t.07 |
| legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: d.02, t.02 |
| legal-repository-import.add-from-device.r.a-second-upload-while-one-runs | changed | part-6-vault/legal-repository-import/add-from-device.md | target text kept; the code must follow it; why: d.09, t.10 |
| legal-repository-import.check.r.the-six-steps-in-order | changed | part-6-vault/legal-repository-import/check.md | target text kept; the code must follow it; why: d.02, t.02 |
| legal-repository-import.retry.r.one-file-in-the-window | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: d.06, t.07 |
| legal-repository-import.retry.r.a-reason-retry | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: d.06, t.07 |
| legal-repository-import.retry.r.the-summary-follows-the-retries | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: d.07, t.08 |
| legal-repository-import.retry.r.retry-all | changed | part-6-vault/legal-repository-import/retry.md | target text kept; the code must follow it; why: d.08, t.09 |

The rows of chg.2026-11-15.repository-upload-corner this slice does not build: the screen rows
(screen.repository-upload-details, screen.repository-upload-progress.cancel and .view-details)
are drawn by the rules above; screen.repository-list.row-more is built by LB-864 asks 1 to 3
(another slice, another PR); the removed rules (the start message, the 7-year warning, passed
files not waiting, the message after a retry) are taken out of the code here, as t.02, t.05 and
t.08 say.

## 3. New and changed rows in full
The book text is kept as it is in prd/ (PR #663), copied here unchanged.

### part-6-vault/legal-repository-import/00-about.md, 9. Always-true rules

#### legal-repository-import.r.choosing-files-shows-the-card-at-once · Choosing files shows the card at once and puts the list back in its default order
**When** a Legal user chooses files in the file chooser, or confirms files in the SharePoint or Google Drive picker, **the system shall** show the corner card at once and put the list back in its default order, newest first by Created on (legal-repository-document.r.every-heading-sorts-and-blanks-go-last), with no separate message.

#### legal-repository-import.r.progress-is-one-card-per-batch · While an upload runs, one card in the list's bottom-right corner shows its current step
**While** a batch is processing, **the system shall** show one card floating in the bottom-right corner of the Repository list, moving nothing on the list, with the Clavia icon, the title "Uploading N files", or "Importing N files from <source>" for SharePoint or Google Drive, a Cancel button on the title line, a bar for the batch's overall progress, and only the current step, with a spinning mark and "Step <n> of 6" beside it, n being the step's place in order.

#### legal-repository-import.r.the-card-shows-on-the-list-only · The card shows on the Repository list only, and processing carries on elsewhere
**While** a batch is processing or its card is open, **the system shall** show the card only on the Repository list; if the uploader leaves the Repository, processing carries on, and the card shows again, as it now stands, when they come back to the list.

#### legal-repository-import.r.cancel-adds-nothing · Cancel stops the upload and adds nothing from it
**When** the uploader presses Cancel on the card while the batch is processing, **the system shall** stop it, close the card, take its In process rows away, add no file of the batch, keep nothing of its files, and show "Upload cancelled. Nothing was added."

#### legal-repository-import.r.the-finished-card · When the batch ends, the card says what was added and what failed
**When** a batch has ended, **the system shall** show on the card the title "Processing completed", the summary "All N files added" with a tick when every file was added, or "X of N files added · Y failed" with a warning mark when any failed, View details only when at least one file failed, and Close, which dismisses the card; the card stays until the uploader closes it.

#### legal-repository-import.r.the-failed-files-summary-words · Upload details lists the failed files by reason, each reason folded until opened
**When** the uploader presses View details, **the system shall** open a centred dialog over a dimmed page titled "Upload details", with the subtitle "Y of N files could not be added." (or "Every file that failed has now been added." once none is left), one section per failure reason as a plain list with no cards and no dividers, each headed "<Reason> · n document(s) failed" with a chevron, folded until its heading is clicked and folded again on a second click, the chevron down when folded and up when open, and each failed file's name greyed out; the reasons are Not signed by all parties and Could not be read, and its footer holds Close and Retry all.

#### legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all · Upload details closes only by Close or Retry all
**While** Upload details is open, **the system shall** close it only by Close or Retry all, doing nothing on Escape or a click outside it; after Close the card stays in the corner with its updated summary until the uploader closes it.

#### legal-repository-import.r.a-retried-file-shows-in-process-in-the-list · A file retried in Upload details shows on its row; one sent by Retry all shows In process in the list
**While** a file retried from its row or its reason is checked again, **the system shall** show its spinner on its row in Upload details and no In process row in the list; **while** the files Retry all sends are checked, it shall show them to their uploader as In process rows at the top of the list, as any upload does (legal-repository-import.r.in-process-rows-are-the-uploaders-at-the-top), and to no one else.


### part-6-vault/legal-repository-import/add-from-device.md, 2. Rules

#### legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file · One file reads "Uploading 1 file"
**When** only one file is chosen or picked, **the system shall** title the corner card "Uploading 1 file", or "Importing 1 file from <source>", in the singular, and use the plural for any other number.

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · Upload is off while a batch is processing
**While** a batch is processing, **the system shall** turn Upload off for its uploader, for Upload Files, SharePoint and Google Drive alike, until the batch ends, so a second upload cannot start; Upload turns on again when the card reads "Processing completed" or Cancel stops the batch.


### part-6-vault/legal-repository-import/check.md, 2. Rules

#### legal-repository-import.check.r.the-six-steps-in-order · The file moves through six steps, each shown as it starts
**When** an import is In process, **the system shall** run it through "Reading files", "Recognising text in scans", "Checking signatures", "Checking for duplicates", "Matching type and counterparty" and "Extracting fields", in that order, and write each step on the import as it starts, so the corner card can show the one step the batch has reached, as "Step <n> of 6".


### part-6-vault/legal-repository-import/retry.md, 2. Rules

#### legal-repository-import.retry.r.one-file-in-the-window · A file's retry icon retries that file in the window and shows its result on its row
**When** the uploader clicks the retry icon at the end of a failed file's row in Upload details, **the system shall** retry that file, show a short spinner in place of the icon, then a tick, "Added", or a cross, "Failed again", which stays on the row, and keep the window open; the icon looks muted but works.

#### legal-repository-import.retry.r.a-reason-retry · A reason's Retry opens its list and retries every file in it not yet retried
**When** the uploader presses the Retry on a retryable reason's heading, **the system shall** open that reason's list, retry every file in it not yet retried, each showing its spinner and then its tick or cross, and turn that Retry off.

#### legal-repository-import.retry.r.the-summary-follows-the-retries · The card's summary and the window's subtitle follow every retry
**When** a retry in Upload details adds a file, **the system shall** show it in the Repository list as a normal row and update the card's summary line and the window's subtitle to match, so "3 of 5 files added · 2 failed" becomes "4 of 5 files added · 1 failed", and the subtitle reads "Every file that failed has now been added." once none is left; no message shows.

#### legal-repository-import.retry.r.retry-all · Retry all retries every retryable file left, in the corner card, from step 1
**When** the uploader presses Retry all in Upload details' footer, **the system shall** close the window and run every file that could not be read and was not yet retried through the corner card again, from step 1, as one new upload, and when that run ends show a new summary that counts only those files; files not signed by all parties are never retried and not carried into the new summary. Retry all is off when nothing is left to retry, as when every failure is a signature failure.

```change
id: chg.2026-11-15.legal-repository-import-upload-corner-ui
why: target text kept; the code must follow it (request: Atlas LB-864 asks 4, 5 and 6)
decisions: [dec.2026-11-15.upload-in-the-corner-with-upload-details]
added: []
changed: [legal-repository-import.r.choosing-files-shows-the-card-at-once, legal-repository-import.r.progress-is-one-card-per-batch, legal-repository-import.r.the-card-shows-on-the-list-only, legal-repository-import.r.cancel-adds-nothing, legal-repository-import.r.the-finished-card, legal-repository-import.r.the-failed-files-summary-words, legal-repository-import.r.upload-details-closes-only-by-close-or-retry-all, legal-repository-import.r.a-retried-file-shows-in-process-in-the-list, legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file, legal-repository-import.add-from-device.r.a-second-upload-while-one-runs, legal-repository-import.check.r.the-six-steps-in-order, legal-repository-import.retry.r.one-file-in-the-window, legal-repository-import.retry.r.a-reason-retry, legal-repository-import.retry.r.the-summary-follows-the-retries, legal-repository-import.retry.r.retry-all]
removed: []
```
