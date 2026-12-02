---
id: legal-review-row.add-as-rows
kind: action
thing: legal-review-row
verb: create
title: Make rows of the documents added to a review table, and read them
feature: feat.review-table-documents.scope.after-picking
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-create-page.send]
started_by: [legal-review-table.duplicate]
touches: [legal-review-row.l.table, legal-review-row.l.repository-document, legal-review-reading.l.rows]
writes_fields: [legal-review-row.f.table, legal-review-row.f.name, legal-review-row.f.file, legal-review-row.f.file-kind, legal-review-row.f.source, legal-review-row.f.repository-document, legal-review-row.f.position, legal-review-table.f.sources]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-repository-document, legal-review-column]
ours: no-code-yet
status: draft
old_ids: [legal-review-row.add.r.owner-edit-and-legal-admins-add-documents -> legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents, legal-review-row.add.r.documents-become-rows-end-table -> legal-review-row.add-as-rows.r.documents-become-rows-end-table, legal-review-row.add.r.message-added-documents-filling-every-column -> legal-review-row.add-as-rows.r.message-added-documents-filling-every-column, legal-review-row.add.r.every-existing-column-read-new-rows -> legal-review-row.add-as-rows.r.every-existing-column-read-new-rows, legal-review-row.add.r.done-rows-added-read -> legal-review-row.add-as-rows.r.done-rows-added-read, legal-review-row.add.r.new-rows-start-not-yet-verified -> legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified, legal-review-row.add.r.only-pdf-doc-and-docx -> legal-review-row.add-as-rows.r.only-pdf-doc-and-docx, legal-review-row.add.r.scanned-pdf-read-text-recognition -> legal-review-row.add-as-rows.r.scanned-pdf-read-text-recognition, legal-review-row.add.r.a-scan-is-read-with-text-recognition -> legal-review-row.add-as-rows.r.a-scan-is-read-with-text-recognition, legal-review-row.add.r.file-still-gives-no-text-becomes -> legal-review-row.add-as-rows.r.file-still-gives-no-text-becomes, legal-review-row.add.r.file-simply-added-again-own-row -> legal-review-row.add-as-rows.r.file-simply-added-again-own-row, legal-review-row.add.r.the-same-file-twice-is-added-again -> legal-review-row.add-as-rows.r.the-same-file-twice-is-added-again, legal-review-row.add.r.a-lost-answer-looks-again-once -> legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once, legal-review-row.add.r.two-adds-at-once-both-land -> legal-review-row.add-as-rows.r.two-adds-at-once-both-land, legal-review-row.add.x.grace-uploads-three -> legal-review-row.add-as-rows.x.grace-uploads-three, legal-review-row.add.x.nina-has-no-add-files -> legal-review-row.add-as-rows.x.nina-has-no-add-files, legal-review-row.add.x.a-scan-and-a-photo -> legal-review-row.add-as-rows.x.a-scan-and-a-photo, legal-review-row.add.x.the-msa-twice -> legal-review-row.add-as-rows.x.the-msa-twice, legal-review-row.add.x.a-reading-is-running -> legal-review-row.add-as-rows.x.a-reading-is-running, legal-review-row.add.x.nina-keeps-her-rows -> legal-review-row.add-as-rows.x.nina-keeps-her-rows, legal-review-row.add.x.the-answer-is-lost -> legal-review-row.add-as-rows.x.the-answer-is-lost, legal-review-row.add.x.grace-and-matt-add-at-once -> legal-review-row.add-as-rows.x.grace-and-matt-add-at-once, legal-review-row.add~legal-review-row.l.table -> legal-review-row.add-as-rows~legal-review-row.l.table, legal-review-row.add~legal-review-reading.l.rows -> legal-review-row.add-as-rows~legal-review-reading.l.rows, legal-review-row.add~legal-review-row.s.assigned -> legal-review-row.add-as-rows~legal-review-row.s.assigned, legal-review-row.add.k.same-time -> legal-review-row.add-as-rows.k.same-time, legal-review-row.add.k.copy -> legal-review-row.add-as-rows.k.copy, legal-review-row.add.k.outside -> legal-review-row.add-as-rows.k.outside, legal-review-row.add.k.who-may -> legal-review-row.add-as-rows.k.who-may, legal-review-row.add.k.server-check -> legal-review-row.add-as-rows.k.server-check, legal-review-row.add.k.time -> legal-review-row.add-as-rows.k.time, legal-review-row.add.k.too-many -> legal-review-row.add-as-rows.k.too-many, legal-review-row.add.k.numeric-range -> legal-review-row.add-as-rows.k.numeric-range, legal-review-row.add.k.read-cap -> legal-review-row.add-as-rows.k.read-cap, legal-review-row.add.k.lands-where -> legal-review-row.add-as-rows.k.lands-where, legal-review-row.add.k.lost-answer -> legal-review-row.add-as-rows.k.lost-answer, legal-review-row.add.k.input-while-busy -> legal-review-row.add-as-rows.k.input-while-busy, legal-review-row.add.t.added-n-documents -> legal-review-row.add-as-rows.t.added-n-documents, legal-review-row.add.t.rows-added-and-read -> legal-review-row.add-as-rows.t.rows-added-and-read]
---

# Make rows of the documents added to a review table, and read them

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-row-add-as-rows.md](../../answers/legal-review-row-add-as-rows.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add that every add shares: the
documents become one row each at the end of the table, every column the table already has is read for the new
rows only (legal-review-reading.start), and new rows start Not yet verified with no assignee. Only the owner, an
Edit person or a Legal Admin adds documents, and only PDF, DOC and DOCX become rows. A duplicate adds its rows
through this action (legal-review-table.duplicate), and so does Send on the Create page. Files from the computer
are legal-review-row.add-from-the-computer; documents from the Repository are legal-review-row.add-from-the-repository. SharePoint and Google Drive picks are
legal-review-row.add-from-a-folder-service. Nothing of it is built (`ours: no-code-yet`). The removed page
legal-review-row.add keeps what the whole page said.

## 2. Rules

#### legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents · Only the owner, Edit and Legal Admins add documents
**If** someone who is not the table's owner, a Legal Admin or an Edit person tries to add documents, or the table is archived, **then the system shall** show them no Add files, no drop target and no Add from Repository, and refuse the call on the server.

```rule
id: legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents
ears: unwanted
uses: [legal-review-table.c.may-change-documents, legal-review-table.c.is-read-only, legal-review-table.f.people, legal-review-table.f.owner]
cases: [who-may, server-check]
states: [legal-review-table.s.active]
status: decided
decision: dec.2026-11-30.review-table-roles
questions: []
examples: [legal-review-row.add-as-rows.x.nina-has-no-add-files, legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "Owner, Edit and Legal Admin. **Add files** opens a menu: **Upload files**, **Repository**, **SharePoint**, **Google Drive**."
  - pm:request-2026-11-30-review-tables.md "and the server checks every action."
```

The server's refusal is legal-review-table.r.the-server-checks-every-action; an archived table is read
only (legal-review-table.c.is-read-only).

#### legal-review-row.add-as-rows.r.documents-become-rows-end-table · The documents become rows at the end of the table
**When** documents are added, **the system shall** make one row for each at the end of the table, in the order they were picked, after every row already there, named from the file's name or the Repository document's name.

```rule
id: legal-review-row.add-as-rows.r.documents-become-rows-end-table
ears: event
uses: [legal-review-row.f.position, legal-review-row.f.name, legal-review-row.f.table, legal-review-row.f.source]
cases: [lands-where]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "1. The documents become rows at the end of the table."
```

A row's place is fixed after the add (legal-review-row.f.position); a person's own sort only changes
their view (legal-review-view.sort).

#### legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources · A way that brings in its first row joins the table's sources
**When** an add brings rows in by a way the table's sources do not list yet (kind.legal-review-source), **the system shall** add that way at the end of legal-review-table.f.sources, once, and leave the list as it is when the way is already there.

```rule
id: legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources
ears: event
uses: [legal-review-table.f.sources, legal-review-row.f.source]
cases: []
states: []
status: decided
decision: dec.2026-12-02.the-ways-in-are-kept-on-the-table
questions: []
examples: [legal-review-row.add-as-rows.x.sharepoint-joins-the-sources]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "stored on the table. A way is added at the end the first time it brings a row in, and stays listed even when its rows are all removed. A duplicate copies the list."
```

#### legal-review-row.add-as-rows.r.message-added-documents-filling-every-column · The add says how many documents were added
**When** the rows are made, **the system shall** say legal-review-row.add-as-rows.t.added-n-documents, where N is the number of rows added.

```rule
id: legal-review-row.add-as-rows.r.message-added-documents-filling-every-column
ears: event
uses: [legal-review-row.f.table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "Added N documents. I’m filling in every column for them now."
```

The message shows in the one message area (legal-review-table.r.messages-appear-as-in-intake) and has no
Undo; Remove from table takes rows out (legal-review-row.remove).

#### legal-review-row.add-as-rows.r.every-existing-column-read-new-rows · Every existing column is read for the new rows only
**When** rows are added to a table that has columns, **the system shall** start one reading of every column for the new rows only (legal-review-reading.start), show their cells as being read, and leave every answer already in the table as it is.

```rule
id: legal-review-row.add-as-rows.r.every-existing-column-read-new-rows
ears: event
uses: [legal-review-reading.start, legal-review-reading.f.rows, legal-review-reading.f.columns, legal-review-answer.f.value]
cases: [in-progress]
states: [legal-review-reading.s.waiting, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three, legal-review-row.add-as-rows.x.a-reading-is-running]
sources:
  - pm:request-2026-11-30-review-tables.md "3. Every existing column is read for the new rows only; their cells show as being read (17.1). Answers already in the table are not touched."
  - pm:request-2026-11-30-review-tables.md "only the new rows are read"
```

One reading runs at a time per table; while another runs, this one waits
(legal-review-reading.c.another-runs-on-the-table). A table with no columns makes the rows and reads
nothing.

#### legal-review-row.add-as-rows.r.done-rows-added-read · When the new rows are read, the add says so
**When** the reading of the new rows ends, **the system shall** say legal-review-row.add-as-rows.t.rows-added-and-read.

```rule
id: legal-review-row.add-as-rows.r.done-rows-added-read
ears: event
uses: [legal-review-reading.s.done]
cases: []
states: [legal-review-reading.s.done]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "N rows added and read."
```

#### legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified · New rows start Not yet verified, with no assignee
**When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.

```rule
id: legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified
ears: event
uses: [legal-review-row.f.assignee, legal-review-row.f.unreadable, legal-review-answer.f.review-state]
cases: []
states: [legal-review-answer.s.not-yet-verified]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-uploads-three, legal-review-row.add-as-rows.x.nina-keeps-her-rows]
sources:
  - pm:request-2026-11-30-review-tables.md "New rows start **Not yet verified**, like any new reading."
```

A new row is nobody's to review until it is assigned (legal-review-row.assign); rows already assigned
keep their assignee.

#### legal-review-row.add-as-rows.r.only-pdf-doc-and-docx · Only PDF, DOC and DOCX become rows
**The system shall** make rows only of PDF, DOC and DOCX files, from every way of adding: no TXT, no images and no other type, whichever source it comes from.

```rule
id: legal-review-row.add-as-rows.r.only-pdf-doc-and-docx
ears: ubiquitous
uses: [legal-review-row.f.file-kind]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-11-30.only-pdf-doc-and-docx-become-rows
questions: []
examples: [legal-review-row.add-from-the-computer.x.a-txt-is-refused, legal-review-row.add-as-rows.x.grace-uploads-three]
sources:
  - pm:request-2026-11-30-review-tables.md "C5 PDF, DOC, DOCX only."
  - pm:request-2026-11-30-review-tables.md "only PDF, DOC and DOCX become rows"
```

Home's ask box still takes any type, and the table's start leaves the other files out
(legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows).

#### legal-review-row.add-as-rows.r.scanned-pdf-read-text-recognition · A scanned PDF is taken like any PDF
**When** a scanned PDF with no text layer is added, **the system shall** take it as a row like any PDF, never refuse it for having no text, and read it with text recognition (actor.ocr).

```rule
id: legal-review-row.add-as-rows.r.scanned-pdf-read-text-recognition
ears: event
uses: [legal-review-row.f.file-kind, actor.ocr]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.a-scan-and-a-photo]
sources:
  - pm:request-2026-11-30-review-tables.md "A scanned PDF is read with text recognition."
```

How Clavia reads it is conv.review-reading.r.scanned-pdfs-read-text-recognition-file.

#### legal-review-row.add-as-rows.r.a-scan-is-read-with-text-recognition · A scan text recognition can read is a row like any other
**While** text recognition finds text in a scan, **the system shall** keep its row unmarked and its answers read like any document's, with a hard-to-read scan's answers marked Needs review (conv.review-reading.r.needs-review-when-a-hard-scan).

```rule
id: legal-review-row.add-as-rows.r.a-scan-is-read-with-text-recognition
ears: state
uses: [legal-review-row.f.unreadable, legal-review-answer.f.needs-review]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.a-scan-and-a-photo]
sources:
  - pm:request-2026-11-30-review-tables.md "Scanned PDFs via text recognition"
```

#### legal-review-row.add-as-rows.r.file-still-gives-no-text-becomes · A file that still gives no text becomes an Unreadable row
**If** a file gives no text even with text recognition, **then the system shall** keep its row and mark it Unreadable (legal-review-row.r.an-unreadable-row-says-so-under-its-name), never dropping it.

```rule
id: legal-review-row.add-as-rows.r.file-still-gives-no-text-becomes
ears: unwanted
uses: [legal-review-row.f.unreadable, legal-review-row.upload-a-better-copy]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.a-scan-and-a-photo]
sources:
  - pm:request-2026-11-30-review-tables.md "A file that still gives no text becomes a row marked **Unreadable** (13.7)."
  - pm:request-2026-11-30-review-tables.md "still no text → row marked Unreadable with Upload a better copy."
```

The mark is written by the reading (legal-review-answer.read); the way out is
legal-review-row.upload-a-better-copy.

#### legal-review-row.add-as-rows.r.file-simply-added-again-own-row · A file picked twice in one add makes two rows
**When** one pick holds the same file twice, or a file already in the table, **the system shall** add each as its own row, with no check and no message.

```rule
id: legal-review-row.add-as-rows.r.file-simply-added-again-own-row
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.position]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.the-msa-twice]
sources:
  - pm:request-2026-11-30-review-tables.md "A file is simply added again as its own row. There is no check and no message."
```

The thing's rule is legal-review-row.r.same-file-can-added-twice-makes.

#### legal-review-row.add-as-rows.r.the-same-file-twice-is-added-again · The second row of a file is read and reviewed on its own
**When** a file already in the table is added again, **the system shall** read the new row as a new document, with none of the other row's verifications, edits, flags, comments or assignee.

```rule
id: legal-review-row.add-as-rows.r.the-same-file-twice-is-added-again
ears: event
uses: [legal-review-row.f.assignee, legal-review-answer.f.review-state]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.the-msa-twice]
sources:
  - pm:request-2026-11-30-review-tables.md "C7 Same file twice → simply added again as its own row. No check, no message."
```

#### legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once · An add whose answer is lost looks again once
**If** the answer to an add is lost (a timeout, a 502 or 504), **then the system shall** look for the new rows once after a few seconds, show them if they were made, and otherwise say the documents were not added, so a second try makes no copy.

```rule
id: legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once
ears: unwanted
uses: [legal-review-row.f.table]
cases: [lost-answer]
states: []
level: edge
status: unknown
decision: none
questions: [q.legal-review-row-add-lost-answer]
examples: [legal-review-row.add-as-rows.x.the-answer-is-lost]
sources:
  - pm:request-2026-11-30-review-tables.md "Every change to it — a document added, a column added, an answer read, edited, verified or flagged, a comment — is saved at once"
```

#### legal-review-row.add-as-rows.r.two-adds-at-once-both-land · Two adds at once both land, in the order the server takes them
**When** two people add documents to one table at once, **the system shall** make both sets of rows, at the end, in the order the server takes the adds, and show each person the other's rows live (legal-review-table.r.changes-by-others-show-live).

```rule
id: legal-review-row.add-as-rows.r.two-adds-at-once-both-land
ears: event
uses: [legal-review-row.f.position, legal-review-table.r.changes-by-others-show-live]
cases: [same-time]
states: []
level: edge
ours: yes
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-row.add-as-rows.x.grace-and-matt-add-at-once]
sources:
  - pm:request-2026-11-30-review-tables.md "Changes by others — answers read, edited, verified, flagged; comments; columns and documents added or removed; assignments; sharing — show **live**, without reloading."
```

Each add's limit check counts the rows the other add made first (legal-review-table.r.at-most-10000-documents).
The order of the two sets is `ours: yes`: the request says only that both show live and that new rows go at the
end (legal-review-row.add-as-rows.r.documents-become-rows-end-table); with two adds at once, one has to land first, and
the server's order is the one both people then see.

## 3. Examples

```example
id: legal-review-row.add-as-rows.x.sharepoint-joins-the-sources
rules: [legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources]
case: happy path
states: []
given:
  - "Supplier renewals" holds 4 uploaded files; its Source reads Uploaded
when: Grace adds 2 files from SharePoint, then 1 more upload
then:
  - the table's Source reads Uploaded, SharePoint after the SharePoint add, and stays so after the upload
  - read back: Matt opens the list and sees Uploaded, SharePoint in the table's Source column
proof: none
```

```example
id: legal-review-row.add-as-rows.x.grace-uploads-three
rules: [legal-review-row.add-from-the-computer.r.upload-files-computer-own-file-chooser, legal-review-row.add-as-rows.r.documents-become-rows-end-table, legal-review-row.add-as-rows.r.message-added-documents-filling-every-column, legal-review-row.add-as-rows.r.every-existing-column-read-new-rows, legal-review-row.add-as-rows.r.done-rows-added-read, legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified, legal-review-row.add-from-the-computer.r.files-added-computer-sharepoint-google-drive, legal-review-row.add-from-the-computer.r.files-stay-in-the-table-only, legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents, legal-review-row.add-as-rows.r.only-pdf-doc-and-docx, legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else]
case: happy path
states: [legal-review-reading.s.done, legal-review-answer.s.not-yet-verified]
given:
  - Grace owns "Supplier renewals", 54 rows and the columns Renewal date and Notice period; every answer of row 1 is Verified
when: Grace picks Add files › Upload files and chooses "Kestrel MSA.docx", "Ridge SOW.pdf" and "Gale NDA.doc"
then:
  - rows 55, 56 and 57 are made at the end, in that order, each with no assignee
  - "Added 3 documents. I’m filling in every column for them now." shows
  - only the 6 new cells are read; row 1's answers stay Verified
  - when the reading ends, "3 rows added and read." shows, and the 6 new answers are Not yet verified
  - none of the three files is in the Repository's list
  - read back: Matt opens the table from the list and sees 57 rows, the last three with their answers
proof: none
```

```example
id: legal-review-row.add-as-rows.x.nina-has-no-add-files
rules: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents]
case: who-may
states: [legal-review-table.s.active]
given:
  - Nina has Review on "Supplier renewals"; Tom has View
when: each opens the table, and an add call is sent to the server in Nina's name
then:
  - neither sees Add files, and dropping a file on the grid adds nothing
  - the server refuses Nina's call and no row is made
  - read back: Grace reopens the table and it still has 54 rows
proof: none
```

```example
id: legal-review-row.add-as-rows.x.a-scan-and-a-photo
rules: [legal-review-row.add-as-rows.r.scanned-pdf-read-text-recognition, legal-review-row.add-as-rows.r.a-scan-is-read-with-text-recognition, legal-review-row.add-as-rows.r.file-still-gives-no-text-becomes]
case: n/a: scans
states: []
given:
  - Grace adds "Old lease scan.pdf", a clear scan, and "Faxed amendment.pdf", a scan of a blank fax page
when: the reading ends
then:
  - the lease row has answers read by text recognition, with no mark under its name
  - the fax row stays, every cell reads Unreadable, and Grace sees "No text could be read from this file." under its name
  - read back: Matt opens the table and both rows are there
proof: none
```

```example
id: legal-review-row.add-as-rows.x.the-msa-twice
rules: [legal-review-row.add-as-rows.r.file-simply-added-again-own-row, legal-review-row.add-as-rows.r.the-same-file-twice-is-added-again]
case: n/a: the same file twice
states: []
given:
  - "Supplier renewals" has a row for "Kestrel MSA.docx" whose Renewal date is Verified and assigned to Nina
when: Grace uploads "Kestrel MSA.docx" again
then:
  - a second "Kestrel MSA.docx" row is made at the end, with no message
  - its Renewal date is read anew, Not yet verified, with no assignee
  - read back: Grace reopens the table and both rows are there, the first still Verified and Nina's
proof: none
```

```example
id: legal-review-row.add-as-rows.x.a-reading-is-running
rules: [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows]
case: in-progress
states: [legal-review-reading.s.running, legal-review-reading.s.waiting]
given:
  - Grace's re-run of Notice period is reading row 30 of 54
when: Matt uploads 2 files
then:
  - the 2 rows are made at once, their cells shown as being read
  - their reading waits, and the re-run goes on with its own 54 rows
  - read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows
proof: none
```

```example
id: legal-review-row.add-as-rows.x.nina-keeps-her-rows
rules: [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified]
case: in-progress
states: [legal-review-row.s.assigned]
given:
  - rows 2 and 5 of "Supplier renewals" are assigned to Nina
when: Grace adds 4 documents
then:
  - rows 2 and 5 are still Nina's; the 4 new rows have no assignee
  - read back: Nina reopens the table, filters on Assigned to: Nina Shah, and still has only rows 2 and 5
proof: none
```

```example
id: legal-review-row.add-as-rows.x.the-answer-is-lost
rules: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once]
case: lost-answer
states: []
given:
  - Matt uploads 3 files; the server makes the rows, but its answer never reaches his browser
when: the call times out
then:
  - the table looks again once, finds the 3 rows and shows them; no second set is made
  - read back: Grace opens the table and has 3 new rows, not 6
proof: none
```

```example
id: legal-review-row.add-as-rows.x.grace-and-matt-add-at-once
rules: [legal-review-row.add-as-rows.r.two-adds-at-once-both-land]
case: same-time
states: []
given:
  - "Supplier renewals" has 10 rows; Grace and Matt both have it open
when: Grace uploads 2 files and Matt adds 3 Repository documents in the same second, and the server takes Grace's first
then:
  - rows 11 and 12 are Grace's files, rows 13 to 15 Matt's documents
  - each sees the other's rows appear without reloading
  - read back: Nina opens the table and sees 15 rows in that order
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-as-rows~legal-review-row.l.table | legal-review-row.l.table | keep | the table gains rows at its end; its name, columns, people and other rows stay; its Last updated moves (legal-review-table.r.last-updated-moves-on-any-change) | legal-review-row.add-as-rows.r.documents-become-rows-end-table | decided | see legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-as-rows~legal-review-reading.l.rows | legal-review-reading.l.rows | keep | a reading already running or waiting keeps its own rows; the new rows are read by a reading of their own, which waits behind it | legal-review-row.add-as-rows.r.every-existing-column-read-new-rows | decided | see legal-review-row.add-as-rows.r.every-existing-column-read-new-rows |
| legal-review-row.add-as-rows~legal-review-row.l.repository-document | legal-review-row.l.repository-document | keep | the Repository document is not changed or copied; the row reads it where it is | legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open | decided | see legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-row.add-as-rows~legal-review-row.s.assigned | legal-review-row.s.assigned | keep | people's assigned rows stay theirs; the new rows are nobody's until assigned | legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified | decided | see legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-row.add-as-rows.k.same-time | same-time | legal-review-row.add-as-rows.r.two-adds-at-once-both-land |
| legal-review-row.add-as-rows.k.copy | copy | n/a: a row is copied only by legal-review-table.duplicate, which adds its rows through this action |
| legal-review-row.add-as-rows.k.outside | outside | n/a: the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start) |
| legal-review-row.add-as-rows.k.who-may | who-may | legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents |
| legal-review-row.add-as-rows.k.server-check | server-check | legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents |
| legal-review-row.add-as-rows.k.time | time | n/a: the rows are made when the files are sent; no timer or date changes them |
| legal-review-row.add-as-rows.k.too-many | too-many | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-as-rows.k.numeric-range | numeric-range | legal-review-table.r.at-most-10000-documents |
| legal-review-row.add-as-rows.k.read-cap | read-cap | n/a: the add reads only the files and documents picked, at most 10,000 (legal-review-table.r.at-most-10000-documents); the picker lists the Repository as the Repository list loads it |
| legal-review-row.add-as-rows.k.lands-where | lands-where | legal-review-row.add-as-rows.r.documents-become-rows-end-table |
| legal-review-row.add-as-rows.k.call-fails | call-fails | n/a: the rows and a new way in (legal-review-table.f.sources) are saved in one write, so a failed call lands neither and the table is as it was; a lost answer is legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once |
| legal-review-row.add-as-rows.k.part-done | part-done | n/a: the rows and a new way in are saved in one write, never one without the other (legal-review-row.add-as-rows.r.a-new-way-in-joins-the-sources) |
| legal-review-row.add-as-rows.k.lost-answer | lost-answer | legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once |
| legal-review-row.add-as-rows.k.input-while-busy | input-while-busy | legal-review-row.add-as-rows.x.a-reading-is-running |
| legal-review-row.add-as-rows.k.empty-input | empty-input | legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match |
| legal-review-row.add-as-rows.k.bad-input | bad-input | legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else |
| legal-review-row.add-as-rows.k.deleted-link | deleted-link | legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-row.add-as-rows.t.added-n-documents | screen.review-add-files-menu.upload-files | Added N documents. I’m filling in every column for them now. | the rows are made at the end of the table and one reading of every existing column starts for them only; answers already there are not touched | legal-review-row.add-as-rows.r.message-added-documents-filling-every-column | n/a: no code yet |
| legal-review-row.add-as-rows.t.rows-added-and-read | screen.review-add-files-menu.upload-files | N rows added and read. | the reading of the new rows ended; their answers are Not yet verified | legal-review-row.add-as-rows.r.done-rows-added-read | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-row-add-lost-answer
blocks: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once]
ask: Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do?
options: [look again once after a few seconds; show the rows if they were made, else say they were not added | say they were not added at once, so a second try may make copies | keep trying until an answer comes]
recommended: look again once after a few seconds; show the rows if they were made, else say they were not added
default_if_no_answer: look again once after a few seconds; show the rows if they were made, else say they were not added
door: two-way
level: edge
who: [engineering]
status: open
answer: none
```
