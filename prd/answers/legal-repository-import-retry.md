---
id: book.answer-legal-repository-import-retry
kind: generated
title: What happens when someone does this: Retry a file that could not be read, in Upload details
status: generated
---

# What happens when: Retry a file that could not be read, in Upload details

Action `legal-repository-import.retry`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/retry.md](../part-6-vault/legal-repository-import/retry.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Retry all, off when nothing is left to retry" on Upload details (ours: the window's footer, after Close); "a muted retry icon (Retry <file name>); then a spinner, then a tick, Added, or a cross, Failed again" on Upload details (ours: the end of each row under Could not be read, until that file is retried); "Retry" on Upload details (ours: on the heading of Could not be read only; off once nothing in the reason is left to retry).
- **Where the code starts it:** `screen.repository-upload-details.retry-file`, `screen.repository-upload-details.retry-reason`, `screen.repository-upload-details.retry-all`.
- **Its own rules:** 12 (10 decided, 2 removed).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.started-by → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When an upload ends with files that failed, the corner card shows View details, which opens Upload
details (legal-repository-import.r.the-failed-files-summary-words). There a file that could not be
read can be retried on its own, by its reason's Retry, or with every other one by Retry all; a
file not signed by all parties never can. A retry from a row or a reason runs inside the window and
shows its result on the file's row; Retry all closes the window and runs the files through the
corner card again from step 1. Each retry brings the file in again and runs every check from the
start, so it is a second attempt, never a way past a check
(legal-repository-import.check.r.no-one-overrides-a-refusal). A file is retried once only. Nothing
of this is built yet.

Nothing of a file not added is kept on the server
(legal-repository-import.r.a-file-not-added-keeps-nothing), so the file comes from where it came
from the first time: a device upload's copy that the uploader's browser still holds while the card
shows (legal-repository-import.r.where-a-not-added-line-is-held), or a SharePoint or Google Drive
file copied in again through the company connection
(legal-repository-import.r.files-come-through-the-one-company-connection).

(from [part-6-vault/legal-repository-import/retry.md](../part-6-vault/legal-repository-import/retry.md))

## 2. Rules it follows

#### legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start · A retried file is brought in again and checked in full, from the first step
**When** a file that could not be read is retried, by any of the three ways, **the system shall** bring it in again from where the first try took it, as a new import, and run every check on it again from the first step, the signature check included; a retry from its row or its reason belongs to the same batch, and Retry all's files make a new batch of their own, with its own card and summary.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya's upload of 5 files ended "3 of 5 files added · 2 failed": "Draft NDA.docx" not signed by all parties and "Scan 0412.pdf" could not be read. When she presses View details, opens Could not be read and clicks the retry icon on "Scan 0412.pdf". Then a short spinner shows, then a tick, "Added"; the window stays open; the subtitle reads "1 of 5 files could not be added." and the card reads "4 of 5 files added · 1 failed"; no message shows; read back: the list shows "Scan 0412" as a document.
- Example legal-repository-import.retry.x.a-sharepoint-file-copied-again: Given "Alpen DPA.pdf" picked in SharePoint could not be read. When Priya retries it from its row. Then it is copied in again through the company connection and checked from the first step.
- Example legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry: Given "Kestrel DPA.pdf" picked in SharePoint could not be read; before Priya retries, someone replaces it in SharePoint with a readable copy. When Priya clicks its retry icon in Upload details. Then the file is copied in again from SharePoint as it is now, and every check runs on that copy; read back: its row shows the tick, and the list shows "Kestrel DPA" as a document.

#### legal-repository-import.retry.r.one-file-in-the-window · A file's retry icon retries that file in the window and shows its result on its row
**When** the uploader clicks the retry icon at the end of a failed file's row in Upload details, **the system shall** retry that file, show a short spinner in place of the icon, then a tick, "Added", or a cross, "Failed again", which stays on the row, and keep the window open; the icon looks muted but works.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya's upload of 5 files ended "3 of 5 files added · 2 failed": "Draft NDA.docx" not signed by all parties and "Scan 0412.pdf" could not be read. When she presses View details, opens Could not be read and clicks the retry icon on "Scan 0412.pdf". Then a short spinner shows, then a tick, "Added"; the window stays open; the subtitle reads "1 of 5 files could not be added." and the card reads "4 of 5 files added · 1 failed"; no message shows; read back: the list shows "Scan 0412" as a document.
- Example legal-repository-import.retry.x.unreadable-twice: Given "Corrupt MSA.pdf" could not be read. When Priya clicks its retry icon, and it fails again. Then its row shows a cross, "Failed again", and no retry icon; the card still counts it as failed; read back: after Priya closes the card, nothing of the file is kept.

#### legal-repository-import.retry.r.a-reason-retry · A reason's Retry opens its list and retries every file in it not yet retried
**When** the uploader presses the Retry on a retryable reason's heading, **the system shall** open that reason's list, retry every file in it not yet retried, each showing its spinner and then its tick or cross, and turn that Retry off.
- Status: decided.
- Example legal-repository-import.retry.x.two-scans-retried-together: Given Priya's upload of 6 files ended with "Scan A.pdf" and "Scan B.pdf" not read and "Draft NDA.docx" not signed by all parties. When in one try she presses Could not be read's Retry; in another she presses Retry all instead. Then with Retry, the list opens, both scans show their spinner then their result, and the Retry turns off; with Retry all, the window closes and the corner card reads "Uploading 2 files", from Step 1 of 6; when it ends its summary counts 2 files and leaves "Draft NDA.docx" out; read back: the scans that passed are rows in the Repository list, in both tries.

#### legal-repository-import.retry.r.a-second-press-starts-nothing · A file is retried once, and a reason's Retry turns off once nothing in it is left to retry
**When** a file has been retried, **the system shall** replace its retry icon with the result, so it cannot be retried again, and turn off its reason's Retry once every file in that reason has been retried, by the reason's Retry or one by one.
- Status: decided.
- Example legal-repository-import.retry.x.retry-pressed-twice: Given Could not be read holds "Scan A.pdf" and "Scan B.pdf". When Priya retries "Scan A.pdf" from its row, then "Scan B.pdf" from its row. Then each row shows its result and no retry icon; the reason's Retry is now off, since nothing in it is left to retry.

#### legal-repository-import.retry.r.a-retry-that-fails-again · A file that fails again keeps its cross and is dropped when the card closes
**When** a retried file fails a check again, **the system shall** show the cross, "Failed again", on its row and keep nothing of it on the server; it stays in the window as failed until the card is closed, and it cannot be retried again.
- Status: decided.
- Example legal-repository-import.retry.x.unreadable-twice: Given "Corrupt MSA.pdf" could not be read. When Priya clicks its retry icon, and it fails again. Then its row shows a cross, "Failed again", and no retry icon; the card still counts it as failed; read back: after Priya closes the card, nothing of the file is kept.

#### legal-repository-import.retry.r.the-summary-follows-the-retries · The card's summary and the window's subtitle follow every retry
**When** a retry in Upload details adds a file, **the system shall** show it in the Repository list as a normal row and update the card's summary line and the window's subtitle to match, so "3 of 5 files added · 2 failed" becomes "4 of 5 files added · 1 failed", and the subtitle reads "Every file that failed has now been added." once none is left; no message shows.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya's upload of 5 files ended "3 of 5 files added · 2 failed": "Draft NDA.docx" not signed by all parties and "Scan 0412.pdf" could not be read. When she presses View details, opens Could not be read and clicks the retry icon on "Scan 0412.pdf". Then a short spinner shows, then a tick, "Added"; the window stays open; the subtitle reads "1 of 5 files could not be added." and the card reads "4 of 5 files added · 1 failed"; no message shows; read back: the list shows "Scan 0412" as a document.

#### legal-repository-import.retry.r.retry-all · Retry all retries every retryable file left, in the corner card, from step 1
**When** the uploader presses Retry all in Upload details' footer, **the system shall** close the window and run every file that could not be read and was not yet retried through the corner card again, from step 1, as one new upload, and when that run ends show a new summary that counts only those files; files not signed by all parties are never retried and not carried into the new summary. Retry all is off when nothing is left to retry, as when every failure is a signature failure.
- Status: decided.
- Example legal-repository-import.retry.x.two-scans-retried-together: Given Priya's upload of 6 files ended with "Scan A.pdf" and "Scan B.pdf" not read and "Draft NDA.docx" not signed by all parties. When in one try she presses Could not be read's Retry; in another she presses Retry all instead. Then with Retry, the list opens, both scans show their spinner then their result, and the Retry turns off; with Retry all, the window closes and the corner card reads "Uploading 2 files", from Step 1 of 6; when it ends its summary counts 2 files and leaves "Draft NDA.docx" out; read back: the scans that passed are rows in the Repository list, in both tries.

#### legal-repository-import.retry.r.no-retry-for-a-file-not-signed · A file not signed by all parties has no retry of any kind
**If** a file failed because it is not signed by all parties, **then the system shall** show no retry icon on its row and no Retry on its reason, and leave it out of Retry all; a person who sends the same file again makes a new import, which is checked again from the start and refused again.
- Status: decided.
- Example legal-repository-import.retry.x.an-unsigned-file-has-no-retry: Given Priya's upload ended with "Draft NDA.docx" not signed by all parties and nothing else failed. When she opens Upload details. Then the Not signed by all parties heading has no Retry, its row has no retry icon, and Retry all is off.

#### legal-repository-import.retry.r.only-the-uploader-retries · Only the uploader sees the card and Upload details, so only they retry
**While** a batch's card or its Upload details shows, **the system shall** show them only to the person who uploaded or picked the batch, so only they may retry; a retried file's new import names them as the one who started it.
- Status: decided.
- Example legal-repository-import.retry.x.a-colleague-sees-no-retry: Given Priya's upload ended with "Scan 0412.pdf" not read. When Ravi, a Legal Admin, opens the Repository list. Then Ravi sees no corner card and no way to open Priya's Upload details.

#### legal-repository-import.retry.r.focus-after-a-retry · Keys in Upload details, and where focus goes when it closes
**While** Upload details is open, **the system shall** let Tab move through each reason's heading and Retry, each file's retry icon, then Close and Retry all, with Enter or Space pressing the one in focus or opening and closing a reason; Escape and a click outside do nothing; **when** Close or Retry all closes the window, it shall put focus back on the card's View details, or on the card.
- Status: decided.
- Example legal-repository-import.retry.x.retry-from-the-keyboard: Given Upload details is open with one reason, Could not be read, and two files. When Priya presses Tab to the reason's Retry and presses Enter, then presses Escape, then Tab to Close and Enter. Then the list opens and both files are retried; Escape does nothing; the window stays open; after Close, focus is on the card's View details; read back: the card's summary counts the scans that passed as added.

#### legal-repository-import.retry.r.passed-files-do-not-wait · Files that pass are added as they pass, whatever the failed ones wait for
#### legal-repository-import.retry.r.passed-files-do-not-wait · Files that pass are added as they pass, whatever the failed ones wait for
- Status: removed.

#### legal-repository-import.retry.r.the-message-after-a-retry · One message reports how the retried files did
#### legal-repository-import.retry.r.the-message-after-a-retry · One message reports how the retried files did
- Status: removed.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.started-by** (legal-repository-import → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The uploader is not changed; the new import names them.
  - Rule [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start](../part-6-vault/legal-repository-import/retry.md) · A retried file is brought in again and checked in full, from the first step (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-import.retry.r.a-retry-that-fails-again](../part-6-vault/legal-repository-import/retry.md) · A file that fails again keeps its cross and is dropped when the card closes (decided).
- **changed-while-open**: n/a, the file it acts on was not added, and nothing of it is kept on the server for another action to change; the import it makes is new.
- **copy**: n/a, an import is never copied; a retry is a new import of the same file.
- **deleted-link**: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied](../part-6-vault/legal-repository-import/add-from-connection.md) · A file that cannot be copied in is Not added (decided).
- **empty-input**: [legal-repository-import.retry.r.retry-all](../part-6-vault/legal-repository-import/retry.md) · Retry all retries every retryable file left, in the corner card, from step 1 (decided).
- **input-while-busy**: [legal-repository-import.retry.r.a-second-press-starts-nothing](../part-6-vault/legal-repository-import/retry.md) · A file is retried once, and a reason's Retry turns off once nothing in it is left to retry (decided).
- **outside**: [legal-repository-import.retry.x.a-sharepoint-file-copied-again](../part-6-vault/legal-repository-import/retry.md). Given "Alpen DPA.pdf" picked in SharePoint could not be read. When Priya retries it from its row. Then it is copied in again through the company connection and checked from the first step.
- **outside-must-not-hold**: [legal-repository-import.check.r.what-the-outside-programs-may-keep](../part-6-vault/legal-repository-import/check.md) · The outside programs read a file and keep nothing of it (unknown; open: q.legal-repository-import-what-the-ai-keeps).
- **outside-value**: n/a, it sends out only what the first attempt sent: the file the person chose, or the SharePoint or Google Drive file picked in that source's own picker, through the company connection the platform set up.
- **part-done**: [legal-repository-import.retry.r.the-summary-follows-the-retries](../part-6-vault/legal-repository-import/retry.md) · The card's summary and the window's subtitle follow every retry (decided).
- **same-time**: [legal-repository-import.retry.r.a-second-press-starts-nothing](../part-6-vault/legal-repository-import/retry.md) · A file is retried once, and a reason's Retry turns off once nothing in it is left to retry (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry](../part-6-vault/legal-repository-import/retry.md). Given "Kestrel DPA.pdf" picked in SharePoint could not be read; before Priya retries, someone replaces it in SharePoint with a readable copy. When Priya clicks its retry icon in Upload details. Then the file is copied in again from SharePoint as it is now, and every check runs on that copy; read back: its row shows the tick, and the list shows "Kestrel DPA" as a document.
- **who-may**: [legal-repository-import.retry.r.only-the-uploader-retries](../part-6-vault/legal-repository-import/retry.md) · Only the uploader sees the card and Upload details, so only they retry (decided).

## 8. Where the screen says something else

- screen.repository-upload-details.retry-reason shows: Retry, on the heading "Could not be read · n document(s) failed". What really happens: every file of the reason not yet retried is checked again from the start, in the window (rule [legal-repository-import.retry.r.a-reason-retry](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-details.retry-all shows: Retry all. What really happens: the window closes and the files left to retry run through the corner card from step 1 (rule [legal-repository-import.retry.r.retry-all](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-details.retry-file shows: Added, a tick. What really happens: the file passed and is a document in the list (rule [legal-repository-import.retry.r.one-file-in-the-window](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-details.retry-file shows: Failed again, a cross. What really happens: the file failed again; nothing of it is kept, and it cannot be retried again (rule [legal-repository-import.retry.r.a-retry-that-fails-again](../part-6-vault/legal-repository-import/retry.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied](../part-6-vault/legal-repository-import/add-from-connection.md) · A file that cannot be copied in is Not added (decided).
- [legal-repository-import.check.r.what-the-outside-programs-may-keep](../part-6-vault/legal-repository-import/check.md) · The outside programs read a file and keep nothing of it (unknown; open: q.legal-repository-import-what-the-ai-keeps).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-import-what-the-ai-keeps](../part-6-vault/legal-repository-import/check.md) (one-way door, open): The checks send each signed file, or its text, to OCR and to AI programs that read text and images. A signed contract holds signers' names and the company's terms. Which service reads it, and may that service keep anything? If no answer: wait.
- [q.legal-repository-import-retry-all](../part-6-vault/legal-repository-import/retry.md) (two-way door, answered): When more than one file of a batch could not be read, does the summary offer one Retry all as well as a Retry on each line? If no answer: yes: one Retry all button that retries every file of the batch that could not be read, never one that is not signed by all parties.
- [q.legal-repository-import-retry-how-many-times](../part-6-vault/legal-repository-import/retry.md) (two-way door, answered): A file that could not be read is retried and fails again. How many times may it be retried? If no answer: as many times as the person likes while the card shows, each failure showing the line again with Retry.
- [q.legal-repository-import-retry-keyboard](../part-6-vault/legal-repository-import/retry.md) (two-way door, answered): On the progress card, a person presses Retry from the keyboard, and the line turns In process, so its Retry goes. Where does focus go? If no answer: to the next Retry on the card, then Retry all, then Close when no Retry is left.
- [q.legal-repository-import-retry-pressed-twice](../part-6-vault/legal-repository-import/retry.md) (two-way door, answered): The person presses Retry twice quickly, or Retry and then Retry all, before the first retry has started. What happens? If no answer: the second press starts nothing, as Intake's controls drop a second press while their call runs (dec.2026-10-29.one-call-at-a-time-per-control).

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
