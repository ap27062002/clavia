---
id: book.answer-legal-review-table-duplicate
kind: generated
title: What happens when someone does this: Duplicate a review table
status: generated
---

# What happens when: Duplicate a review table

Action `legal-review-table.duplicate`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/duplicate.md](../part-10-review-tables/legal-review-table/duplicate.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Duplicate" on Review Tables list (ours: the row ⋯ menu, third, before the divider).
- **Where the code starts it:** `screen.review-tables-list.row-duplicate`.
- **Its own rules:** 5 (5 decided).
- **Linked things it reaches:** 20 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-column.l.from-template → unknown; legal-review-column.l.mentions → copy; legal-review-column.l.table → copy; legal-review-instruction.l.table → copy; legal-review-row.l.assignee → clear; legal-review-row.l.repository-document → copy; legal-review-row.l.table → copy; legal-review-row.l.watched-folder → unknown; legal-review-table.l.chat → clear; legal-review-table.l.owner → clear; legal-review-table.l.people → clear; legal-review-table.l.templates-used → unknown; legal-review-view.l.filter-columns → unknown; legal-review-view.l.sort-column → unknown; legal-review-view.l.table → unknown; legal-review-watched-folder.l.table → unknown; legal-review-table.l.chat → clear; legal-review-table.l.owner → clear; legal-review-table.l.people → clear; legal-review-table.l.templates-used → unknown; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin picks Duplicate in a table's row ⋯ on the Review Tables
list. A new Active table is made, named "<name> (copy)" and owned by the person who duplicated it, with
the same documents as rows (legal-review-row.add-as-rows), the same columns and the same instructions, and every
answer is read again from the start (legal-review-reading.start). Nothing of the review is copied: no
verification, edit, flag, comment, assignment, sharing or history. The copy opens beside a new chat
(legal-review-chat.open-a-table), and the original does not change. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/duplicate.md](../part-10-review-tables/legal-review-table/duplicate.md))

## 2. Rules it follows

#### legal-review-table.duplicate.r.list-row-owner-edit-legal-admin · Who duplicates, and what the copy starts with
**When** the owner, an Edit person or a Legal Admin picks Duplicate in a table's row ⋯, **the system shall** make a new Active table with the same documents, the same columns and the same instructions, and read every answer again from the start; Duplicate shows in the row ⋯ only for those people.
- Status: decided; open: q.legal-review-table-duplicate-an-archived-table.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only. Whether Duplicate is offered on an archived table is q.legal-review-table-duplicate-an-archived-table
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.
- Example legal-review-table.duplicate.x.omar-has-no-duplicate: Given Omar has Review on "Supplier renewals"; Nina has View. When each opens its row ⋯ on the list. Then neither sees Duplicate; a duplicate call sent for Omar straight to the server is refused, and no copy is made.

#### legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments · Nothing of the review is copied
**When** a table is duplicated, **the system shall** copy none of its verifications, hand edits, flags, comments, assignments, sharing or history: every answer of the copy is a new reading, Not yet verified, no row of it is assigned, and its people list starts empty.
- Status: decided.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns · The copy's name, owner and chat
**When** a table is duplicated, **the system shall** name the copy "<name> (copy)", make the person who duplicated it its owner, with General access restricted, open it beside a new chat, and say legal-review-table.duplicate.t.duplicated-as; the original keeps its owner, people and chat.
- Status: decided.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.what-is-copied-and-what-is-not · What a copy carries over
**The system shall** carry into a copy exactly three things, the documents, the columns as they are set up, in the same order, and the instructions, and read them fresh; nothing that a person did in reviewing the original is carried over.
- Status: decided; open: q.legal-review-table-duplicate-keeps-templates-used, q.legal-review-watched-folder-on-duplicate, q.legal-review-view-on-duplicate, q.legal-review-column-a-preview-column-in-a-duplicate.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.the-copy-points-at-its-own-columns · A copied mention points at the copy's own column
**When** a column is copied into a duplicate, **the system shall** point each @mention in its prompt at the matching column of the copy, never at the original table's column.
- Status: decided.
- Example legal-review-table.duplicate.x.the-deadline-mention: Given "Supplier renewals" has a column Notice deadline whose prompt mentions @End date. When Grace duplicates it. Then the copy's Notice deadline prompt mentions the copy's own End date column; read back: Grace edits End date's answer in a copy row; that row's Notice deadline is marked Needs review in the copy, and nothing changes in "Supplier renewals".

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.from-template** (legal-review-column → legal-review-template): **unknown**. Whether a copied column keeps the template it came from.
  - Not decided: [q.legal-review-table-duplicate-keeps-templates-used](../part-10-review-tables/legal-review-table/00-about.md). Open question: Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added?
- **legal-review-column.l.mentions** (legal-review-column → legal-review-column): **copy**. Each mention is copied, pointing at the copy's own column.
  - Rule [legal-review-table.duplicate.r.the-copy-points-at-its-own-columns](../part-10-review-tables/legal-review-table/duplicate.md) · A copied mention points at the copy's own column (its words are above).
- **legal-review-column.l.table** (legal-review-column → legal-review-table): **copy**. Each column becomes a column of the copy, in the same order.
  - Rule [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (its words are above).
- **legal-review-instruction.l.table** (legal-review-instruction → legal-review-table): **copy**. Each instruction becomes an instruction of the copy, with the same number and words, so "instruction 2" names the same rule in both.
  - Rule [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. No row of the copy is assigned; the original's assignee keeps their rows there.
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **copy**. A copied Repository row links the same Repository document, which does not change.
  - Rule [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **copy**. Each document becomes a row of the copy, in the same order, read fresh.
  - Rule [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (its words are above).
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **unknown**. Whether a copied row keeps the folder it came from.
  - Not decided: [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A table that watches folders is duplicated. Does the copy watch the same folders?
- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **clear**. The copy lives beside a new chat; the original's chat keeps only the original.
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.owner** (legal-review-table → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy's owner is the person who duplicated it, not the original's owner.
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.people** (legal-review-table → n/a: a platform user or a platform team of the tenant, neither a record of this app): **clear**. The copy is shared with nobody; the original's people keep their roles on the original only.
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **unknown**. Whether the copy records the templates the original used.
  - Not decided: [q.legal-review-table-duplicate-keeps-templates-used](../part-10-review-tables/legal-review-table/00-about.md). Open question: Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added?
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **unknown**. A filter on a column of the original: whether the copy's view filters on the copy's matching column, whose answer type is the same.
  - Not decided: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **unknown**. A sort on a column of the original: whether the copy's view sorts on the copy's matching column, whose answer type is the same.
  - Not decided: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **legal-review-view.l.table** (legal-review-view → legal-review-table): **unknown**. Whether each person's view of the original carries to the copy.
  - Not decided: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **legal-review-watched-folder.l.table** (legal-review-watched-folder → legal-review-table): **unknown**. Whether the copy watches the original's folders.
  - Not decided: [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md). Open question: A table that watches folders is duplicated. Does the copy watch the same folders?

### Links the legal-review-table stores, when it is copied

- **legal-review-table.l.chat** (to legal-review-chat): **clear**. Home: [legal-review-table.l.chat](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.owner** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [legal-review-table.l.owner](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.people** (to n/a: a platform user or a platform team of the tenant, neither a record of this app): **clear**. Home: [legal-review-table.l.people](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).
- **legal-review-table.l.templates-used** (to legal-review-template): **unknown**. Home: [legal-review-table.l.templates-used](../part-10-review-tables/legal-review-table/00-about.md).
  - Not decided: [q.legal-review-table-duplicate-keeps-templates-used](../part-10-review-tables/legal-review-table/00-about.md). Open question: Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added?

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person keeps their rows in the original and gets none in the copy.
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).
- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).
- legal-review-table.l.people: Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit), Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review), View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options, and for Pick list (many) Is matches when the answer includes the option. For Pick list columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **archived**: [q.legal-review-table-duplicate-an-archived-table](../part-10-review-tables/legal-review-table/00-about.md). Open question: Is Duplicate offered on an archived table's row menu (for its owner and Legal Admins, the only ones who see it)?
- **call-fails**: [q.legal-review-table-duplicate-stops-part-way](../part-10-review-tables/legal-review-table/duplicate.md). Open question: A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left?
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copied-ids**: [legal-review-table.duplicate.r.the-copy-points-at-its-own-columns](../part-10-review-tables/legal-review-table/duplicate.md) · A copied mention points at the copy's own column (decided).
- **copy**: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided; open: q.legal-review-table-duplicate-keeps-templates-used, q.legal-review-watched-folder-on-duplicate, q.legal-review-view-on-duplicate, q.legal-review-column-a-preview-column-in-a-duplicate).
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- **empty-input**: n/a, Duplicate takes no input; a table with no rows or no columns is copied as it is.
- **numeric-range**: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided; open: q.legal-review-table-duplicate-keeps-templates-used, q.legal-review-watched-folder-on-duplicate, q.legal-review-view-on-duplicate, q.legal-review-column-a-preview-column-in-a-duplicate).
- **outside**: n/a, a duplicate sends nothing out of the app and tells nobody.
- **part-done**: [q.legal-review-table-duplicate-stops-part-way](../part-10-review-tables/legal-review-table/duplicate.md). Open question: A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left?
- **same-time**: [q.legal-review-table-duplicate-twice](../part-10-review-tables/legal-review-table/duplicate.md). Open question: A person presses Duplicate twice quickly, or two people duplicate one table at once. How many copies, and what are they named?
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the copy is made at once and its message has no Undo.
- **who-may**: [legal-review-table.duplicate.r.list-row-owner-edit-legal-admin](../part-10-review-tables/legal-review-table/duplicate.md) · Who duplicates, and what the copy starts with (decided; open: q.legal-review-table-duplicate-an-archived-table).

## 8. Where the screen says something else

- screen.review-tables-list.row-duplicate shows: Duplicated as “<name> (copy)”. What really happens: a new Active table of the same documents, columns and instructions, owned by the person who duplicated it, opens beside a new chat and is read from the start; no review work, people or history come with it; this message has no Undo (rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided; open: q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-column-a-preview-column-in-a-duplicate](../part-10-review-tables/legal-review-column/00-about.md) (two-way door, open): A table is duplicated while one of its columns is still in preview. What does the copy hold? If no answer: the column, as an ordinary column read for every document, since the copy is read again from the start.
- [q.legal-review-row-a-gone-repository-documents-row-in-a-later-reading](../part-10-review-tables/legal-review-row/00-about.md) (two-way door, open): A row's Repository document was deleted or erased, so the row has no file left to read. A new column is added, or a column is re-run, over the table. What does the reading do with that row? If no answer: it skips the row: its kept answers stay as they are, and a new column's cell on it stays empty with No longer in the Repository on the row.
- [q.legal-review-table-duplicate-an-archived-table](../part-10-review-tables/legal-review-table/00-about.md) (two-way door, open): Is Duplicate offered on an archived table's row menu (for its owner and Legal Admins, the only ones who see it)? If no answer: yes: the copy is a new Active table and the archived one does not change.
- [q.legal-review-table-duplicate-keeps-templates-used](../part-10-review-tables/legal-review-table/00-about.md) (two-way door, open): Duplicate copies a table's documents, columns and instructions. Does the copy also keep which templates its columns came from, so Add template shows them as Added? If no answer: yes: the copy keeps the templates used, and each copied column keeps its template.
- [q.legal-review-table-duplicate-stops-part-way](../part-10-review-tables/legal-review-table/duplicate.md) (two-way door, open): A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left? If no answer: the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched.
- [q.legal-review-table-duplicate-twice](../part-10-review-tables/legal-review-table/duplicate.md) (two-way door, open): A person presses Duplicate twice quickly, or two people duplicate one table at once. How many copies, and what are they named? If no answer: each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)".
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-watched-folder-on-duplicate](../part-10-review-tables/legal-review-watched-folder/00-about.md) (two-way door, open): A table that watches folders is duplicated. Does the copy watch the same folders? If no answer: yes: the copy watches the same folders, its rows keep their folder, and its marks start at zero.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
