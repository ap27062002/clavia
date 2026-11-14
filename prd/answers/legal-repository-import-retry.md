---
id: book.answer-legal-repository-import-retry
kind: generated
title: What happens when someone does this: Retry a file that could not be read, from the progress card
status: generated
---

# What happens when: Retry a file that could not be read, from the progress card

Action `legal-repository-import.retry`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/retry.md](../part-6-vault/legal-repository-import/retry.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Retry all" on Upload progress card (ours: the card's bottom right, whenever any file can still be retried; pressing it closes the card for good, and a message reports the result once the retried files are checked); "Retry" on Upload progress card (ours: on the Could not be read group only, while it holds a file not yet retried; never on the Not signed by all parties group; pressing it closes the card for good, drops the files not retried, and a message reports the result once the retried files are checked).
- **Where the code starts it:** `screen.repository-upload-progress.retry-reason`, `screen.repository-upload-progress.retry-all`.
- **Its own rules:** 9 (9 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.started-by → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

When a batch is done, its progress card sums up the files that could not be uploaded, one group per
reason, each with a dropdown of its files (legal-repository-import.r.progress-is-one-card-per-batch).
Retry sits on a group, never on one file, and only the Could not be read group has one
(legal-repository-import.retry.r.no-retry-for-a-file-not-signed); bottom right are Retry all and
Skip. Retry brings each file in again as a new import and runs every check from the start, so it
is a second attempt, never a way past a check
(legal-repository-import.check.r.no-one-overrides-a-refusal). Files that passed were already added
as they passed; nothing waited for this choice. What a Retry does to the card is
legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start, and the message that follows
is legal-repository-import.retry.r.the-message-after-a-retry. Skip, or closing the card,
drops the failed files, and from then there is no way back to retry them. Nothing of this is built yet.

Nothing of a file not added is kept on the server
(legal-repository-import.r.a-file-not-added-keeps-nothing), so the file comes from where it came
from the first time: a device upload's copy that the uploader's browser still holds while the card
shows (legal-repository-import.r.where-a-not-added-line-is-held), or a SharePoint or Google Drive
file copied in again through the company connection
(legal-repository-import.r.files-come-through-the-one-company-connection).

(from [part-6-vault/legal-repository-import/retry.md](../part-6-vault/legal-repository-import/retry.md))

## 2. Rules it follows

#### legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start · A group Retry closes the card and checks its files again from the start
**When** the uploader presses the Retry of the group of files that could not be read, **the system shall** close the card for good, drop every failed file not being retried, and bring each file of that group not yet retried in again from where the first try took it, as a new import of the same batch, running every check on it again from the first step, the signature check included; the card does not open again for these files.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya uploaded 3 files; "Alpen MSA.pdf" and "Birch DPA.docx" were added as they passed; "Scan 0412.pdf" was Not added with the reason unreadable, shown as "Could not be read", because the reading step timed out. When the batch is done, the card shows "1 file couldn't be uploaded: Could not be read", and she presses that group's Retry. Then the card closes, and "Scan 0412.pdf" goes through all six steps again in the background, and this time it is Added; the message reads "1 file uploaded successfully"; "Alpen MSA" and "Birch DPA" were already in the list and do not change; read back: after she reloads the page, the list shows "Scan 0412" as a document with Source Device upload.
- Example legal-repository-import.retry.x.a-sharepoint-file-copied-again: Given Ravi picked "Kestrel MSA.pdf" in SharePoint, and the copy failed, so its line reads Not added, "Could not be read". When he presses the Retry of the Could not be read group. Then the file is copied in again through the company connection, as a new import of the same batch, and checked from the start; read back: once it passes, the list shows "Kestrel MSA" with Source SharePoint.
- Example legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry: Given Ravi's copy of "Kestrel MSA.pdf" from SharePoint could not be read, and someone replaces the file at its place in SharePoint before he presses Retry. When he presses Retry. Then the file is copied in as it is now, and every check runs on it from the start; read back: if it passes, the list shows the new file's document, not the first file's.

#### legal-repository-import.retry.r.no-retry-for-a-file-not-signed · The group of files not signed by all parties has no Retry
**If** a group of the summary holds files Not added with the reason not-signed, **then the system shall** show no Retry on that group; a person who sends the same file again makes a new import, which is checked again from the start and refused again, since nothing of the first try is kept to tell the two apart.
- Status: decided.
- Uses the test [legal-repository-import.c.signed-by-all](../part-6-vault/legal-repository-import/00-about.md) (is signed by all): every party that needs to sign the document has signed it, found by e-signature evidence (a DocuSign or Adobe Sign certificate, digital signatures in a PDF), or by OCR and AI finding a filled signature block for each party. A file with neither e-signature evidence nor signatures fails, and no one may override it (dec.2026-11-12.only-signed-files-enter-with-no-override). A missing party's signature, an empty signature block for a party that must sign, or an unsigned draft fails. An empty witness line, initials box or optional signer's block does not fail it: only the parties that must sign count (Atlas LB-771, dec.2026-11-13.witness-initials-and-optional-signer-blocks-are-ignored)
- Example legal-repository-import.retry.x.an-unsigned-file-has-no-retry: Given Priya's batch is done; "Vendor MSA.docx" was Not added, "Not signed by all parties", and "Scan 0412.pdf" was Not added, "Could not be read". When she reads the card's summary. Then each file is in its reason's group, each group with a dropdown of its files; only the Could not be read group, holding "Scan 0412.pdf", has Retry.

#### legal-repository-import.retry.r.only-the-uploader-retries · Only the uploader sees the card and its Retry, so only they retry
**While** a batch's card shows, **the system shall** show it, with its summary and its Retry, only to the person who uploaded or picked the batch, so only they may retry; the new import names whoever pressed Retry as the one who started it.
- Status: decided.
- Example legal-repository-import.retry.x.a-colleague-sees-no-retry: Given Priya's batch is done and its card lists "Scan 0412.pdf", "Could not be read". When Ravi, another Legal user, opens the Repository list. Then Ravi sees no card, no summary and no Retry for Priya's batch.

#### legal-repository-import.retry.r.passed-files-do-not-wait · Files that pass are added as they pass, whatever the failed ones wait for
**While** a batch has failed files on its card, **the system shall** keep every file that passed added as it passed; a Retry, or closing the card, changes nothing about them.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya uploaded 3 files; "Alpen MSA.pdf" and "Birch DPA.docx" were added as they passed; "Scan 0412.pdf" was Not added with the reason unreadable, shown as "Could not be read", because the reading step timed out. When the batch is done, the card shows "1 file couldn't be uploaded: Could not be read", and she presses that group's Retry. Then the card closes, and "Scan 0412.pdf" goes through all six steps again in the background, and this time it is Added; the message reads "1 file uploaded successfully"; "Alpen MSA" and "Birch DPA" were already in the list and do not change; read back: after she reloads the page, the list shows "Scan 0412" as a document with Source Device upload.

#### legal-repository-import.retry.r.a-retry-that-fails-again · A file that fails again on its one retry is dropped and counted in the message
**When** a retried file fails a check again, **the system shall** drop it, keeping nothing of it, and count it in the message after the retry: a file may be retried once only.
- Status: decided.
- Example legal-repository-import.retry.x.unreadable-twice: Given "Scan 0412.pdf" was retried once and fails the reading step again. When the retry ends. Then it is dropped, the card does not open again, and the message reads "1 file failed again on retry"; read back: nothing of "Scan 0412.pdf" can be found in the list.

#### legal-repository-import.retry.r.retry-all · Retry all shows whenever a file can still be retried, and closes the card
**While** any file of the summary can still be retried, **the system shall** show Retry all at the bottom right of the card, and **when** the uploader presses it, close the card and retry every file that could not be read and was not yet retried, as legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start says, never a file not signed by all parties.
- Status: decided.
- Example legal-repository-import.retry.x.two-scans-retried-together: Given Priya's card lists "Scan 0412.pdf" and "Scan 0413.pdf", both "Could not be read", and "Vendor MSA.docx", "Not signed by all parties". When she presses Retry all. Then the card closes; both scans are brought in again and checked from the start; "Vendor MSA.docx" is dropped; one scan passes and one fails again, so the message reads "1 file uploaded successfully" and "1 file failed again on retry"; read back: after a reload, each scan that passed shows in the list as a document.

#### legal-repository-import.retry.r.a-second-press-starts-nothing · A second press cannot happen: the first closes the card
**If** the uploader presses Retry, or Retry all, **then the system shall** close the card at that first press, so no second press of either can start a second retry of a file.
- Status: decided.
- Example legal-repository-import.retry.x.retry-pressed-twice: Given Priya presses the Retry of the group holding "Scan 0412.pdf". When she tries to press it again in the same second. Then the card closed at the first press, so the second press finds no Retry; one new import is made for the file, not two.

#### legal-repository-import.retry.r.the-message-after-a-retry · One message reports how the retried files did
**When** every file of a retry has been checked again, **the system shall** show one short message, the same kind as Intake's (conv.messages.r.repository-messages-copy-intakes): "X files uploaded successfully" when any passed, "N files failed again on retry" when any failed, both in that order when both happened, with "1 file" for one.
- Status: decided.
- Example legal-repository-import.retry.x.a-scan-read-on-the-second-try: Given Priya uploaded 3 files; "Alpen MSA.pdf" and "Birch DPA.docx" were added as they passed; "Scan 0412.pdf" was Not added with the reason unreadable, shown as "Could not be read", because the reading step timed out. When the batch is done, the card shows "1 file couldn't be uploaded: Could not be read", and she presses that group's Retry. Then the card closes, and "Scan 0412.pdf" goes through all six steps again in the background, and this time it is Added; the message reads "1 file uploaded successfully"; "Alpen MSA" and "Birch DPA" were already in the list and do not change; read back: after she reloads the page, the list shows "Scan 0412" as a document with Source Device upload.
- Example legal-repository-import.retry.x.unreadable-twice: Given "Scan 0412.pdf" was retried once and fails the reading step again. When the retry ends. Then it is dropped, the card does not open again, and the message reads "1 file failed again on retry"; read back: nothing of "Scan 0412.pdf" can be found in the list.
- Example legal-repository-import.retry.x.two-scans-retried-together: Given Priya's card lists "Scan 0412.pdf" and "Scan 0413.pdf", both "Could not be read", and "Vendor MSA.docx", "Not signed by all parties". When she presses Retry all. Then the card closes; both scans are brought in again and checked from the start; "Vendor MSA.docx" is dropped; one scan passes and one fails again, so the message reads "1 file uploaded successfully" and "1 file failed again on retry"; read back: after a reload, each scan that passed shows in the list as a document.

#### legal-repository-import.retry.r.focus-after-a-retry · Keys on the card move between its controls, and focus goes back to the list once Retry closes it
**While** the card's summary shows, **the system shall** let Tab move from one group's dropdown and Retry to the next group's Retry, then to Retry all, then to Skip, with Enter or Space pressing the one in focus or opening and closing a group's dropdown and Escape closing an open dropdown; **when** a Retry, Retry all or Skip closes the card, it shall put focus back where it was before the card took it, or on the list.
- Status: decided.
- Example legal-repository-import.retry.x.retry-from-the-keyboard: Given Priya's card shows the group "2 files couldn't be uploaded: Could not be read" with its Retry, the group "1 file couldn't be uploaded: Not signed by all parties", then Retry all and Skip. When she tabs to the first group's Retry, past the dropdown, and presses Enter. Then the card closes, and focus goes back to the list; read back: the card is gone, and when the two files are checked again a message reports how they did.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.started-by** (legal-repository-import → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The uploader is not changed; the new import names them, so only they see its In process row.
  - Rule [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start](../part-6-vault/legal-repository-import/retry.md) · A group Retry closes the card and checks its files again from the start (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-import.retry.r.a-retry-that-fails-again](../part-6-vault/legal-repository-import/retry.md) · A file that fails again on its one retry is dropped and counted in the message (decided).
- **changed-while-open**: n/a, the line it acts on was Not added, and nothing of that file is kept on the server for another action to change; the import it makes is new.
- **copy**: n/a, an import is never copied; a retry is a new import of the same file.
- **deleted-link**: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied](../part-6-vault/legal-repository-import/add-from-connection.md) · A file that cannot be copied in is Not added (decided).
- **empty-input**: n/a, Retry takes no input; it acts on the files of the group it sits on, and Retry all on every file that can still be retried.
- **input-while-busy**: [legal-repository-import.retry.r.a-second-press-starts-nothing](../part-6-vault/legal-repository-import/retry.md) · A second press cannot happen: the first closes the card (decided).
- **outside**: [legal-repository-import.retry.x.a-sharepoint-file-copied-again](../part-6-vault/legal-repository-import/retry.md). Given Ravi picked "Kestrel MSA.pdf" in SharePoint, and the copy failed, so its line reads Not added, "Could not be read". When he presses the Retry of the Could not be read group. Then the file is copied in again through the company connection, as a new import of the same batch, and checked from the start; read back: once it passes, the list shows "Kestrel MSA" with Source SharePoint.
- **outside-must-not-hold**: [legal-repository-import.check.r.what-the-outside-programs-may-keep](../part-6-vault/legal-repository-import/check.md) · The outside programs read a file and keep nothing of it (unknown; open: q.legal-repository-import-what-the-ai-keeps).
- **outside-value**: n/a, it sends out only what the first attempt sent: the file the person chose, or the SharePoint or Google Drive file picked in that source's own picker, through the company connection the platform set up.
- **part-done**: [legal-repository-import.retry.r.passed-files-do-not-wait](../part-6-vault/legal-repository-import/retry.md) · Files that pass are added as they pass, whatever the failed ones wait for (decided).
- **same-time**: [legal-repository-import.retry.r.a-second-press-starts-nothing](../part-6-vault/legal-repository-import/retry.md) · A second press cannot happen: the first closes the card (decided).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: [legal-repository-import.retry.x.a-sharepoint-file-replaced-before-retry](../part-6-vault/legal-repository-import/retry.md). Given Ravi's copy of "Kestrel MSA.pdf" from SharePoint could not be read, and someone replaces the file at its place in SharePoint before he presses Retry. When he presses Retry. Then the file is copied in as it is now, and every check runs on it from the start; read back: if it passes, the list shows the new file's document, not the first file's.
- **who-may**: [legal-repository-import.retry.r.only-the-uploader-retries](../part-6-vault/legal-repository-import/retry.md) · Only the uploader sees the card and its Retry, so only they retry (decided).

## 8. Where the screen says something else

- screen.repository-upload-progress.retry-reason shows: Retry, on the group "X files couldn't be uploaded: Could not be read". What really happens: not built yet, so nothing shows today; once built, the file is brought in again and every check runs from the start (rule [legal-repository-import.retry.r.retry-is-a-new-attempt-from-the-start](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-progress.retry-all shows: Retry all. What really happens: not built yet, so nothing shows today; once built, shown at the bottom right whenever a file can still be retried, it retries every file that could not be read and was not yet retried, never one not signed by all parties (rule [legal-repository-import.retry.r.retry-all](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-progress.retry-reason shows: X files uploaded successfully ("1 file" for one). What really happens: not built yet, so nothing shows today; once built, shown after a retry when any retried file passed (rule [legal-repository-import.retry.r.the-message-after-a-retry](../part-6-vault/legal-repository-import/retry.md)).
- screen.repository-upload-progress.retry-reason shows: N files failed again on retry ("1 file" for one). What really happens: not built yet, so nothing shows today; once built, shown after a retry when any retried file failed again, after the success part when both happened; the failed files are dropped (rule [legal-repository-import.retry.r.the-message-after-a-retry](../part-6-vault/legal-repository-import/retry.md)).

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
