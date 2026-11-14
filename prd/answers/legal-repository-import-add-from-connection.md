---
id: book.answer-legal-repository-import-add-from-connection
kind: generated
title: What happens when someone does this: Add signed files from SharePoint or Google Drive through the company connection
status: generated
---

# What happens when: Add signed files from SharePoint or Google Drive through the company connection

Action `legal-repository-import.add-from-connection`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/add-from-connection.md](../part-6-vault/legal-repository-import/add-from-connection.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "the picker's own confirm button, in Google's words" on Google's Google Drive picker (ours: Google's picker); "the picker's own confirm button, in Microsoft's words" on Microsoft's SharePoint picker (ours: Microsoft's picker); the Google Drive kind on Repository document sources; the SharePoint kind on Repository document sources.
- **Where the code starts it:** `screen.repository-sharepoint-picker.confirm`, `screen.repository-google-drive-picker.confirm`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.started-by → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal user opens Upload and picks SharePoint or Google Drive under "Add from". Microsoft's or
Google's own file picker opens on the one company connection that the platform team set up. The
person picks files, or a folder, and confirms. Each accepted file is copied into the Repository as
one import, In process, from that source, all of one pick in one batch. From there it runs exactly
as an upload does: the same message, progress card, In process rows and checks
(legal-repository-import.check). Nothing of this is built yet.

See legal-repository-import.r.drive-files-are-copied-in-once and
legal-repository-import.r.only-single-pdf-doc-or-docx-files for what is brought in.

A picked file Not added because it could not be read can be copied in again from the progress
card, through the same company connection: legal-repository-import.retry.

(from [part-6-vault/legal-repository-import/add-from-connection.md](../part-6-vault/legal-repository-import/add-from-connection.md))

## 2. Rules it follows

#### legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection · Choosing a source opens its own picker, already signed in
**When** a Legal user picks SharePoint or Google Drive under "Add from", **the system shall** open that source's own file picker, Microsoft's or Google's, already signed in as the company account, with no sign-in step for the person; the person browses and picks there as that picker always works.
- Status: decided.
- Example legal-repository-import.add-from-connection.x.ravi-opens-sharepoint: Given the platform team has connected the company's SharePoint account; Ravi, a Legal Junior, has never signed in to SharePoint from the app. When he picks Upload, then SharePoint. Then Microsoft's own picker opens on the company account, with no sign-in step and no connect dialog; read back: Priya, another Legal user, picks SharePoint the next day and browses the same company account.

#### legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in · Confirming copies each accepted file in as one import
**When** the person confirms in the picker, **the system shall** copy into the Repository each picked file, and each accepted file inside a picked folder, as one import, In process, with source SharePoint or Google Drive, the file's own name, the person as the one who started it, and one batch shared by the whole pick; it shall then show the same start message, progress card and In process rows as an upload, and start legal-repository-import.check for each.
- Status: decided.
- Example legal-repository-import.add-from-connection.x.a-folder-of-three: Given the SharePoint folder "Kestrel" holds "Kestrel MSA.pdf", "Kestrel DPA.docx", "Rates.xlsx" and a folder "Old". When Ravi picks the folder "Kestrel" and confirms. Then two imports are made, source SharePoint, one batch; the message reads "Uploading 2 files. They show as In process until done."; the card shows a line for each of the two files, and a warning that the other files were skipped because they were not PDF, DOC or DOCX; read back: once their checks pass, the list shows both documents with Source SharePoint.
- Example legal-repository-import.add-from-connection.x.two-people-pick-one-file: Given "Alpen MSA.pdf" sits in the company's Google Drive. When Priya and Ravi each pick it and confirm in the same second. Then two copies are brought in, one import each, in two batches; the one added second is named apart as a duplicate by legal-repository-document.add; read back: the list shows two documents, both with Source Google Drive.

#### legal-repository-import.add-from-connection.r.cancel-adds-nothing · Cancelling the picker adds nothing
**If** the person cancels the picker, **then the system shall** close it and make no import.
- Status: decided.
- Example legal-repository-import.add-from-connection.x.cancelled-picker: Given Priya has Google's picker open and has ticked two files. When she presses Cancel in the picker. Then the picker closes, no message shows and no In process row appears.

#### legal-repository-import.add-from-connection.r.what-a-folders-other-files-show · Only a folder's PDF, DOC and DOCX files are counted, and a warning says the rest were skipped
**When** a picked folder holds files of other types or folders inside it, **the system shall** give them no import, count only the PDF, DOC and DOCX files in "Uploading N files", and show a warning on the progress card that the remaining files were skipped because they were not PDF, DOC or DOCX.
- Status: decided.
- Example legal-repository-import.add-from-connection.x.a-folder-of-three: Given the SharePoint folder "Kestrel" holds "Kestrel MSA.pdf", "Kestrel DPA.docx", "Rates.xlsx" and a folder "Old". When Ravi picks the folder "Kestrel" and confirms. Then two imports are made, source SharePoint, one batch; the message reads "Uploading 2 files. They show as In process until done."; the card shows a line for each of the two files, and a warning that the other files were skipped because they were not PDF, DOC or DOCX; read back: once their checks pass, the list shows both documents with Source SharePoint.

#### legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied · A file that cannot be copied in is Not added
**If** a picked file cannot be copied in (it was removed or moved at the source after it was picked, or the company connection refuses or does not answer), **then the system shall** make that file's line Not added with "Could not be read", keep nothing of it, and go on with the other files of the pick.
- Status: decided.
- Example legal-repository-import.add-from-connection.x.a-file-removed-in-sharepoint: Given Ravi picked "Lease.pdf" and "Kestrel MSA.pdf" in SharePoint, and someone deletes "Lease.pdf" there a moment later. When the copy reaches "Lease.pdf". Then its line reads Not added, "Could not be read", and nothing of it is kept; "Kestrel MSA.pdf" goes on through the checks.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.started-by** (legal-repository-import → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person who picked the files is not changed; each new import names them, so only they see its In process row.
  - Rule [legal-repository-import.add-from-connection.r.confirm-copies-each-accepted-file-in](../part-6-vault/legal-repository-import/add-from-connection.md) · Confirming copies each accepted file in as one import (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Google Drive (kind.legal-repository-source.google-drive): the Google Drive kind on Repository document sources. Home: [kind.legal-repository-source.google-drive](../part-6-vault/kinds-legal-repository-source.md).
- SharePoint (kind.legal-repository-source.sharepoint): the SharePoint kind on Repository document sources. Home: [kind.legal-repository-source.sharepoint](../part-6-vault/kinds-legal-repository-source.md).

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied](../part-6-vault/legal-repository-import/add-from-connection.md) · A file that cannot be copied in is Not added (decided).
- **copy**: n/a, an import is never copied; a file copied in from a source is a new import, not a copy of one.
- **deleted-link**: [legal-repository-import.add-from-connection.r.a-file-that-cannot-be-copied](../part-6-vault/legal-repository-import/add-from-connection.md) · A file that cannot be copied in is Not added (decided).
- **empty-input**: [legal-repository-import.add-from-connection.r.cancel-adds-nothing](../part-6-vault/legal-repository-import/add-from-connection.md) · Cancelling the picker adds nothing (decided).
- **input-while-busy**: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) · A second upload while one runs is a batch of its own (decided).
- **outside**: [legal-repository-import.add-from-connection.x.ravi-opens-sharepoint](../part-6-vault/legal-repository-import/add-from-connection.md). Given the platform team has connected the company's SharePoint account; Ravi, a Legal Junior, has never signed in to SharePoint from the app. When he picks Upload, then SharePoint. Then Microsoft's own picker opens on the company account, with no sign-in step and no connect dialog; read back: Priya, another Legal user, picks SharePoint the next day and browses the same company account.
- **outside-value**: [legal-repository-import.add-from-connection.r.the-picker-opens-on-the-company-connection](../part-6-vault/legal-repository-import/add-from-connection.md) · Choosing a source opens its own picker, already signed in (decided).
- **part-done**: n/a, the action writes only imports; a file that cannot be copied is its own Not added line and the others stand on their own.
- **same-time**: [legal-repository-import.add-from-connection.x.two-people-pick-one-file](../part-6-vault/legal-repository-import/add-from-connection.md). Given "Alpen MSA.pdf" sits in the company's Google Drive. When Priya and Ravi each pick it and confirm in the same second. Then two copies are brought in, one import each, in two batches; the one added second is named apart as a duplicate by legal-repository-document.add; read back: the list shows two documents, both with Source Google Drive.
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, files are copied in once, when the pick is confirmed; there is no later sync (feat.repository-add.scope.ongoing-sync is out).
- **who-may**: [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).

## 8. Where the screen says something else

- screen.repository-upload-menu.sharepoint shows: SharePoint, under Add from. What really happens: not built yet, so nothing shows today; once built, Microsoft's picker opens on the company connection; shown only while the platform has SharePoint connected (rule [legal-repository-import.r.files-come-through-the-one-company-connection](../part-6-vault/legal-repository-import/00-about.md)).
- screen.repository-upload-menu.google-drive shows: Google Drive, under Add from. What really happens: not built yet, so nothing shows today; once built, Google's picker opens on the company connection; shown only while the platform has Google Drive connected (rule [legal-repository-import.r.files-come-through-the-one-company-connection](../part-6-vault/legal-repository-import/00-about.md)).
- screen.repository-sharepoint-picker.confirm shows: Uploading N files. They show as In process until done.. What really happens: not built yet, so nothing shows today; once built, N counts the accepted files copied in, not the folders or other files picked (rule [legal-repository-import.add-from-connection.r.what-a-folders-other-files-show](../part-6-vault/legal-repository-import/add-from-connection.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) · A second upload while one runs is a batch of its own (decided).
- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).
- [legal-repository-import.r.files-come-through-the-one-company-connection](../part-6-vault/legal-repository-import/00-about.md) · SharePoint and Google Drive are reached through one company connection (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-import-whose-connection](../part-6-vault/legal-repository-import/add-from-connection.md) (one-way door, answered): The request says both the company's SharePoint and Google Drive connection, and asking the person to connect. Whose connection is used when someone adds files? If no answer: wait.
- [q.legal-repository-import-connection-copy-fails](../part-6-vault/legal-repository-import/add-from-connection.md) (two-way door, answered): A file picked in SharePoint or Google Drive cannot be copied in (removed at the source after the pick, or the company connection refuses or does not answer). What does its progress line say? If no answer: Not added, Could not be read, and the other files go on.
- [q.legal-repository-import-connection-folder-failures](../part-6-vault/legal-repository-import/add-from-connection.md) (two-way door, answered): A Legal user picks a folder in SharePoint or Google Drive. What does the progress card show for its files that are folders or not PDF, DOC or DOCX? If no answer: one line counting them, N skipped: not PDF, DOC or DOCX, and a line per accepted file.

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
