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
- **Its own rules:** 5 (4 decided, 1 removed).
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

A file of the batch Not added because it could not be read can be sent again from Upload details,
from the copy the browser still holds while the card shows: legal-repository-import.retry. Choosing
files shows the corner card at once, with no separate message
(legal-repository-import.r.choosing-files-shows-the-card-at-once).

(from [part-6-vault/legal-repository-import/add-from-device.md](../part-6-vault/legal-repository-import/add-from-device.md))

## 2. Rules it follows

#### legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import · Each chosen file becomes one In process import
**When** a Legal user chooses one or more files in the computer's file chooser that "Upload Files" opened, **the system shall** make one import for each file, In process, with source Device upload, the file's own name, the person as the one who started it, and one batch shared by every file of that choice, and shall start legal-repository-import.check for each.
- Status: decided.
- Example legal-repository-import.add-from-device.x.three-files-at-once: Given Priya, a Legal Senior, has the Repository list open. When she picks Upload, then Upload Files, and chooses "Alpen MSA.pdf", "Birch DPA.docx" and "Kestrel NDA.doc". Then the corner card reads "Uploading 3 files", and no message shows; her list shows no row for the three files while they are checked; read back: after she reloads the page, the card is back and the list still shows none of them until each is added.
- Example legal-repository-import.add-from-device.x.two-people-upload-one-file: Given Priya and Ravi each have "Alpen MSA.pdf" on their computer. When both upload it in the same second. Then two imports are made, each in its own batch, and each person sees only their own corner card; neither list shows a row for the file until it is added; both files go through the checks; the one added second is named apart as a duplicate by legal-repository-document.add; read back: once both are checked, two documents are stored for the file, "Alpen MSA" and "Alpen MSA (1)"; each is owned by its uploader and Restricted, so Priya's list shows only hers and Ravi's only his, and Lena, a Legal Admin, sees both (legal-repository-document.r.access-by-source-and-share).

#### legal-repository-import.add-from-device.r.the-start-message · A message says the upload has started
**When** the files are chosen, **the system shall** show the message "Uploading N files. They show as In process until done.", N being the number of files chosen, through the app's one message area.
- Status: removed.

#### legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file · One file reads "Uploading 1 file"
**When** only one file is chosen or picked, **the system shall** title the corner card "Uploading 1 file", or "Importing 1 file from <source>", in the singular, and use the plural for any other number.
- Status: decided.
- Example legal-repository-import.add-from-device.x.one-file-only: Given Ravi has the Repository list open. When he picks Upload Files and chooses only "Orion SOW.pdf". Then the progress card's title reads "Uploading 1 file"; read back: after a reload, the card is back and his list shows no row for the file until it is added.

#### legal-repository-import.add-from-device.r.a-second-upload-while-one-runs · Upload is off while a batch is processing
**While** a batch is processing, **the system shall** turn Upload off for its uploader, for Upload Files, SharePoint and Google Drive alike, until the batch ends, so a second upload cannot start; Upload turns on again when the card reads "Processing completed" or Cancel stops the batch.
- Status: decided.
- Example legal-repository-import.add-from-device.x.a-second-batch: Given Priya's batch of 10 files is at Step 3 of 6. When she tries to upload 2 more files. Then Upload is off, so neither Upload Files nor SharePoint nor Google Drive can be picked; read back: once her card reads "Processing completed", Upload is on again.

#### legal-repository-import.add-from-device.r.leaving-while-files-are-sent · Leaving while files are still being sent
**If** the person leaves or reloads the page while some chosen files are still being sent from their computer, **then the system shall** first warn them in the browser; if they leave, the files already sent go on through the checks, as processing carries on when the person leaves the Repository (legal-repository-import.r.the-card-shows-on-the-list-only), and the files not yet sent are dropped with no import.
- Status: decided.
- Example legal-repository-import.add-from-device.x.leaves-at-file-six-of-ten: Given Priya chose 10 large files, and 5 have been sent from her computer. When she closes the tab and confirms the browser's warning. Then the 5 files already sent go on through the checks; the other 5 make no import and leave nothing.

## 3. What happens to linked things

### Links this action changes

- **legal-repository-import.l.started-by** (legal-repository-import → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The person who chose the files is not changed; each new import names them, so only they see its progress, on their corner card and in Upload details; no one sees a row for it until it is added.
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
- **input-while-busy**: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) · Upload is off while a batch is processing (decided).
- **outside**: n/a, the files come from the person's own computer into the app, and nothing is sent out of it here; the checks that call outside programs are legal-repository-import.check.
- **part-done**: n/a, the action writes only imports; a file whose import cannot be made leaves no row, and the others stand on their own.
- **same-time**: [legal-repository-import.add-from-device.x.two-people-upload-one-file](../part-6-vault/legal-repository-import/add-from-device.md). Given Priya and Ravi each have "Alpen MSA.pdf" on their computer. When both upload it in the same second. Then two imports are made, each in its own batch, and each person sees only their own corner card; neither list shows a row for the file until it is added; both files go through the checks; the one added second is named apart as a duplicate by legal-repository-document.add; read back: once both are checked, two documents are stored for the file, "Alpen MSA" and "Alpen MSA (1)"; each is owned by its uploader and Restricted, so Priya's list shows only hers and Ravi's only his, and Lena, a Legal Admin, sees both (legal-repository-document.r.access-by-source-and-share).
- **server-check**: [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- **time**: n/a, the imports are made the moment the files are chosen; how long their checks take is legal-repository-import.check.
- **who-may**: [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only people on the Legal side see and use the Repository at all (decided).

## 8. Where the screen says something else

- screen.repository-upload-menu.upload-files shows: Upload Files. What really happens: not built yet, so nothing shows today; once built, the computer's own file chooser opens, and the files chosen each become an import (rule [legal-repository-import.add-from-device.r.each-chosen-file-becomes-an-import](../part-6-vault/legal-repository-import/add-from-device.md)).
- screen.repository-upload-menu.upload-files shows: Uploading 1 file, the corner card's title. What really happens: one file reads in the singular; any other number in the plural (rule [legal-repository-import.add-from-device.r.one-file-reads-uploading-1-file](../part-6-vault/legal-repository-import/add-from-device.md)).

## 9. Rules on other pages that decide part of this

- [legal-repository-document.r.every-call-is-checked-at-the-server](../part-6-vault/legal-repository-document/00-about.md) · Every Repository read and write checks the role at the server (decided; answered: q.legal-repository-document-reads-are-gated).
- [legal-repository-document.r.only-legal-roles-use-the-repository](../part-6-vault/legal-repository-document/00-about.md) · Only people on the Legal side see and use the Repository at all (decided).

## 10. Open questions on the way

- [q.legal-repository-document-reads-are-gated](../part-6-vault/legal-repository-document/00-about.md) (one-way door, answered): How is "Legal roles only" enforced at the server for documents, custom fields and imports? If no answer: wait.
- [q.legal-repository-import-leaving-mid-upload](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): A Legal user leaves or reloads the page while some of the files they chose are still being sent from their computer. What happens? If no answer: the browser warns first, files already sent go on through the checks, and files not yet sent are dropped with no import.
- [q.legal-repository-import-one-file-wording](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): The request words the start message and the progress card "Uploading N files". With one file that reads "Uploading 1 files". How should one file read? If no answer: in the singular: Uploading 1 file. It shows as In process until done.
- [q.legal-repository-import-second-batch-while-one-runs](../part-6-vault/legal-repository-import/add-from-device.md) (two-way door, answered): While one batch is still being checked, the same person uploads or picks more files. What happens? If no answer: the new files are a batch of their own with their own progress card, and the first batch goes on.

See also: [the legal-repository-import page](../part-6-vault/legal-repository-import/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
