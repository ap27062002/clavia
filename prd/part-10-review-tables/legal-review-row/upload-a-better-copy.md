---
id: legal-review-row.upload-a-better-copy
kind: action
thing: legal-review-row
verb: update
title: Upload a better copy of a review table document Clavia could not read
feature: feat.review-table-documents.scope.unreadable
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-better-copy-dialog.choose-file]
started_by: []
touches: [legal-review-row.l.table, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.unreadable]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Upload a better copy of a review table document Clavia could not read

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-upload-a-better-copy.md](../../answers/legal-review-row-upload-a-better-copy.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A row whose file gave no text, even with text recognition, reads Unreadable in every cell. Those who
may add documents get a line under its name with an Upload a better copy link
(legal-review-row.r.an-unreadable-row-says-so-under-its-name). Upload a better copy opens a
dialog; on a chosen PDF, DOC or DOCX file the row's file is replaced and Clavia reads every column for
that row again. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text · A better copy replaces the row's file and is read for every column
**When** a person who may add documents picks Upload a better copy on an Unreadable row and chooses a PDF, DOC or DOCX file, **the system shall** replace the row's file with it, keep the row's name, place and assignee, say legal-review-row.upload-a-better-copy.t.reading, read every column for that row (legal-review-reading.start), clear its Unreadable mark once text is read, and say legal-review-row.upload-a-better-copy.t.read.

```rule
id: legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.unreadable, legal-review-row.f.assignee, legal-review-row.f.name, legal-review-reading.start]
cases: []
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy, legal-review-row.upload-a-better-copy.x.while-a-rerun-reads]
sources:
  - pm:request-2026-11-30-review-tables.md "has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again."
  - pm:request-2026-11-30-review-tables.md "read. Its answers are in the table."
```

The row's new answers are Not yet verified, like any new reading. Cancel closes the dialog and changes
nothing.

#### legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads · Only the owner, Edit and Legal Admins upload a better copy
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to upload a better copy, or the table is archived, **then the system shall** show them no Upload a better copy and refuse the call on the server.

```rule
id: legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner, legal-review-row.f.unreadable]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.upload-a-better-copy.x.nina-sees-no-link, legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy]
sources:
  - pm:request-2026-11-30-review-tables.md "Under the name, for owner, Edit and Legal Admin:"
```

#### legal-review-row.upload-a-better-copy.r.another-type-is-refused · A better copy of another type is refused
**If** the file chosen is not PDF, DOC or DOCX, **then the system shall** refuse it before upload with legal-review-row.add-from-the-computer.t.only-pdf-doc-and-docx and leave the row as it was.

```rule
id: legal-review-row.upload-a-better-copy.r.another-type-is-refused
ears: unwanted
uses: [legal-review-row.f.file-kind]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
questions: []
examples: [legal-review-row.upload-a-better-copy.x.a-photo-is-refused, legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy]
sources:
  - pm:request-2026-11-30-review-tables.md "with **Choose a file** (PDF, DOC, DOCX) and **Cancel**."
```

#### legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable · A better copy that still gives no text leaves the row Unreadable
**If** the better copy also gives no text, even with text recognition, **then the system shall** keep the row Unreadable, with the Unreadable line and Upload a better copy under its name.

```rule
id: legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable
ears: unwanted
uses: [legal-review-row.f.unreadable, legal-review-row.f.file]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.upload-a-better-copy.x.still-blank]
sources:
  - pm:request-2026-11-30-review-tables.md "A file that still gives no text becomes a row marked **Unreadable** (13.7)."
```

#### legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document · A better copy of a Repository or watched-folder document stays in the table
**When** the Unreadable row came from the Repository or a watched folder, **the system shall** keep the better copy in the table only, read it from then on, and leave the Repository document or the folder's file as it was; a later new version of the file in a watched folder still counts towards M changed.

```rule
id: legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document
ears: event
uses: [legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.watched-folder, legal-review-row.f.file]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-11-30.a-better-copy-stays-in-the-table
questions: []
examples: [legal-review-row.upload-a-better-copy.x.a-repository-scan]
sources:
  - pm:request-2026-11-30-review-tables.md "Table only (Rec.)"
  - pm:request-2026-11-30-review-tables.md "Files added from the computer, SharePoint or Google Drive stay **in the table only**; they never go into the Repository."
```

#### legal-review-row.upload-a-better-copy.r.two-copies-at-once · Two better copies at once: the later is read
**When** two people upload a better copy of one row at once, **the system shall** keep the later copy as the row's file and read it, and show both people the row as it ends.

```rule
id: legal-review-row.upload-a-better-copy.r.two-copies-at-once
ears: event
uses: [legal-review-row.f.file, legal-review-table.r.changes-by-others-show-live]
cases: [same-time, changed-while-open]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-row-two-better-copies]
examples: [legal-review-row.upload-a-better-copy.x.grace-and-matt-both-upload]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
```

## 3. Examples

```example
id: legal-review-row.upload-a-better-copy.x.grace-uploads-a-clear-copy
rules: [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text, legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads, legal-review-row.upload-a-better-copy.r.another-type-is-refused]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - row "Faxed amendment.pdf" is Unreadable in every cell and assigned to Nina
when: Grace picks Upload a better copy, reads "Faxed amendment.pdf has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again.", picks Choose a file and chooses "Amendment 2 clean.docx"
then:
  - "Reading Amendment 2 clean.docx…" shows, then "Faxed amendment.pdf read. Its answers are in the table."
  - the row keeps its name and place and is still Nina's; its cells hold answers, Not yet verified, and the Unreadable line is gone
  - read back: Nina reopens the table and the row's answers are there for her to review
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.nina-sees-no-link
rules: [legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads]
case: who-may
states: []
given:
  - row "Faxed amendment.pdf" is Unreadable and Nina's; she has Review
when: she looks under its name, and a better copy is sent in her name
then:
  - she sees no "No text could be read from this file." line and no Upload a better copy
  - the server refuses the call; the row stays Unreadable
  - read back: Grace reopens the table and the row is still Unreadable
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.a-photo-is-refused
rules: [legal-review-row.upload-a-better-copy.r.another-type-is-refused]
case: bad-input
states: []
given:
  - Matt has the better copy dialog open on an Unreadable row
when: he chooses "page1.png"
then:
  - "Only PDF, DOC and DOCX files can be added." shows and the file is not uploaded
  - read back: the row is still Unreadable when Grace reopens the table
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.still-blank
rules: [legal-review-row.upload-a-better-copy.r.a-copy-still-with-no-text-stays-unreadable]
case: n/a: a second unreadable file
states: []
given:
  - Grace uploads a better copy that is another blank scan
when: its reading ends
then:
  - every cell still reads Unreadable, and the line and Upload a better copy are still under the name
  - read back: Matt reopens the table and sees the same
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.a-repository-scan
rules: [legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document]
case: n/a: a Repository row
states: []
given:
  - the Unreadable row "Old lease.pdf" came from the Repository
when: Grace uploads a better copy, "Old lease typed.docx"
then:
  - the row reads the typed copy from then on; the Repository's "Old lease.pdf" is not changed
  - read back: Grace opens the Repository and "Old lease.pdf" is as it was; the table's row has answers
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.grace-and-matt-both-upload
rules: [legal-review-row.upload-a-better-copy.r.two-copies-at-once]
case: same-time
states: []
given:
  - Grace and Matt both have the better copy dialog open on the same Unreadable row
when: Grace chooses one file and, a moment later, Matt chooses another
then:
  - Matt's file is the row's file and is read; both see the row's answers as they land
  - read back: Nina reopens the table and the row's answers come from Matt's file
proof: none
```

```example
id: legal-review-row.upload-a-better-copy.x.while-a-rerun-reads
rules: [legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - a re-run of Notice period is reading
when: Grace uploads a better copy of an Unreadable row
then:
  - "Reading <file>…" shows and the row's reading waits for the re-run to end
  - read back: once both end, Grace reopens the table and the row has every column filled
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.upload-a-better-copy~legal-review-row.l.table | legal-review-row.l.table | keep | the table keeps its rows and columns; only this row's file and answers change | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | decided | see legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |
| legal-review-row.upload-a-better-copy~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading already running or waiting goes on; the row's new reading waits behind it | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | decided | see legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.upload-a-better-copy~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | the row stays its assignee's; they get its answers to review once read | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | decided | see legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.upload-a-better-copy.k.same-time | same-time | legal-review-row.upload-a-better-copy.r.two-copies-at-once |
| legal-review-row.upload-a-better-copy.k.copy | copy | n/a: a duplicate reads its rows' files again from the start (legal-review-table.duplicate) |
| legal-review-row.upload-a-better-copy.k.outside | outside | n/a: the upload sends nothing out; the reading it starts calls the model (legal-review-reading.start) |
| legal-review-row.upload-a-better-copy.k.who-may | who-may | legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads |
| legal-review-row.upload-a-better-copy.k.server-check | server-check | legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads |
| legal-review-row.upload-a-better-copy.k.time | time | n/a: the file is replaced when chosen and read in turn; no timer or date changes it |
| legal-review-row.upload-a-better-copy.k.changed-while-open | changed-while-open | legal-review-row.upload-a-better-copy.r.two-copies-at-once |
| legal-review-row.upload-a-better-copy.k.empty-input | empty-input | n/a: Choose a file with no file picked, or Cancel, changes nothing |
| legal-review-row.upload-a-better-copy.k.bad-input | bad-input | legal-review-row.upload-a-better-copy.r.another-type-is-refused |
| legal-review-row.upload-a-better-copy.k.deleted-link | deleted-link | legal-review-row.remove.r.a-row-removed-while-someone-works-on-it |
| legal-review-row.upload-a-better-copy.k.read-cap | read-cap | n/a: it reads the one row's new file, and the table's columns to read it for, at most 100 (legal-review-table.r.at-most-100-columns) |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.upload-a-better-copy.t.dialog | screen.review-better-copy-dialog.choose-file | <file> has no text Clavia can read. Upload a PDF or Word copy and Clavia reads it again. Choose a file (PDF, DOC, DOCX) · Cancel | a chosen PDF, DOC or DOCX replaces the row's file, and every column is read again for that row; Cancel changes nothing | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | n/a: no code yet |
| legal-review-row.upload-a-better-copy.t.reading | screen.review-better-copy-dialog.choose-file | Reading <file>… | the row's file has been replaced and its reading has started, or waits behind a reading already running | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | n/a: no code yet |
| legal-review-row.upload-a-better-copy.t.read | screen.review-better-copy-dialog.choose-file | <name> read. Its answers are in the table. | every column of the row is read from the new copy; its answers are Not yet verified; <name> is the row's name, which does not change | legal-review-row.upload-a-better-copy.r.upload-better-copy-file-no-text | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-better-copy-of-a-repository-or-folder-document
blocks: [legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document]
ask: An Unreadable row that came from the Repository or a watched folder gets a better copy. Where does the copy go, and what does the row read afterwards?
options: [the copy stays in the table only and the row reads it from then on; the Repository document or folder file is not changed, and a later new version in the folder still counts as M changed | the copy also replaces the file in the Repository or the folder]
recommended: the copy stays in the table only and the row reads it from then on; the Repository document or folder file is not changed, and a later new version in the folder still counts as M changed
default_if_no_answer: wait
door: one-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Table only (Rec.)": Hitansh Chandra, 2026-11-30, the recommended option; the copy stays in the table only and the row reads it from then on; the Repository document or folder file is not changed, and a later new version in the folder still counts as M changed. Carried by dec.2026-11-30.a-better-copy-stays-in-the-table
```

```question
id: q.legal-review-row-two-better-copies
blocks: [legal-review-row.upload-a-better-copy.r.two-copies-at-once]
ask: Two people upload a better copy of the same row at nearly the same time. Which file does the row keep?
options: [the later upload: it replaces the row's file and is read; the earlier reading is dropped | the first: the later upload is refused while the row is being read]
recommended: the later upload: it replaces the row's file and is read; the earlier reading is dropped
default_if_no_answer: the later upload: it replaces the row's file and is read; the earlier reading is dropped
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
