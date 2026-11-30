---
id: book.answer-legal-review-row-remove-from-chat
kind: generated
title: What happens when someone does this: Remove documents from a review table by asking Clavia in its chat
status: generated
---

# What happens when: Remove documents from a review table by asking Clavia in its chat

Action `legal-review-row.remove-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/remove-from-chat.md](../part-10-review-tables/legal-review-row/remove-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); "Undo" on Review table messages (ours: the end of a message that offers it, for 10 seconds; Undo calls the act whose message it ends again, to take it back; a delete has none (legal-review-table.delete.r.there-is-no-undo)); the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card; the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables; the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 4 (3 decided, 1 unknown).
- **Linked things it reaches:** 10 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-answer.l.row → cascade; legal-review-reading.l.rows → unknown; legal-review-row.l.added-by → keep; legal-review-row.l.assignee → keep; legal-review-row.l.repository-document → keep; legal-review-row.l.table → keep; legal-review-row.l.watched-folder → keep; legal-review-answer.l.row → cascade; legal-review-reading.l.rows → unknown; people in legal-review-row.s.assigned → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Someone who may change a table's documents (its owner, an Edit person, a Legal Admin) asks Clavia,
in the table's chat, to take documents out ("remove the Kestrel documents", "take out the expired ones"). Clavia finds the rows meant, by
their names or by their answers, and asks first with the confirm card "Remove N documents from the
table?", listing them. On **Remove** the rows go as legal-review-row.remove takes them, and "Removed N
documents." follows with Undo. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/remove-from-chat.md](../part-10-review-tables/legal-review-row/remove-from-chat.md))

## 2. Rules it follows

#### legal-review-row.remove-from-chat.r.the-confirm-card-lists-them · Clavia lists the rows on a confirm card before it removes them
**When** a person who may remove documents asks in the table's chat to remove documents, **the system shall** find the rows of the open table that the words name, by document name or counterparty or by their answers, and ask with the confirm card legal-review-row.remove-from-chat.t.remove-n-documents-card, listing them, with Remove and Cancel, removing nothing before the answer.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones: Given "Supplier renewals" has 54 rows; the End date column reads a date already past for 3 of them, one assigned to Nina. When Grace types "take out the expired ones" and picks Remove on the card. Then the card asked "Remove 3 documents from the table?", listed the 3, and said "Their answers leave this table. The documents stay where they came from."; Clavia says "Removed 3 documents." with Undo; Nina's row leaves her grid live; read back: Matt reopens the table and has 51 rows; the 3 documents are still in the Repository.

#### legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo · Remove on the card takes the rows out, with Undo
**When** the person picks Remove on the card, **the system shall** take the listed rows and their answers out of the table, leaving the documents where they came from (legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from), and say legal-review-row.remove-from-chat.t.removed-n-documents with Undo, which puts them back (legal-review-row.remove.r.undo-puts-the-rows-back).
- Status: decided.
- Example legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones: Given "Supplier renewals" has 54 rows; the End date column reads a date already past for 3 of them, one assigned to Nina. When Grace types "take out the expired ones" and picks Remove on the card. Then the card asked "Remove 3 documents from the table?", listed the 3, and said "Their answers leave this table. The documents stay where they came from."; Clavia says "Removed 3 documents." with Undo; Nina's row leaves her grid live; read back: Matt reopens the table and has 51 rows; the 3 documents are still in the Repository.

#### legal-review-row.remove-from-chat.r.only-who-may-remove-asks · Only the owner, Edit and Legal Admins remove documents by chat
**If** a Review person asks Clavia to remove documents, or the table is archived, **then the system shall** remove nothing and show no card, say conv.review-table-chat.x.not-allowed-by-role or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such a remove on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.remove-from-chat.x.nina-asks-to-remove: Given Nina has Review on "Supplier renewals"; Grace owns it. When Nina types "remove the Kestrel documents". Then Clavia shows no card, removes nothing and says Grace or someone with Edit can do it; read back: Grace reopens the table and the Kestrel rows are there.
- Example legal-review-row.remove-from-chat.x.grace-takes-out-the-expired-ones: Given "Supplier renewals" has 54 rows; the End date column reads a date already past for 3 of them, one assigned to Nina. When Grace types "take out the expired ones" and picks Remove on the card. Then the card asked "Remove 3 documents from the table?", listed the 3, and said "Their answers leave this table. The documents stay where they came from."; Clavia says "Removed 3 documents." with Undo; Nina's row leaves her grid live; read back: Matt reopens the table and has 51 rows; the 3 documents are still in the Repository.

#### legal-review-row.remove-from-chat.r.no-row-matches-is-said · No row matching the words is said
**If** no row of the table matches the words, **then the system shall** remove nothing, show no card, and say that no document in the table matches.
- Status: unknown; open: q.legal-review-row-remove-from-chat-none-match.
- Example legal-review-row.remove-from-chat.x.no-acme-rows: Given "Supplier renewals" has no Acme row. When Grace types "remove the Acme documents". Then Clavia says there is no Acme in this table and shows no card; read back: the table has the rows it had when Matt reopens it.

## 3. What happens to linked things

### Links this action changes

- **legal-review-answer.l.row** (legal-review-answer → legal-review-row): **cascade**. Every answer of each removed row goes with it, with its comments and history; Undo puts them back.
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) (decided): **When** a person who may remove documents picks Remove from table on a row's ⋯, **the system shall** ask legal-review-row.remove.t.remove-this-document with Cancel and Remove, and on Remove take the row and its answers (with their comments and history) out of the table for everyone, leave the document where it came from, and say legal-review-row.remove.t.removed-from-the-table with Undo.
- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **unknown**. A reading over the removed rows: whether it skips them or stops is the question.
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?
- **legal-review-row.l.added-by** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The user records of who added the rows are not touched.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).
- **legal-review-row.l.assignee** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The assignees' user records are not touched; they no longer have those rows.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. The Repository documents stay in the Repository, untouched.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table stays, with its other rows and columns.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).
- **legal-review-row.l.watched-folder** (legal-review-row → legal-review-watched-folder): **keep**. The watched folders and their files stay; the folders are still watched.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).

### Things that point at this legal-review-row, when it is deleted

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **legal-review-answer.l.row** (legal-review-answer stores it at planned row id on the answer): **cascade**. Home: [legal-review-answer.l.row](../part-10-review-tables/legal-review-answer/00-about.md).
  - Rule [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (its words are above).
  - **legal-review-comment.l.answer** (legal-review-comment stores it at planned answer id on the thread): n/a, an answer is never deleted on its own; it goes with its row or column, and its threads go with it (legal-review-answer.keep.with-its-row-and-column).
- **legal-review-reading.l.rows** (legal-review-reading stores it at planned `rows[]` row ids): **unknown**. Home: [legal-review-reading.l.rows](../part-10-review-tables/legal-review-reading/00-about.md).
  - Not decided: [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md). Open question: A column or a row a reading has not finished is removed while the reading runs. What happens to the reading?

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **clear**. Each removed row leaves its assignee's grid and counts live; Undo gives it back.
  - Rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (its words are above).

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Removes (a column, rows): the confirm card first, then Undo (kind.review-chat-change.removes): the Removes (a column, rows): the confirm card first, then Undo kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.removes](../part-10-review-tables/kinds-review-chat-change.md).
- Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed (kind.review-table-card.confirm-card): the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.confirm-card](../part-10-review-tables/kinds-review-table-card.md).
- 3. Adding documents by naming them or their source (and removing them) (kind.review-table-message.add-documents): the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.add-documents](../part-10-review-tables/kinds-review-table-message.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **confirm-first**: [legal-review-row.remove-from-chat.r.the-confirm-card-lists-them](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Clavia lists the rows on a confirm card before it removes them (decided).
- **copy**: n/a, a removed row is gone and cannot be copied.
- **deleted-link**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **empty-input**: [legal-review-row.remove-from-chat.r.no-row-matches-is-said](../part-10-review-tables/legal-review-row/remove-from-chat.md) · No row matching the words is said (unknown; open: q.legal-review-row-remove-from-chat-none-match).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: n/a, Clavia reads the ask (the model); nothing about the removal is sent anywhere, and the documents are not touched.
- **read-cap**: n/a, Clavia looks at every row of the open table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the card lists every row it will remove.
- **same-time**: [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- **server-check**: [legal-review-row.remove-from-chat.r.only-who-may-remove-asks](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Only the owner, Edit and Legal Admins remove documents by chat (decided).
- **time**: [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Remove on the card takes the rows out, with Undo (decided).
- **who-may**: [legal-review-row.remove-from-chat.r.only-who-may-remove-asks](../part-10-review-tables/legal-review-row/remove-from-chat.md) · Only the owner, Edit and Legal Admins remove documents by chat (decided).

## 8. Where the screen says something else

- screen.question-card.option shows: Remove N documents from the table? listing them, Their answers leave this table. The documents stay where they came from. Remove · Cancel. What really happens: nothing is removed until Remove is picked; only the rows listed go (rule [legal-review-row.remove-from-chat.r.the-confirm-card-lists-them](../part-10-review-tables/legal-review-row/remove-from-chat.md)).
- screen.question-card.option shows: Removed N documents. Undo. What really happens: the listed rows and their answers are out of the table; Undo within 10 seconds puts them back (rule [legal-review-row.remove-from-chat.r.remove-takes-them-out-with-undo](../part-10-review-tables/legal-review-row/remove-from-chat.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.remove.r.asks-first-and-the-document-stays-where-it-came-from](../part-10-review-tables/legal-review-row/remove.md) · Remove from table asks first; the row and its answers leave, the document stays (decided).
- [legal-review-row.remove.r.a-row-removed-while-someone-works-on-it](../part-10-review-tables/legal-review-row/remove.md) · A row removed while someone has it open (unknown; open: q.legal-review-row-removed-while-open).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).

## 10. Open questions on the way

- [q.legal-review-reading-a-column-or-row-goes-while-read](../part-10-review-tables/legal-review-reading/00-about.md) (two-way door, open): A column or a row a reading has not finished is removed while the reading runs. What happens to the reading? If no answer: the removed cells leave the reading and its total drops; the rest goes on.
- [q.legal-review-row-remove-from-chat-none-match](../part-10-review-tables/legal-review-row/remove-from-chat.md) (two-way door, open): A person asks Clavia to remove documents, and no row of the table matches the words. What does Clavia say? If no answer: There’s no <words> in this table., as for a name not in the table.
- [q.legal-review-row-removed-while-open](../part-10-review-tables/legal-review-row/remove.md) (two-way door, open): A row is removed while someone else has one of its answers open or is editing it, or removes it too. What do they see? If no answer: their card or edit closes as the row goes, live, and their later save or remove is refused with no copy made.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
