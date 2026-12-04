---
id: chg.2026-12-04.legal-review-row-upload-a-better-copy
kind: change
title: Upload a better copy of an Unreadable review table row is built, and the book's own rows for it are kept
slice: slice.legal-review-row-upload-a-better-copy
status: open
---

# Upload a better copy of an Unreadable review table row is built, and the book's own rows for it are kept

## 1. Why
Atlas LB-1874 (parent LB-1985) builds Upload a better copy on the merged LB-1988 table screen
(`app/src/clavia/reviewTables/ReviewTableScreen.tsx`, `app/src/data/reviewTables.ts`). The book already names the
action, its five decided rules, its dialog's words and the link under an Unreadable row's name, so this is a code
error: the app draws an "Upload a better copy" button with no click handler and holds no write that replaces a
row's file. The book's rows keep their text and the code follows them (d.01 to d.05). The sample store standing in
for the backend is a fact of the build and has no book row (o.01). The one rule of the page that is still unknown
(legal-review-row.upload-a-better-copy.r.two-copies-at-once) is a two-way door with engineering
(q.legal-review-row-two-better-copies) and is not this slice's to decide: nothing here settles it. No stored field,
automation or object changes: the Review Tables backend is hard coded in the app (the ticket's decision).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-row.upload-a-better-copy | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: an Unreadable row says so under its name and offers Upload a better copy, its dialog says the book's sentence with Choose a file (PDF, DOC, DOCX) and Cancel, Cancel changes nothing, and a chosen PDF, DOC or DOCX replaces the row's file and reads every column again; why: t.01, t.02, d.02, d.05 |
| legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: the row's file is replaced, its name, place and assignee kept, legal-review-row.upload-a-better-copy.t.reading said, every column read again, the Unreadable mark cleared once text is read, and legal-review-row.upload-a-better-copy.t.read said; why: t.03, t.08, d.03 |
| legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: only the owner, a Legal Admin or an Edit person sees the link, an archived table shows none, and the call is refused on the server; why: t.05, t.10 |
| legal-review-row.upload-a-better-copy.r.another-type-is-refused | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: a file that is not PDF, DOC or DOCX is refused before upload with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx and the row is left as it was; why: t.04, d.04 |
| legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: a better copy that still gives no text keeps the row Unreadable, with its line and the link under the name; why: t.07 |
| legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document | changed | part-10-review-tables/legal-review-row/upload-a-better-copy.md | target text kept; the code must follow it: a better copy of a Repository or watched-folder document stays in the table only and the Repository document or folder file is not changed; why: t.06 |
| legal-review-row.r.an-unreadable-row-says-so-under-its-name | changed | part-10-review-tables/legal-review-row/00-about.md | target text kept; the code must follow it: every cell of an unreadable row reads Unreadable, and those who may add documents get "No text could be read from this file." under the name with Upload a better copy; why: t.01, d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-row-upload-a-better-copy
why: upload a better copy of an Unreadable review table row is built and the book's own rows for it are kept
decisions: []
added: []
changed: [legal-review-row.upload-a-better-copy, legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text, legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, legal-review-row.upload-a-better-copy.r.another-type-is-refused, legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable, legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document, legal-review-row.r.an-unreadable-row-says-so-under-its-name]
removed: []
```

### part-10-review-tables/legal-review-row/upload-a-better-copy.md, 2. Rules

#### legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text · A better copy replaces the row's file and is read for every column
**When** a person who may add documents picks Upload a better copy on an Unreadable row and chooses a PDF, DOC or DOCX file, **the system shall** replace the row's file with it, keep the row's name, place and assignee, say legal-review-row.upload-a-better-copy.t.reading, read every column for that row (legal-review-reading.start), clear its Unreadable mark once text is read, and say legal-review-row.upload-a-better-copy.t.read.

#### legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads · Only the owner, Edit and Legal Admins upload a better copy
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to upload a better copy, or the table is archived, **then the system shall** show them no Upload a better copy and refuse the call on the server.

#### legal-review-row.upload-a-better-copy.r.another-type-is-refused · A better copy of another type is refused
**If** the file chosen is not PDF, DOC or DOCX, **then the system shall** refuse it before upload with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx and leave the row as it was.

#### legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable · A better copy that still gives no text leaves the row Unreadable
**If** the better copy also gives no text, even with text recognition, **then the system shall** keep the row Unreadable, with the Unreadable line and Upload a better copy under its name.

#### legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document · A better copy of a Repository or watched-folder document stays in the table
**When** the Unreadable row came from the Repository or a watched folder, **the system shall** keep the better copy in the table only, read it from then on, and leave the Repository document or the folder's file as it was; a later new version of the file in a watched folder still counts towards M changed.

### part-10-review-tables/legal-review-row/00-about.md, 9. Always-true rules

#### legal-review-row.r.an-unreadable-row-says-so-under-its-name · An unreadable row says so under its name
**While** no text could be read from a row's file, **the system shall** show Unreadable in every cell of the row, and, for the people who may add documents (legal-review-table.c.may-change-documents), "No text could be read from this file." under the name with Upload a better copy (legal-review-row.upload-a-better-copy).
