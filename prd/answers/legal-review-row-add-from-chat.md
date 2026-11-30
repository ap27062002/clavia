---
id: book.answer-legal-review-row-add-from-chat
kind: generated
title: What happens when someone does this: Add documents to a review table by asking Clavia in its chat
status: generated
---

# What happens when: Add documents to a review table by asking Clavia in its chat

Action `legal-review-row.add-from-chat`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-row/add-from-chat.md](../part-10-review-tables/legal-review-row/add-from-chat.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); "the option's label, its number from 1 to 4, and Recommended on the recommended one" on The question card (ours: not built yet. One row per option, under the question; the recommended one starts selected. In a template flow an option only selects; nothing is sent until the last question (chat-turn.r.question-card-option-rows). On a review-table card (kind.review-table-card) the option picked is the answer, and once it posts it starts the flow that asked); the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is kind on Where a review-table document came from; the Adds documents by name (Add the MSAs from the Repository): the confirm card first kind on How a change by chat is done, at once with Undo or after a confirm card; the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables; the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables; the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table; the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording; the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`, `screen.question-card.option`.
- **Its own rules:** 8 (6 decided, 2 unknown).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-reading.l.rows → keep; legal-review-row.l.added-by → keep; legal-review-row.l.repository-document → keep; legal-review-row.l.table → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

In the chat beside a table, the owner, an Edit person or a Legal Admin asks Clavia to add documents
by name ("add the Kestrel contracts", "add the MSAs from the Repository", "add the order forms in the
Renewals folder on Google Drive"). Clavia finds them as it reads a search, and asks first with the
confirm card "Add N documents to <table>?". On **Add N documents** the rows are made as any add makes
them (legal-review-row.add-from-the-repository) and every column is read for them. The same add follows the offer of
B7.7, when a question names a counterparty the table does not have. Documents attached and sent in
the chat are legal-review-table.start-from-sent-documents. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-row/add-from-chat.md](../part-10-review-tables/legal-review-row/add-from-chat.md))

## 2. Rules it follows

#### legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts · Clavia finds the documents named and asks first with the confirm card
**When** a person who may add documents asks in the table's chat to add documents by type, counterparty or folder, **the system shall** find them as a Home search is read, then ask with the confirm card legal-review-row.add-from-chat.t.add-n-documents-card, listing them (8 shown, then "and N more"), with Add N documents (Recommended) and Cancel, and add nothing before the answer.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts: Given "Supplier renewals" is open beside its chat with 54 rows; the Repository holds 11 signed Kestrel Freight documents Grace may open. When Grace types "add the Kestrel contracts". Then the card asks "Add 11 documents to Supplier renewals?", lists 8 and "and 3 more", with Add 11 documents (Recommended) and Cancel; nothing is added before she answers; she picks Add 11 documents; Clavia says "Added 11 documents to Supplier renewals. I’m filling in every column for them now."; read back: Matt opens the table from the list and sees 65 rows, the last 11 Kestrel Freight's.

#### legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them · Add N documents adds them, and Clavia says so
**When** the person picks Add N documents on the card, **the system shall** add the documents as rows at the end of the table (legal-review-row.add-from-the-repository), read every column for them, and say legal-review-row.add-from-chat.t.added-n-documents-to-table.
- Status: decided.
- Example legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts: Given "Supplier renewals" is open beside its chat with 54 rows; the Repository holds 11 signed Kestrel Freight documents Grace may open. When Grace types "add the Kestrel contracts". Then the card asks "Add 11 documents to Supplier renewals?", lists 8 and "and 3 more", with Add 11 documents (Recommended) and Cancel; nothing is added before she answers; she picks Add 11 documents; Clavia says "Added 11 documents to Supplier renewals. I’m filling in every column for them now."; read back: Matt opens the table from the list and sees 65 rows, the last 11 Kestrel Freight's.

#### legal-review-row.add-from-chat.r.cancel-adds-nothing · Cancel adds nothing
**When** the person picks Cancel on the confirm card, **the system shall** add nothing and leave the table as it was.
- Status: unknown; open: q.legal-review-row-add-from-chat-cancel-words.
- Example legal-review-row.add-from-chat.x.matt-cancels: Given the card asks Matt "Add 4 documents to Supplier renewals?". When he picks Cancel. Then no row is added; read back: Grace reopens the table and has the rows it had.

#### legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository · Nothing found is said
**If** Clavia finds no document for the words, **then the system shall** add nothing, show no card, and say legal-review-row.add-from-chat.t.couldnt-find-any.
- Status: decided.
- Example legal-review-row.add-from-chat.x.no-dpas-with-ridge: Given the Repository has no DPA with Ridge Utilities that Grace may open. When Grace types "add the Ridge DPAs". Then Clavia says "I couldn’t find any Ridge DPAs in the Repository." and shows no card; read back: the table has the rows it had when Matt opens it.
- Example legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts: Given "Supplier renewals" is open beside its chat with 54 rows; the Repository holds 11 signed Kestrel Freight documents Grace may open. When Grace types "add the Kestrel contracts". Then the card asks "Add 11 documents to Supplier renewals?", lists 8 and "and 3 more", with Add 11 documents (Recommended) and Cancel; nothing is added before she answers; she picks Add 11 documents; Clavia says "Added 11 documents to Supplier renewals. I’m filling in every column for them now."; read back: Matt opens the table from the list and sees 65 rows, the last 11 Kestrel Freight's.

#### legal-review-row.add-from-chat.r.owner-edit-legal-admin · Only the owner, Edit and Legal Admins add documents by chat
**If** a Review person asks Clavia to add documents, or the table is archived, **then the system shall** add nothing and show no card, and say conv.review-table-chat.x.not-allowed-by-role for add documents, or conv.review-table-chat.x.archived-restore-it-to-change-it, and refuse such an add on the server.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-review-table.c.may-use-the-chat](../part-10-review-tables/legal-review-table/00-about.md) (may use the table's chat): the person may see the table and is the owner, a Legal Admin, Edit or Review. A Review person's asks act on their own rows only. View has no chat
- Uses the test [legal-review-table.c.is-read-only](../part-10-review-tables/legal-review-table/00-about.md) (is read only): the table is Archived (legal-review-table.s.archived). Then nothing in it changes, for the owner and Legal Admins too, until it is restored; reading, opening and exporting still work for them
- Example legal-review-row.add-from-chat.x.nina-asks-to-add: Given Nina has Review on "Supplier renewals"; Grace owns it. When Nina types "add the Kestrel contracts". Then Clavia says "Only people who can edit this table can add documents. Grace or someone with Edit can." and shows no card; read back: Grace reopens the table and it has the rows it had.
- Example legal-review-row.add-from-chat.x.grace-adds-the-kestrel-contracts: Given "Supplier renewals" is open beside its chat with 54 rows; the Repository holds 11 signed Kestrel Freight documents Grace may open. When Grace types "add the Kestrel contracts". Then the card asks "Add 11 documents to Supplier renewals?", lists 8 and "and 3 more", with Add 11 documents (Recommended) and Cancel; nothing is added before she answers; she picks Add 11 documents; Clavia says "Added 11 documents to Supplier renewals. I’m filling in every column for them now."; read back: Matt opens the table from the list and sees 65 rows, the last 11 Kestrel Freight's.

#### legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents · The offer for a counterparty not in the table adds its documents
**When** a person who may add documents picks Add N documents on the card Clavia offers for a counterparty that is not in the table (legal-review-chat.say-who-is-not-in-the-table), **the system shall** add those Repository documents as rows, read every column for them, and then answer the question that was asked.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Example legal-review-row.add-from-chat.x.matt-adds-gale: Given "Supplier renewals" has no Gale Insurance row; the Repository has 3 Gale Insurance documents. When Matt asks "what is the notice period for Gale?", gets the offer card and picks Add 3 documents. Then 3 rows are added and read, then Clavia answers with Gale's notice period, citing its row; read back: Grace opens the table and sees the 3 Gale Insurance rows.

#### legal-review-row.add-from-chat.r.a-named-folder-is-checked-and-only-matches-added · A named SharePoint or Google Drive folder is checked, and only the matches are added
**When** the words name a SharePoint or Google Drive folder, **the system shall** open it through the company connection, say "I found the folder. Its N documents will be checked, and only those that match will be kept.", list only the matching documents on the card, and on Add N documents add them; whether the table then watches the folder is legal-review-row.add-from-chat.r.a-named-folder-is-watched.
- Status: decided.
- Example legal-review-row.add-from-chat.x.the-renewals-folder: Given Google Drive is connected; its folder "Renewals" holds 40 files, 12 of them order forms. When Grace types "add the order forms in the Renewals folder on Google Drive" and picks Add 12 documents. Then Clavia first says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."; 12 rows are added and read; read back: Grace reopens the table and has the 12 order form rows; whether a new file put in the folder later shows as N new waits on q.legal-review-table-search-folder-is-watched; with the recommended answer, the folder is watched and it does.

#### legal-review-row.add-from-chat.r.a-named-folder-is-watched · A folder named in the chat is then watched
**When** documents are added from a SharePoint or Google Drive folder named in the chat (legal-review-row.add-from-chat.r.a-named-folder-is-checked-and-only-matches-added), **the system shall** watch the folder as a picked folder is watched (legal-review-watched-folder.r.documents-added-sharepoint-google-drive-folder).
- Status: unknown; open: q.legal-review-table-search-folder-is-watched.
- Example legal-review-row.add-from-chat.x.the-renewals-folder: Given Google Drive is connected; its folder "Renewals" holds 40 files, 12 of them order forms. When Grace types "add the order forms in the Renewals folder on Google Drive" and picks Add 12 documents. Then Clavia first says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."; 12 rows are added and read; read back: Grace reopens the table and has the 12 order form rows; whether a new file put in the folder later shows as N new waits on q.legal-review-table-search-folder-is-watched; with the recommended answer, the folder is watched and it does.

## 3. What happens to linked things

### Links this action changes

- **legal-review-reading.l.rows** (legal-review-reading → legal-review-row): **keep**. A reading already running or waiting keeps its own rows; the new rows get a reading of their own, which waits behind it.
  - Rule [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add-as-rows.md) (decided): **When** rows are added to a table that has columns, **the system shall** start one reading of every column for the new rows only (legal-review-reading.start), show their cells as being read, and leave every answer already in the table as it is.
- **legal-review-row.l.added-by** (legal-review-row → n/a: a platform user of the tenant, which is not a record of this app and has no page): **keep**. The asker's user record is not touched; the rows keep their id as who added them.
  - Rule [legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them](../part-10-review-tables/legal-review-row/add-from-chat.md) · Add N documents adds them, and Clavia says so (its words are above).
- **legal-review-row.l.repository-document** (legal-review-row → legal-repository-document): **keep**. Each Repository document found is read where it is and not changed.
  - Rule [legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them](../part-10-review-tables/legal-review-row/add-from-chat.md) · Add N documents adds them, and Clavia says so (its words are above).
- **legal-review-row.l.table** (legal-review-row → legal-review-table): **keep**. The table open beside the chat gains rows at its end; nothing else of it changes.
  - Rule [legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them](../part-10-review-tables/legal-review-row/add-from-chat.md) · Add N documents adds them, and Clavia says so (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. Assigned rows stay their people's; the new rows are nobody's until assigned.
  - Rule [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) (decided): **When** rows are added, **the system shall** start each with no assignee and not marked Unreadable, and every answer read for them Not yet verified, like any new reading.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository): the Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is kind on Where a review-table document came from. Home: [kind.legal-review-source.repository](../part-10-review-tables/kinds-legal-review-source.md).
- Adds documents by name (Add the MSAs from the Repository): the confirm card first (kind.review-chat-change.adds-documents-by-name): the Adds documents by name (Add the MSAs from the Repository): the confirm card first kind on How a change by chat is done, at once with Undo or after a confirm card. Home: [kind.review-chat-change.adds-documents-by-name](../part-10-review-tables/kinds-review-chat-change.md).
- Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed (kind.review-table-card.add-these-or-start-a-new-table): the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.add-these-or-start-a-new-table](../part-10-review-tables/kinds-review-table-card.md).
- Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed (kind.review-table-card.confirm-card): the Change N answers in <column>? (the confirm card) — before a bulk edit, a removal, an assignment, or a re-run; Change N answers / Remove / Assign / Re-run (Recommended), Cancel; the changes are listed, 8 shown and N more; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.confirm-card](../part-10-review-tables/kinds-review-table-card.md).
- 3. Adding documents by naming them or their source (and removing them) (kind.review-table-message.add-documents): the 3. Adding documents by naming them or their source (and removing them) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.add-documents](../part-10-review-tables/kinds-review-table-message.md).
- Adding rows… / Added rows: N documents to <table> · N rows (kind.review-thoughts-step.added-rows): the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.added-rows](../part-10-review-tables/kinds-review-thoughts-step.md).
- Searching the Repository… / Searched the Repository: <what> · N results, or No results (kind.review-thoughts-step.searched-the-repository): the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.searched-the-repository](../part-10-review-tables/kinds-review-thoughts-step.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-reading.l.rows: A better copy: the new file of an Unreadable row is read for every column; started by legal-review-row.upload-a-better-copy (kind.legal-review-reading.better-copy), A duplicate: the new table's documents are read again from the start for every column; started by legal-review-table.duplicate (kind.legal-review-reading.duplicate), A new column: every document is read for it (Add, Add N columns, the first columns, a column added by chat or from the offer card, columns from a template); a column mentioned by another is read first; started by legal-review-column.add, legal-review-column.add-several, legal-review-column.add-first-columns-from-the-request, legal-review-column.add-first-columns-from-the-card, legal-review-column.add-from-chat, legal-review-column.offer-from-a-question, legal-review-column.add-from-templates (kind.legal-review-reading.new-column), New rows: every existing column is read for the new rows only (Add files, a folder from SharePoint or Google Drive, Add and read them on new files in a watched folder, documents added by chat); answers already in the table are not touched; started by legal-review-row.add-as-rows, legal-review-row.add-from-the-computer, legal-review-row.add-from-the-repository, legal-review-row.add-from-a-folder-service, legal-review-row.add-from-watched-folders, legal-review-row.add-from-chat (kind.legal-review-reading.new-rows), A preview: the new column or columns are read for only the first 5 documents in the table's current order (Preview on the column card, Preview on 5 in Add columns); started by legal-review-column.preview, legal-review-column.add-several (kind.legal-review-reading.preview), Preview again: the same 5 documents are read again after the prompt, type or options changed; started by legal-review-column.preview-again (kind.legal-review-reading.preview-again), Read the other N: after a Stop, the documents the stopped reading left are read; started by legal-review-reading.read-the-rest (kind.legal-review-reading.read-the-rest), The re-run an instruction offers: Re-run N columns on the card after an instruction is saved or changed; only the columns the rule affects; started by legal-review-reading.rerun-after-an-instruction (kind.legal-review-reading.rerun-after-an-instruction), A re-run of one answer: Re-run on the answer's card; the answer shows Reading the contract again in place, then its outcome, with no message; started by legal-review-answer.rerun-one (kind.legal-review-reading.rerun-answer), A re-run of a column: Re-run column, a change of prompt, type or options saved with Save and re-run, or a column re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat, legal-review-column.edit (kind.legal-review-reading.rerun-column), A re-run of a row: Re-run row on the row's menu, or a row re-run asked in the chat; ends with the re-run box; started by legal-review-reading.rerun, legal-review-reading.rerun-from-chat (kind.legal-review-reading.rerun-row), A re-run of ticked rows: Re-run on the selection bar; ends with the re-run box; started by legal-review-reading.rerun (kind.legal-review-reading.rerun-rows), Run a preview: keeps the 5 answers and reads the rest (Run on the card, Run under a preview column, Run all in the toolbar box); started by legal-review-column.run-preview (kind.legal-review-reading.run-preview), Update on changed files: the changed files of a watched folder are read again for every column, as a re-run; ends with Updated N files; started by legal-review-reading.update-changed-files (kind.legal-review-reading.update-changed-files).
- legal-review-row.l.repository-document: Repository — picked in Add from Repository, found by a search, or named in the chat; only what the person may open there. The document is read where it is (kind.legal-review-source.repository).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **bad-input**: [legal-review-row.add-as-rows.r.only-pdf-doc-and-docx](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only PDF, DOC and DOCX become rows (decided).
- **confirm-first**: [legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts](../part-10-review-tables/legal-review-row/add-from-chat.md) · Clavia finds the documents named and asks first with the confirm card (decided).
- **copy**: n/a, a row is copied only by legal-review-table.duplicate.
- **deleted-link**: [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · A document gone before the add is left out (unknown; open: q.legal-review-row-add-a-document-gone-before-the-add).
- **empty-input**: [legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository](../part-10-review-tables/legal-review-row/add-from-chat.md) · Nothing found is said (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **lands-where**: [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- **lost-answer**: [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- **numeric-range**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **outside**: [legal-review-row.add-from-chat.x.the-renewals-folder](../part-10-review-tables/legal-review-row/add-from-chat.md). Given Google Drive is connected; its folder "Renewals" holds 40 files, 12 of them order forms. When Grace types "add the order forms in the Renewals folder on Google Drive" and picks Add 12 documents. Then Clavia first says "I found the folder. Its 40 documents will be checked, and only those that match will be kept."; 12 rows are added and read; read back: Grace reopens the table and has the 12 order form rows; whether a new file put in the folder later shows as N new waits on q.legal-review-table-search-folder-is-watched; with the recommended answer, the folder is watched and it does.
- **outside-must-not-hold**: [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).
- **outside-value**: [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).
- **read-cap**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **same-time**: [legal-review-row.add-as-rows.r.file-simply-added-again-own-row](../part-10-review-tables/legal-review-row/add-as-rows.md) · A file picked twice in one add makes two rows (decided).
- **server-check**: [legal-review-row.add-from-chat.r.owner-edit-legal-admin](../part-10-review-tables/legal-review-row/add-from-chat.md) · Only the owner, Edit and Legal Admins add documents by chat (decided).
- **time**: n/a, the documents are found when asked and added when the card is answered; a search with a date window counts from that day (legal-review-table.search-for-documents).
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-row.add-from-chat.r.owner-edit-legal-admin](../part-10-review-tables/legal-review-row/add-from-chat.md) · Only the owner, Edit and Legal Admins add documents by chat (decided).

## 8. Where the screen says something else

- screen.question-card.option shows: Add N documents to <table>? listing them, 8 shown and N more, with Add N documents (Recommended) and Cancel. What really happens: nothing is added until Add N documents is picked; the documents listed are all that will be added (rule [legal-review-row.add-from-chat.r.add-msas-repository-add-kestrel-contracts](../part-10-review-tables/legal-review-row/add-from-chat.md)).
- screen.question-card.option shows: Added N documents to <table>. I’m filling in every column for them now.. What really happens: the rows are at the end of the table open beside the chat, and one reading of every column has started for them only (rule [legal-review-row.add-from-chat.r.add-n-documents-adds-them-and-reads-them](../part-10-review-tables/legal-review-row/add-from-chat.md)).
- screen.composer.send shows: I couldn’t find any <words> in the Repository.. What really happens: nothing was added; only documents the asker may open were looked for (rule [legal-review-row.add-from-chat.r.none-found-couldnt-find-words-repository](../part-10-review-tables/legal-review-row/add-from-chat.md)).
- screen.composer.send shows: Only people who can edit this table can add documents. <Owner> or someone with Edit can.. What really happens: nothing was added; the owner, an Edit person or a Legal Admin can add documents with Add files (screen.review-table.add-files) or by asking (rule [legal-review-row.add-from-chat.r.owner-edit-legal-admin](../part-10-review-tables/legal-review-row/add-from-chat.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.add-as-rows.r.every-existing-column-read-new-rows](../part-10-review-tables/legal-review-row/add-as-rows.md) · Every existing column is read for the new rows only (decided).
- [legal-review-row.add-as-rows.r.new-rows-start-not-yet-verified](../part-10-review-tables/legal-review-row/add-as-rows.md) · New rows start Not yet verified, with no assignee (decided).
- [legal-review-row.add-as-rows.r.only-pdf-doc-and-docx](../part-10-review-tables/legal-review-row/add-as-rows.md) · Only PDF, DOC and DOCX become rows (decided).
- [legal-review-row.add-from-the-repository.r.a-document-gone-before-the-add-is-left-out](../part-10-review-tables/legal-review-row/add-from-the-repository.md) · A document gone before the add is left out (unknown; open: q.legal-review-row-add-a-document-gone-before-the-add).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-row.add-as-rows.r.documents-become-rows-end-table](../part-10-review-tables/legal-review-row/add-as-rows.md) · The documents become rows at the end of the table (decided).
- [legal-review-row.add-as-rows.r.a-lost-answer-looks-again-once](../part-10-review-tables/legal-review-row/add-as-rows.md) · An add whose answer is lost looks again once (unknown; open: q.legal-review-row-add-lost-answer).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).
- [legal-review-row.add-as-rows.r.file-simply-added-again-own-row](../part-10-review-tables/legal-review-row/add-as-rows.md) · A file picked twice in one add makes two rows (decided).

## 10. Open questions on the way

- [q.legal-review-row-add-a-document-gone-before-the-add](../part-10-review-tables/legal-review-row/add-from-the-repository.md) (two-way door, open): A Repository document ticked in the picker is deleted, or unshared from the person, before Add N rows is pressed. What happens? If no answer: the others are added and the person is told how many were left out.
- [q.legal-review-row-add-from-chat-cancel-words](../part-10-review-tables/legal-review-row/add-from-chat.md) (two-way door, open): The person picks Cancel on Add N documents to <table>?. What does Clavia say? If no answer: Cancelled. No documents were added..
- [q.legal-review-row-add-lost-answer](../part-10-review-tables/legal-review-row/add-as-rows.md) (two-way door, open): Documents are added and the answer is lost (a timeout, a 502 or 504), though the rows may still be made. What does the table do? If no answer: look again once after a few seconds; show the rows if they were made, else say they were not added.
- [q.legal-review-table-search-folder-is-watched](../part-10-review-tables/legal-review-table/start-from-found-documents.md) (two-way door, open): A SharePoint or Google Drive folder is named in words, at a table's start or in a table's chat, and only its files that match become rows. Is that folder then watched, as a picked folder is, and do new files in it count as N new even when they would not match? If no answer: yes: the folder is watched as a picked folder is, and every new PDF, DOC or DOCX in it counts as new.

See also: [the legal-review-row page](../part-10-review-tables/legal-review-row/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
