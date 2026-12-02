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
- **Started from:** "Duplicate" on Review Tables list (ours: the row ⋯ menu, third, before the divider, on an Active table only; an archived table's menu has none (legal-review-table.duplicate.r.an-archived-table-is-restored-first)).
- **Where the code starts it:** `screen.review-tables-list.row-duplicate`.
- **Its own rules:** 10 (10 decided).
- **Linked things it reaches:** 20 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-column.l.from-template → copy; legal-review-column.l.mentions → copy; legal-review-column.l.table → copy; legal-review-instruction.l.table → copy; legal-review-row.l.assignee → clear; legal-review-row.l.repository-document → copy; legal-review-row.l.table → copy; legal-review-row.l.watched-folder → copy; legal-review-table.l.chat → clear; legal-review-table.l.owner → clear; legal-review-table.l.people → clear; legal-review-table.l.templates-used → copy; legal-review-view.l.filter-columns → clear; legal-review-view.l.sort-column → clear; legal-review-view.l.table → clear; legal-review-watched-folder.l.table → copy; legal-review-table.l.chat → clear; legal-review-table.l.owner → clear; legal-review-table.l.people → clear; legal-review-table.l.templates-used → copy; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

The owner, an Edit person or a Legal Admin picks Duplicate in an Active table's row ⋯ on the Review Tables
list; an Archived table is restored first. A new Active table is made, named "<name> (copy)" and owned by the person who duplicated it, with
the same documents as rows (legal-review-row.add-as-rows), the same columns and the same instructions, and every
answer is read again from the start (legal-review-reading.start). The copy keeps the templates used and
watches the same folders; nobody's view is copied. Nothing of the review is copied: no
verification, edit, flag, comment, assignment, sharing or history. The copy opens beside a new chat
(legal-review-chat.open-a-table), and the original does not change. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/duplicate.md](../part-10-review-tables/legal-review-table/duplicate.md))

## 2. Rules it follows

#### legal-review-table.duplicate.r.list-row-owner-edit-legal-admin · Who duplicates, and what the copy starts with
**When** the owner, an Edit person or a Legal Admin picks Duplicate in an Active table's row ⋯, **the system shall** make a new Active table with the same documents, the same columns and the same instructions, and read every answer again from the start; Duplicate shows in the row ⋯ only for those people, and only on an Active table (legal-review-table.duplicate.r.an-archived-table-is-restored-first).
- Status: decided.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first)
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.
- Example legal-review-table.duplicate.x.omar-has-no-duplicate: Given Omar has Review on "Supplier renewals"; Nina has View. When each opens its row ⋯ on the list. Then neither sees Duplicate; a duplicate call sent for Omar straight to the server is refused, and no copy is made.

#### legal-review-table.duplicate.r.an-archived-table-is-restored-first · An archived table is not duplicated; it is restored first
**If** a table is Archived, **then the system shall** offer no Duplicate in its row ⋯, for its owner and Legal Admins too, and refuse on the server a duplicate of it, making no copy; to copy it, its owner or a Legal Admin restores it first (legal-review-table.restore), and then duplicates the Active table.
- Status: decided.
- Uses the test [legal-review-table.c.may-rename-duplicate-and-save](../part-10-review-tables/legal-review-table/00-about.md) (may rename, duplicate and save as template): the person is the owner, a Legal Admin or Edit; rename and Save as template also need the table not read only, and Duplicate needs it Active: an archived table is restored first (legal-review-table.duplicate.r.an-archived-table-is-restored-first)
- Example legal-review-table.duplicate.x.roger-restores-before-he-copies: Given Matt's "Old NDAs" is Archived; Roger is a Legal Admin. When Roger opens its row ⋯ in the Archived view, a duplicate call for it is sent straight to the server, and then Roger picks Restore and, on the Active table's row ⋯, Duplicate. Then the archived row's ⋯ shows no Duplicate; the direct call is refused and no copy is made; after Restore, Duplicate shows and makes "Old NDAs (copy)", Active and owned by Roger; read back: Roger opens Review Tables; "Old NDAs" is Active and "Old NDAs (copy)" is listed once.

#### legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments · Nothing of the review is copied
**When** a table is duplicated, **the system shall** copy none of its verifications, hand edits, flags, comments, assignments, sharing or history: every answer of the copy is a new reading, Not yet verified, no row of it is assigned, and its people list starts empty.
- Status: decided.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns · The copy's name, owner and chat
**When** a table is duplicated, **the system shall** name the copy "<name> (copy)", make the person who duplicated it its owner, with General access restricted, open it beside a new chat, and say legal-review-table.duplicate.t.duplicated-as; the original keeps its owner, people and chat.
- Status: decided.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.what-is-copied-and-what-is-not · What a copy carries over
**The system shall** carry into a copy the documents, the columns as they are set up, in the same order (a column still in preview becomes an ordinary column, read for every document), the instructions and the list of ways in (legal-review-table.f.sources), and read them fresh, with the templates used and the watched folders as legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders says; nothing that a person did in reviewing the original is carried over, and no one's view (legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults).
- Status: decided.
- Example legal-review-table.duplicate.x.grace-duplicates-supplier-renewals: Given Matt owns "Supplier renewals": 40 rows, 3 columns, 1 instruction, 25 verified answers, 2 flags, 4 comments, 10 rows assigned to Omar (Review), shared with Grace (Edit). When Grace picks Duplicate in its row ⋯. Then "Duplicated as “Supplier renewals (copy)”" shows, and the copy opens beside a new chat; the copy has the 40 documents, the 3 columns in the same order and instruction 1, and every cell is being read; Grace owns the copy; its Share lists only her as owner, General access Restricted; Omar has no rows in it and no notice; "Supplier renewals" still has its 25 verified answers, its flags, comments and Omar's rows; read back: Grace opens Review Tables; "Supplier renewals (copy)" is listed, Owner Grace (You), Documents 40; once read, its answers all show Not yet verified.

#### legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy · Each press of Duplicate makes its own copy, numbered
**When** Duplicate is pressed twice quickly, or two people duplicate one table at once, **the system shall** make one copy for each press, each owned by the person who pressed, and name a second copy that the same person owns "<name> (copy) (2)", a third "<name> (copy) (3)", and so on.
- Status: decided.
- Example legal-review-table.duplicate.x.grace-presses-twice: Given Grace owns Supplier renewals and already owns Supplier renewals (copy). When she picks Duplicate on its row ⋯ twice quickly. Then two new tables are made, Supplier renewals (copy) (2) and Supplier renewals (copy) (3), both owned by Grace; read back: the list shows the original and three copies.

#### legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away · A copy that fails part way is taken away, with Try again
**If** a duplicate has made the new table but fails, or gets no answer, while copying its rows, columns or instructions, **then the system shall** take the half-made copy away, leave the original untouched, and say legal-review-table.duplicate.t.couldnt-duplicate with **Try again**, which makes one new copy and never a second one beside a copy that landed.
- Status: decided.
- Example legal-review-table.duplicate.x.the-copy-fails-part-way: Given Grace duplicates Supplier renewals (54 rows, 6 columns, 2 instructions). When the copy is made, but copying its columns fails. Then no Supplier renewals (copy) stays in the list; the original is untouched; the message reads Couldn’t duplicate “Supplier renewals”. with Try again; after Try again there is one Supplier renewals (copy), read from the start.

#### legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders · The copy keeps the templates used and watches the same folders
**When** a table is duplicated, **the system shall** record on the copy the templates the original used, each copied column keeping the template it came from, so Add columns › From a template shows those columns as Already in the table; and, when the original watches folders, make the copy watch the same folders, its rows keeping their folder, with its New and Changed marks starting at zero.
- Status: decided.
- Example legal-review-table.duplicate.x.the-copy-of-nda-renewals: Given Grace's "NDA renewals" has the NDA basics template's columns, watches the SharePoint folder NDAs 2026 with 2 rows marked New, and Grace sorts it by Renewal date and hides one column. When Grace duplicates it. Then in "NDA renewals (copy)", Add columns › From a template shows NDA basics's fields as Already in the table, and each of its columns keeps that template; the copy watches NDAs 2026; its rows keep their folder, and it shows no New or Changed mark; Grace sees the copy in the table's own order with nothing hidden; read back: Grace reloads the copy; NDA basics's fields still say Already in the table, the folder is still watched, and her view of the original is unchanged.

#### legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults · Every view of the copy starts from the defaults
**When** a table is duplicated, **the system shall** copy no one's view of the original, the duplicator's included: everyone sees the copy with the defaults (wrap, widths, nothing hidden, the table's own order, no filters).
- Status: decided.
- Example legal-review-table.duplicate.x.the-copy-of-nda-renewals: Given Grace's "NDA renewals" has the NDA basics template's columns, watches the SharePoint folder NDAs 2026 with 2 rows marked New, and Grace sorts it by Renewal date and hides one column. When Grace duplicates it. Then in "NDA renewals (copy)", Add columns › From a template shows NDA basics's fields as Already in the table, and each of its columns keeps that template; the copy watches NDAs 2026; its rows keep their folder, and it shows no New or Changed mark; Grace sees the copy in the table's own order with nothing hidden; read back: Grace reloads the copy; NDA basics's fields still say Already in the table, the folder is still watched, and her view of the original is unchanged.

#### legal-review-table.duplicate.r.the-copy-points-at-its-own-columns · A copied mention points at the copy's own column
**When** a column is copied into a duplicate, **the system shall** point each @mention in its prompt at the matching column of the copy, never at the original table's column.
- Status: decided.
- Example legal-review-table.duplicate.x.the-deadline-mention: Given "Supplier renewals" has a column Notice deadline whose prompt mentions @End date. When Grace duplicates it. Then the copy's Notice deadline prompt mentions the copy's own End date column; read back: Grace edits End date's answer in a copy row; that row's Notice deadline is marked Needs review in the copy, and nothing changes in "Supplier renewals".

## 3. What happens to linked things

### Links this action changes

- **legal-review-column.l.from-template** (legal-review-column → legal-review-template): **copy**. Each copied column keeps the template it came from.
  - Rule [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (its words are above).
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
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **copy**. A copied row keeps the folder it came from, now the copy's watched folder.
  - Rule [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (its words are above).
- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **clear**. The copy lives beside a new chat; the original's chat keeps only the original.
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.owner** (legal-review-table → n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. The copy's owner is the person who duplicated it, not the original's owner.
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.people** (legal-review-table → n/a: a platform user of the tenant, not a record of this app): **clear**. The copy is shared with nobody; the original's people keep their roles on the original only.
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).
- **legal-review-table.l.templates-used** (legal-review-table → legal-review-template): **copy**. The copy records the templates the original used, so Add columns › From a template shows their columns as Already in the table.
  - Rule [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (its words are above).
- **legal-review-view.l.filter-columns** (legal-review-view → legal-review-column): **clear**. A filter on a column of the original is not carried; the copy shows every row.
  - Rule [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (its words are above).
- **legal-review-view.l.sort-column** (legal-review-view → legal-review-column): **clear**. A sort on a column of the original is not carried; the copy shows the table's own order.
  - Rule [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (its words are above).
- **legal-review-view.l.table** (legal-review-view → legal-review-table): **clear**. No view of the original carries to the copy; everyone starts from the defaults there.
  - Rule [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (its words are above).
- **legal-review-watched-folder.l.table** (legal-review-watched-folder → legal-review-table): **copy**. The copy watches the same folders, with its marks starting at zero; the original keeps watching them too.
  - Rule [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (its words are above).

### Links the legal-review-table stores, when it is copied

- **legal-review-table.l.chat** (to legal-review-chat): **clear**. Home: [legal-review-table.l.chat](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.owner** (to n/a: a platform user of the tenant, which is not a record of this app and has no page): **clear**. Home: [legal-review-table.l.owner](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md) · The copy's name, owner and chat (its words are above).
- **legal-review-table.l.people** (to n/a: a platform user of the tenant, not a record of this app): **clear**. Home: [legal-review-table.l.people](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).
- **legal-review-table.l.templates-used** (to legal-review-template): **copy**. Home: [legal-review-table.l.templates-used](../part-10-review-tables/legal-review-table/00-about.md).
  - Rule [legal-review-table.duplicate.r.the-copy-keeps-its-templates-and-watches-its-folders](../part-10-review-tables/legal-review-table/duplicate.md) · The copy keeps the templates used and watches the same folders (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A Review person keeps their rows in the original and gets none in the copy.
  - Rule [legal-review-table.duplicate.r.not-copied-verifications-edits-flags-comments](../part-10-review-tables/legal-review-table/duplicate.md) · Nothing of the review is copied (its words are above).

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is. Source column: Repository (kind.legal-review-source.repository).
- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).
- legal-review-table.l.people: Edit — Can change the table and review every answer: everything the owner can, except Archive, Restore and Delete; can share with any role, but can't remove the owner (kind.legal-review-share-role.edit), Review — Can review the rows assigned to them: verify, unverify, flag, edit an answer, restore an earlier value, re-run one answer, comment, review mode, Verify all, a bulk edit by chat after the confirm card, and export, on their own rows only; with no rows assigned, the grid and No rows are assigned to you yet (kind.legal-review-share-role.review), View — Can look at the table: open it, sort, filter, search, hide columns and wrap text for themselves, open a card read only, and comment and reply; no chat, no citations, no document view and no export. The default role for new people (kind.legal-review-share-role.view).
- legal-review-view.l.filter-columns: Pick: Is, Is not, Is empty, Is not empty; the value is one of the column's options (Yes or No for a Yes / No column), and for Multi-select Is matches when the answer includes the option. For Single select, Multi-select and Yes / No columns, and for Assigned to (Me, No one, the people on the table) (kind.legal-review-filter-condition.pick-conditions).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **archived**: [legal-review-table.duplicate.r.an-archived-table-is-restored-first](../part-10-review-tables/legal-review-table/duplicate.md) · An archived table is not duplicated; it is restored first (decided).
- **call-fails**: [legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away](../part-10-review-tables/legal-review-table/duplicate.md) · A copy that fails part way is taken away, with Try again (decided).
- **changed-while-open**: [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- **copied-ids**: [legal-review-table.duplicate.r.the-copy-points-at-its-own-columns](../part-10-review-tables/legal-review-table/duplicate.md) · A copied mention points at the copy's own column (decided).
- **copy**: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided).
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- **empty-input**: n/a, Duplicate takes no input; a table with no rows or no columns is copied as it is.
- **numeric-range**: [legal-review-table.duplicate.r.what-is-copied-and-what-is-not](../part-10-review-tables/legal-review-table/duplicate.md) · What a copy carries over (decided).
- **outside**: n/a, a duplicate sends nothing out of the app and tells nobody.
- **part-done**: [legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away](../part-10-review-tables/legal-review-table/duplicate.md) · A copy that fails part way is taken away, with Try again (decided).
- **same-time**: [legal-review-table.duplicate.r.each-press-makes-its-own-numbered-copy](../part-10-review-tables/legal-review-table/duplicate.md) · Each press of Duplicate makes its own copy, numbered (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the copy is made at once and its message has no Undo.
- **who-may**: [legal-review-table.duplicate.r.list-row-owner-edit-legal-admin](../part-10-review-tables/legal-review-table/duplicate.md) · Who duplicates, and what the copy starts with (decided).

## 8. Where the screen says something else

- screen.review-tables-list.row-duplicate shows: Duplicated as “<name> (copy)”. What really happens: a new Active table of the same documents, columns and instructions, owned by the person who duplicated it, opens beside a new chat and is read from the start; no review work, people or history come with it; this message has no Undo (rule [legal-review-table.duplicate.r.named-name-copy-person-duplicates-owns](../part-10-review-tables/legal-review-table/duplicate.md)).
- screen.review-tables-list.row-duplicate shows: Couldn’t duplicate “<name>”. Try again. What really happens: the half-made copy is taken away and the original is untouched; Try again makes one new copy (rule [legal-review-table.duplicate.r.a-copy-that-fails-part-way-is-taken-away](../part-10-review-tables/legal-review-table/duplicate.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.r.changes-by-others-show-live](../part-10-review-tables/legal-review-table/00-about.md) · Changes by others show live (decided).
- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).

## 10. Open questions on the way

- [q.legal-review-table-duplicate-stops-part-way](../part-10-review-tables/legal-review-table/duplicate.md) (two-way door, answered): A duplicate has made the new table but fails while copying its rows, columns or instructions. What is left? If no answer: the half-made copy is taken away and the person is told the duplicate failed, with Try again; the original is untouched.
- [q.legal-review-table-duplicate-twice](../part-10-review-tables/legal-review-table/duplicate.md) (two-way door, answered): A person presses Duplicate twice quickly, or two people duplicate one table at once. How many copies, and what are they named? If no answer: each press makes a copy; a second copy the same person owns is named "<name> (copy) (2)".

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
