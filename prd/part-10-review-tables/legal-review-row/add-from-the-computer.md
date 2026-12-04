---
id: legal-review-row.add-from-the-computer
kind: action
thing: legal-review-row
verb: domain
title: Pick or drop files, or a folder, from the computer to add to a review table
feature: feat.review-table-documents.scope.pickers
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-add-files-menu.upload-files, screen.review-add-files-menu.upload-folder, screen.review-table.drop-files]
started_by: [legal-review-table.start-from-sent-documents]
touches: []
writes_fields: [legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.add.r.upload-files-computer-own-file-chooser -> legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser, legal-review-row.add.r.pdf-doc-docx-only-anything-else -> legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else, legal-review-row.add.r.a-mixed-pick-adds-the-rest -> legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest, legal-review-row.add.r.files-added-computer-sharepoint-google-drive -> legal-review-row.add-from-the-computer.r.files-added-computer-sharepoint-google-drive, legal-review-row.add.r.files-stay-in-the-table-only -> legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only, legal-review-row.add.x.a-txt-is-refused -> legal-review-row.add-from-the-computer.x.a-txt-is-refused, legal-review-row.add.x.tom-cannot-open-it -> legal-review-row.add-from-the-computer.x.tom-cannot-open-it, legal-review-row.add.k.bad-input -> legal-review-row.add-from-the-computer.k.bad-input, legal-review-row.add.t.only-pdf-doc-and-docx -> legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx]
---

# Pick or drop files, or a folder, from the computer to add to a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-from-the-computer.md](../../answers/legal-review-row-add-from-the-computer.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add for files that come from
the person's computer: Upload files in the Add files menu, which opens the computer's own file chooser, Upload
folder, which opens its folder chooser (since dec.2026-12-02.add-files-has-seven-ways), files dragged onto the table, and the files sent in the chat that start a table
(legal-review-table.start-from-sent-documents). Only PDF, DOC and DOCX are taken; another type is refused before
upload. A file added this way stays in the table only and never goes into the Repository. The files become rows at
the end of the table and are read for every column as legal-review-row.add-as-rows says. Nothing of it is built (`ours: no-code-yet`). The
removed page legal-review-row.add keeps what the whole page said.

## 2. Rules

#### legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser · Upload files opens the computer's own file chooser
**When** a person who may add documents picks Upload files, or drags files onto the table, **the system shall** take several files at once from the computer's own file chooser or the drop, offering PDF, DOC and DOCX only in the chooser.

```rule
id: legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-row.f.file, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "the computer's own file chooser, several files at once. Accepts PDF, DOC and DOCX. Files can also be dragged onto the table."
```

#### legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else · Another type is refused before upload
**If** a person picks or drops a file that is not PDF, DOC or DOCX, **then the system shall** refuse that file before it is uploaded and say legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx.

```rule
id: legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else
ears: unwanted
uses: [legal-review-row.f.file-kind]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-computer.x.a-txt-is-refused, legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "PDF, DOC and DOCX only. Anything else is refused before upload:"
  - pm:request-2026-11-30-review-tables.md "(TXT and images are not accepted.)"
```

The check is made on the screen before upload, and again on the server, which takes only these three
kinds (legal-review-row.add-as-rows.r.only-pdf-doc-and-docx).

#### legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest · A pick that mixes types adds the PDF, DOC and DOCX files
**If** one pick or drop holds PDF, DOC or DOCX files and files of other types, **then the system shall** add the PDF, DOC and DOCX files as rows and refuse the others with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx.

```rule
id: legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest
ears: unwanted
uses: [legal-review-row.f.file-kind]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-computer.x.a-txt-is-refused]
sources:
  - pm:request-2026-11-30-review-tables.md "Anything else is refused before upload"
  - pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)"
```

#### legal-review-row.add-from-the-computer.r.files-added-computer-sharepoint-google-drive · An added file never goes into the Repository
**When** a file is added from the computer, SharePoint or Google Drive, **the system shall** never put it into the Repository: it is not in the Repository's list, search or picker afterwards.

```rule
id: legal-review-row.add-from-the-computer.r.files-added-computer-sharepoint-google-drive
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository."
```

#### legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only · An added file is opened only through its table
**While** a file added from the computer, SharePoint or Google Drive is a row, **the system shall** let it be opened only through its table, by the people who may open that row's document (legal-review-table.c.may-open-the-document), and keep it only as long as the row.

```rule
id: legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only
ears: state
uses: [legal-review-table.c.may-open-the-document]
cases: [who-may]
states: []
status: decided
decision: dec.2026-11-30.files-added-to-a-table-stay-in-the-table
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three, legal-review-row.add-from-the-computer.x.tom-cannot-open-it]
sources:
  - pm:request-2026-11-30-review-tables.md "C4 Uploaded/SharePoint/Drive files stay in the table only; never added to the Repository."
```

The table's own copy lives in the app's file storage and is erased with the row or the table
(dec.2026-12-03.a-review-tables-outside-files-are-its-own-copy; legal-review-row.keep.until-removed).

#### legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser · Upload folder takes a folder from the computer
**When** a person who may add documents picks Upload folder under Add files, **the system shall** open the computer's own folder chooser and take the picked folder's documents as one add, as Upload files takes files, and watch nothing for them (legal-review-watched-folder.r.hand-picked-files-uploads-computer-documents).

```rule
id: legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser
ears: event
uses: [legal-review-table.c.may-change-documents, legal-review-row.f.file, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-12-02.add-files-has-seven-ways
questions: []
examples: [legal-review-row.add-from-the-computer.x.grace-uploads-a-folder]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-11-30-review-tables.md "Hand-picked files, uploads from the computer and documents from the Repository are not watched."
```

#### legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds · Which files of an uploaded folder become rows
**When** a folder is picked with Upload folder, **the system shall** make rows of the PDF, DOC and DOCX files directly in the folder, leave out its subfolders and every other file, and say how many it left out.

```rule
id: legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds
ears: event
uses: [legal-review-row.f.file-kind]
cases: [bad-input, empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-from-the-computer.x.grace-uploads-a-folder]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "**Add files** has Upload files, Upload folder, Add from Repository, SharePoint, Google Drive, OneDrive and Dropbox. Each of the last four opens its own picker."
  - pm:request-2026-12-02-review-tables-new-design.md "the PDF, DOC and DOCX files directly in the folder. Others are left out and counted."
```

## 3. Examples

```example
id: legal-review-row.add-from-the-computer.x.a-txt-is-refused
rules: [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else, legal-review-row.add-as-rows.r.only-pdf-doc-and-docx, legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest]
case: bad-input
states: []
given:
  - Matt has Edit on "Supplier renewals"
when: he drops "notes.txt", "scan.jpg" and "Acme NDA.pdf" on the table
then:
  - "Only PDF, DOC and DOCX files can be added." shows, and the TXT and JPG are not uploaded
  - "Acme NDA.pdf" becomes a row
  - read back: Grace reopens the table and has one new row, Acme NDA.pdf
proof: none
```

```example
id: legal-review-row.add-from-the-computer.x.tom-cannot-open-it
rules: [legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only]
case: who-may
states: []
given:
  - Grace uploaded "Kestrel MSA.docx" to "Supplier renewals"; Tom has View and Priya, Non-legal, is on no table
when: Tom clicks the row's name, and Priya searches the Repository for Kestrel
then:
  - Tom's click opens no document view
  - Priya finds nothing: the file is in no Repository list
  - read back: Grace clicks the name and the document view opens at that row
proof: none
```

```example
id: legal-review-row.add-from-the-computer.x.grace-uploads-a-folder
rules: [legal-review-row.add-from-the-computer.r.upload-folder-opens-the-folder-chooser, legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds]
case: happy path
states: []
given:
  - Grace owns "Supplier renewals", 30 rows; her computer's folder "Vendor NDAs" holds 5 PDFs, 1 XLSX and a subfolder "Old" with 2 PDFs
when: she picks Add files › Upload folder and chooses "Vendor NDAs"
then:
  - rows 31 to 35 are made from the 5 PDFs, and she is told 1 file was left out
  - nothing is watched for the folder
  - read back: Matt opens the table and has the 5 new rows, and the list's Source column for the table names Uploaded
proof: none
```

## 4. Ripple
None: picking files writes no link of its own; the row's links are written by legal-review-row.add-as-rows (its ripple rows).

## 5. People part way through
None: people's assigned rows stay theirs, and the new rows are nobody's until assigned, as legal-review-row.add-as-rows says (its part-way row on legal-review-row.s.assigned).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-from-the-computer.k.bad-input | bad-input | legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else |
| legal-review-row.add-from-the-computer.k.same-time | same-time | legal-review-row.add-as-rows.r.two-adds-at-once-both-land |
| legal-review-row.add-from-the-computer.k.outside | outside | n/a: the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start) |
| legal-review-row.add-from-the-computer.k.who-may | who-may | legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents |
| legal-review-row.add-from-the-computer.k.server-check | server-check | legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents |
| legal-review-row.add-from-the-computer.k.time | time | n/a: the rows are made when the files are sent; no timer or date changes them |
| legal-review-row.add-from-the-computer.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-the-computer.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-from-the-computer.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-from-the-computer.k.lost-answer | lost-answer | legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once |
| legal-review-row.add-from-the-computer.k.input-while-busy | input-while-busy | legal-review-row.add-as-rows.x.a-reading-is-running |
| legal-review-row.add-from-the-computer.k.copy | copy | n/a: a row is copied only by legal-review-table.duplicate, which adds its rows through legal-review-row.add-as-rows |
| legal-review-row.add-from-the-computer.k.empty-input | empty-input | n/a: with no file picked or dropped there is nothing to add; the chooser is the computer's own (legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser); a folder with no PDF, DOC or DOCX is said as legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds decides |
| legal-review-row.add-from-the-computer.k.deleted-link | deleted-link | legal-review-table.r.losing-access-closes-the-table-with-its-message |
| legal-review-row.add-from-the-computer.k.read-cap | read-cap | n/a: the add reads only the files picked, at most 10,000 (legal-review-table.r.at-most-10000-documents) |
| legal-review-row.add-from-the-computer.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx | screen.review-table.drop-files | Only PDF, DOC and DOCX files can be added. | the other files were not uploaded and make no row; PDF, DOC and DOCX files of the same pick are added | legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-add-a-mixed-pick
blocks: [legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest]
ask: One pick or drop holds PDF, DOC or DOCX files and files of other types. Are the PDF, DOC and DOCX files still added?
options: [yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added. | no: the whole pick is refused until only allowed files are picked]
recommended: yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added.
default_if_no_answer: yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added.
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Same as Home (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 14 of the open-question groups, given for every question of the group (owner rule: the PDF, DOC and DOCX files are taken and the rest left out and counted, in the N weren't added words; when none can be a row nothing is made and Clavia asks for PDF, DOC or DOCX; other types never count as new in a folder); for this question it means the recommended option: yes: they are added, and the others are refused with Only PDF, DOC and DOCX files can be added., carried into legal-review-row.add-from-the-computer.r.a-mixed-pick-adds-the-rest
```

```question
id: q.legal-review-row-upload-folder-what-it-takes
blocks: [legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds]
ask: Upload folder takes a folder from the computer. Which of its files become rows, and what is the person told about the rest?
options: [as a folder picked in SharePoint or Google Drive: the PDF, DOC and DOCX files directly in it become rows; files of other types and files in subfolders are left out, and the person is told how many were left out; a folder with none says No PDF, DOC or DOCX files in this folder. and adds nothing | every PDF, DOC and DOCX in the folder and all its subfolders becomes a row; other types are left out and counted]
recommended: as a folder picked in SharePoint or Google Drive: the PDF, DOC and DOCX files directly in it become rows; files of other types and files in subfolders are left out, and the person is told how many were left out; a folder with none says No PDF, DOC or DOCX files in this folder. and adds nothing
default_if_no_answer: as a folder picked in SharePoint or Google Drive: the PDF, DOC and DOCX files directly in it become rows; files of other types and files in subfolders are left out, and the person is told how many were left out; a folder with none says No PDF, DOC or DOCX files in this folder. and adds nothing
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-12-02-review-tables-new-design.md "the PDF, DOC and DOCX files directly in the folder. Others are left out and counted.": Hitansh Chandra, 2026-12-02, on a question card (round 2 of the 2 Dec request); the recommended option, carried into legal-review-row.add-from-the-computer.r.what-an-uploaded-folder-holds
```
