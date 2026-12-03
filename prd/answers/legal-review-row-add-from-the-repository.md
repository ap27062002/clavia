---
id: book.answer-legal-review-row-add-from-the-repository
kind: generated
title: What happens when someone does this: Tick signed documents in Add from Repository to add to a review table
status: generated
---

# What happens when: Tick signed documents in Add from Repository to add to a review table

Action `legal-review-row.add-from-the-repository`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-from-the-repository.md](../part-10-review-tables/legal-review-row/add-from-the-repository.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Add N rows, off with nothing ticked or when the table would go over 10,000" on Add from Repository picker (ours: the picker's footer, right; from the Create page's + › Repository it puts the documents on screen.review-create-page as one chip, N documents from the Repository, and the add runs on Send); the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository kind on Where a review-table document came from; the action Put the documents a search found in a review table, from the question card; the action Add documents to a review table by asking Clavia in its chat.
- **Where the code starts it:** `screen.review-repository-picker.add`.
- **Its own rules:** 6 (6 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-row.l.repository-document → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Since chg.2026-11-30.split-row-add, this page holds the part of legal-review-row.add for signed documents that
come from the Repository: Add files › Add from Repository opens the Add from Repository picker (the menu item's words since dec.2026-12-02.add-files-has-seven-ways), where the documents the person may open
are listed to filter, search and tick, and Add N rows adds them; a table started from a search
(legal-review-table.start-from-found-documents) and a confirmed chat add (legal-review-row.add-from-chat) add Repository
documents too. A document gone before the add is left out. The documents become rows at the end of the table and
are read for every column as legal-review-row.add-as-rows says. Nothing of it is built (`ours: no-code-yet`). The removed page
legal-review-row.add keeps what the whole page said.

(from [part-10-review-tables/legal-review-row/add-from-the-repository.md](../part-10-review-tables/legal-review-row/add-from-the-repository.md))

## 2. Rules it follows

#### legal-review-row.add-from-the-repository.r.the-repository-picker · Add from Repository lists signed documents to tick
**When** a person who may add documents picks Repository, **the system shall** open Add from Repository, "Tick the documents to add. Each one becomes a row, read for every column.", with the Type, Counterparty, Status and Created at filters, the list columns Document, Type, Counterparty, Status and Created at, and Add N rows; its filters combine as the Repository list's do (legal-repository-document.r.chips-or-within-and-and-across).
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-the-repository.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Add from Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add-from-the-repository.r.picker-search-matches-name-or-counterparty · The picker's search matches name or counterparty
**When** a person types in Search documents, **the system shall** list the documents whose name or counterparty holds the words, within the picker's filters.
- Status: decided.
- Example legal-review-row.add-from-the-repository.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Add from Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add-from-the-repository.r.the-header-tick-selects-every-match · The picker's header tick selects every match
**When** the picker's header tick box is ticked, **the system shall** tick every document that matches the current filters and search, not only those on screen, and unticking it clears only those.
- Status: decided.
- Example legal-review-row.add-from-the-repository.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Add from Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match · The picker says when nothing matches
**While** no Repository document matches the picker's filters, **the system shall** show "No documents match these filters. Clear a filter to see more." with Add N rows off.
- Status: decided.
- Example legal-review-row.add-from-the-repository.x.no-match-in-the-picker: Given Matt has Add from Repository open. When he sets Type: Data Processing Agreement and Created at: Last 30 days, and no signed DPA is that new. Then the list says "No documents match these filters. Clear a filter to see more."; Add N rows stays off; read back: the table has no new row when Matt closes the picker.

#### legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open · The picker lists only what the person may open
**The system shall** list in the Repository picker only the signed documents the person may open in the Repository (legal-repository-document.r.only-legal-roles-use-the-repository, legal-repository-document.r.access-by-source-and-share), and refuse on the server a Repository document they may not open.
- Status: decided.
- Example legal-review-row.add-from-the-repository.x.matt-adds-two-ndas: Given the Repository holds 40 signed NDAs Matt may open, 2 of them with Brightline Hosting, and an NDA shared only with Lena. When Matt opens Add files › Add from Repository, sets Type: NDA, types "Brightline" in Search documents, ticks the header tick box and presses Add 2 rows. Then the list shows the 2 Brightline NDAs; Lena's NDA is never listed; both are ticked and become 2 rows at the end; read back: Grace opens the table and sees the 2 Brightline NDA rows.

#### legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out · A document gone before the add is left out
**If** a ticked Repository document is deleted, or the person may no longer open it, by the time Add N rows is pressed, **then the system shall** refuse it on the server, add the others, and say how many were left out.
- Status: decided.
- Example legal-review-row.add-from-the-repository.x.one-nda-was-deleted: Given Matt has ticked 3 NDAs in Add from Repository; a Legal Admin deletes one of them from the Repository a moment later. When Matt presses Add 3 rows. Then 2 rows are made and Matt is told 1 document was left out; read back: Grace opens the table and has the 2 new rows.

## 3. What happens to linked things

### Links this action changes

- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. The Repository document is not changed or copied; the row reads it where it is.
  - Rule [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker lists only what the person may open (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository (kind.legal-review-source.repository): the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository kind on Where a review-table document came from. Home: [kind.legal-review-source.repository](../part-10-review-tables/kinds-legal-review-source.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md) · Another type is refused before upload (decided).
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copy**: n/a, a row is copied only by legal-review-table.duplicate, which adds its rows through legal-review-row.add-as-rows.
- **deleted-link**: [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · A document gone before the add is left out (decided).
- **empty-input**: [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker says when nothing matches (decided).
- **input-while-busy**: [legal-review-row.add-as-rows.x.a-reading-is-running](../part-10-review-tables/legal-review-row/add-as-rows.md). Given Grace's re-run of Notice period is reading row 30 of 54. When Matt uploads 2 files. Then the 2 rows are made at once, their cells shown as being read; their reading waits, and the re-run goes on with its own 54 rows; read back: when both readings end, Grace reopens the table: the 2 rows have every column filled and the re-run's outcome box shows.
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: n/a, the add sends nothing out of the app; the reading it starts calls the model (legal-review-reading.start).
- **read-cap**: n/a, the add reads only the files and documents picked, at most 10,000 (legal-review-table.r.at-most-10000-documents); the picker lists the Repository as the Repository list loads it.
- **same-time**: [legal-review-row.add-as-rows.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add-as-rows.md) · Two adds at once both land, in the order the server takes them (decided).
- **server-check**: [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).
- **time**: n/a, the rows are made when the files are sent; no timer or date changes them.
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-from-the-repository.r.the-picker-lists-only-what-the-person-may-open](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · The picker lists only what the person may open (decided).

## 8. Where the screen says something else

- screen.review-repository-picker.add shows: That would take the table over 10,000 documents.. What really happens: none of the picked documents is added; the table keeps the rows it had (rule [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md)).
- screen.review-repository-picker.add shows: Tick the documents to add. Each one becomes a row, read for every column.. What really happens: each ticked signed document becomes a row at the end, and every column is read for it (rule [legal-review-row.add-from-the-repository.r.the-repository-picker](../part-10-review-tables/legal-review-row/add-from-the-repository.md)).
- screen.review-repository-picker.add shows: No documents match these filters. Clear a filter to see more.. What really happens: no Repository document the person may open matches; Clear (screen.review-repository-picker.clear) resets the filters (rule [legal-review-row.add-from-the-repository.r.picker-empty-no-documents-match](../part-10-review-tables/legal-review-row/add-from-the-repository.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-from-the-computer.r.pdf-doc-docx-only-anything-else](../part-10-review-tables/legal-review-row/add-from-the-computer.md) · Another type is refused before upload (decided).
- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-row.add-as-rows.r.two-adds-at-once-both-land](../part-10-review-tables/legal-review-row/add-as-rows.md) · Two adds at once both land, in the order the server takes them (decided).
- [legal-review-row.add-as-rows.r.owner-edit-and-legal-admins-add-documents](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only the owner, Edit and Legal Admins add documents (decided).

## 10. Open questions on the way

- [q.legal-review-row-add-a-document-gone-before-the-add](../part-10-review-tables/legal-review-row/add-from-the-repository.md) (two-way door, answered): A Repository document ticked in the picker is deleted, or unshared from the person, before Add N rows is pressed. What happens? If no answer: the others are added and the person is told how many were left out.
- [q.legal-review-row-add-lost-answer](../part-10-review-tables/legal-review-row/add-as-rows.md) (two-way door, open): Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do? If no answer: look again once after a few seconds; show the rows if they were made, else say they were not added.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
