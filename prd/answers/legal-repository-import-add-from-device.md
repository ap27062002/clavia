---
id: book.answer-legal-repository-import-add-from-device
kind: generated
title: What happens when someone does this: Upload signed files from the computer into the Repository
status: generated
---

# What happens when: Upload signed files from the computer into the Repository

Action `legal-repository-import.add-from-device`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-6-vault/legal-repository-import/add-from-device.md](../part-6-vault/legal-repository-import/add-from-device.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Upload Files" on Upload menu (ours: the Upload menu, first item); the Device upload kind on Repository document sources.
- **Where the code starts it:** `screen.repository-upload-menu.upload-files`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-repository-import.l.started-by → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal user opens Upload, picks "Upload Files", and chooses one file or many in the computer's own
file chooser. Each chosen file becomes one import, In process, from the Device upload source, and
all the files of that one choice share a batch. Each import then goes through
legal-repository-import.check, which adds the files that pass. Nothing of this is built yet.

What a file must be (a single PDF, DOC or DOCX) is legal-repository-import.r.only-single-pdf-doc-or-docx-files,
that there is no limit is legal-repository-import.r.no-limit-on-files-or-size, and how progress
shows is legal-repository-import.r.progress-is-one-card-per-batch.

A file of the batch Not added because it could not be read can be sent again from the progress
card, from the copy the browser still holds while the card shows: legal-repository-import.retry.

(from [part-6-vault/legal-repository-import/add-from-device.md](../part-6-vault/legal-repository-import/add-from-device.md))

## 2. Rules it follows

#### legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import · Each chosen file becomes one In process import
**When** a Legal user chooses one or more files in the computer's file chooser that "Upload Files" opened, **the system shall** make one import for each file, In process, with source Device upload, the file's own name, the person as the one who started it, and one batch shared by every file of that choice, and shall start legal-repository-import.check for each.
- Status: decided.
- Example legal-repository-import.add-from-device.x.three-files-at-once: Given Priya, a Legal Senior, has the Repository list open. When she picks Upload, then Upload Files, and chooses "Alpen MSA.pdf", "Birch DPA.docx" and "Kestrel NDA.doc". Then the message reads "Uploading 3 files. They show as In process until done."; three In process rows sit at the top of her list, one per file; read back: after she reloads the page, the three In process rows are still at the top of her list until their checks finish.
- Example legal-repository-import.add-from-device.x.two-people-upload-one-file: Given Priya and Ravi each have "Alpen MSA.pdf" on their computer. When both upload it in the same second. Then two imports are made, each in its own batch, and each person sees only their own In process row; both files go through the checks; the one added second is named apart as a duplicate by legal-repository-document.add; read back: once both are checked, the list shows two documents for the file.

#### legal-repository-import.add-from-device.r.the-start-message · A message says the upload has started
**When** the files are chosen, **the system shall** show the message "Uploading N files. They show as In process until done.", N being the number of files chosen, through the app's one message area.
- Status: decided.
- Example legal-repository-import.add-from-device.x.three-files-at-once: Given Priya, a Legal Senior, has the Repository list open. When she picks Upload, then Upload Files, and chooses "Alpen MSA.pdf", "Birch DPA.docx" and "Kestrel NDA.doc". Then the message reads "Uploading 3 files. They show as In process until done."; three In process rows sit at the top of her list, one per file; read back: after she reloads the page, the three In process rows are still at the top of her list until their checks finish.

#### legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file · One file reads "Uploading 1 file"
**When** only one file is chosen or picked, **the system shall** word the start message "Uploading 1 file. It shows as In process until done." and title the progress card "Uploading 1 file", in the singular, and use the plural for any other number.
- Status: decided.
- Example legal-repository-import.add-from-device.x.one-file-only: Given Ravi has the Repository list open. When he picks Upload Files and chooses only "Orion SOW.pdf". Then the message reads "Uploading 1 file. It shows as In process until done."; the progress card's title reads "Uploading 1 file"; read back: after a reload, one In process row sits at the top of his list until its checks finish.

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · A second upload while one runs is a batch of its own
**While** a batch is still being checked, **when** the same Legal user uploads more files, **the system shall** make the new files a batch of their own, with a progress card of their own, and leave the first batch running.
- Status: decided.
- Example legal-repository-import.add-from-device.x.a-second-batch: Given Priya's first batch of 10 files is at Checking signatures. When she uploads 2 more files. Then a second card reads "Uploading 2 files", and the first card goes on with its 10; read back: after a reload her list shows 12 In process rows until their checks finish.

#### legal-repository-import.add-from-device.r.leaving-while-files-are-sent · Leaving while files are still being sent
**If** the person leaves or reloads the page while some chosen files are still being sent from their computer, **then the system shall** first warn them in the browser; if they leave, the files already sent go on through the checks, and the files not yet sent are dropped with no import.
- Status: decided.
- Example legal-repository-import.add-from-device.x.leaves-at-file-six-of-ten: Given Priya chose 10 large files, and 5 have been sent from her computer. When she closes the tab and confirms the browser's warning. Then the 5 files already sent go on through the checks; the other 5 make no import and leave nothing.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.started-by** (legal-repository-import → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person who chose the files is not changed; each new import names them, so only they see its In process row.
  - Rule [legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import](../part-6-vault/legal-repository-import/add-from-device.md) · Each chosen file becomes one In process import (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Device upload (kind.legal-repository-source.device-upload): the Device upload kind on Repository document sources. Home: [kind.legal-repository-source.device-upload](../part-6-vault/kinds-legal-repository-source.md).

## 6. History rows it writes

- [legal-repository-import.history.none](../part-6-vault/legal-repository-import/00-about.md): none: no history, audit, log or activity row is written for an import; a refused file leaves nothing (dec.2026-11-12.a-file-not-added-keeps-nothing). Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row exists. Kept for: n/a: nothing is kept.

## 7. Other cases

- **call-fails**: [legal-repository-import.add-from-device.r.leaving-while-files-are-sent](../part-6-vault/legal-repository-import/add-from-device.md) · Leaving while files are still being sent (decided).
- **copy**: n/a, an import is never copied.
- **deleted-link**: n/a, the only record it links to is the person choosing the files, who is signed in at that moment; it reads no other record.
- **empty-input**: n/a, the action starts only once at least one file is chosen; closing the computer's chooser with none chosen never starts it.
- **input-while-busy**: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) · A second upload while one runs is a batch of its own (decided).
- **outside**: n/a, the files come from the person's own computer into the app, and nothing is sent out of it here; the checks that call outside programs are legal-repository-import.check.
- **part-done**: n/a, the action writes only imports; a file whose import cannot be made leaves no row, and the others stand on their own.
- **same-time**: [legal-repository-import.add-from-device.x.two-people-upload-one-file](../part-6-vault/legal-repository-import/add-from-device.md). Given Priya and Ravi each have "Alpen MSA.pdf" on their computer. When both upload it in the same second. Then two imports are made, each in its own batch, and each person sees only their own In process row; both files go through the checks; the one added second is named apart as a duplicate by legal-repository-document.add; read back: once both are checked, the list shows two documents for the file.
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the imports are made the moment the files are chosen; how long their checks take is legal-repository-import.check.
- **who-may**: [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).

## 8. Where the screen says something else

- screen.repository-upload-menu.upload-files shows: Upload Files. What really happens: not built yet, so nothing shows today; once built, the computer's own file chooser opens, and the files chosen each become an import (rule [legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import](../part-6-vault/legal-repository-import/add-from-device.md)).
- screen.repository-upload-menu.upload-files shows: Uploading N files. They show as In process until done.. What really happens: not built yet, so nothing shows today; once built, each file is an In process import, shown at the top of the uploader's list only (rule [legal-repository-import.add-from-device.r.the-start-message](../part-6-vault/legal-repository-import/add-from-device.md)).
- screen.repository-upload-menu.upload-files shows: Uploading 1 files. They show as In process until done. (the request's words with N = 1). What really happens: not built yet, so nothing shows today; once built, one file reads in the singular, "Uploading 1 file. It shows as In process until done." (rule [legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file](../part-6-vault/legal-repository-import/add-from-device.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only Legal roles see and use the Repository at all (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-import-leaving-mid-upload](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): A Legal user leaves or reloads the page while some of the files they chose are still being sent from their computer. What happens? If no answer: the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import.
- [q.legal-repository-import-one-file-wording](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): The request words the start message and the progress card "Uploading N files". With one file that reads "Uploading 1 files". How should one file read? If no answer: in the singular: Uploading 1 file. It shows as In process until done.
- [q.legal-repository-import-second-batch-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): While one batch is still being checked, the same person uploads or picks more files. What happens? If no answer: the new files are a batch of their own with their own progress card, and the first batch goes on.

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
