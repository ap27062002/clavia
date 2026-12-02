---
id: book.answer-legal-review-table-start-from-sent-documents
kind: generated
title: What happens when someone does this: Make a review table from documents sent in the chat
status: generated
---

# What happens when: Make a review table from documents sent in the chat

Action `legal-review-table.start-from-sent-documents`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/start-from-sent-documents.md](../part-10-review-tables/legal-review-table/start-from-sent-documents.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables; the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables; the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording; the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording; the action Send from the Create page, which opens a new chat for the table.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 11 (11 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A Legal person sends documents to Clavia: from Home's ask box, in a chat (and answers "Start a new
table" on the card when the chat already holds a table), or from the Create page's Start in chat or
Start from the Repository. Clavia makes a review table at once in that chat: the person who sent them
owns it, it is Active, and only PDF, DOC and DOCX files become its rows (legal-review-row.add-from-the-computer). It is
named (legal-review-table.r.clavia-names-the-table-in-this-order), any template's columns come first,
then the first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card), and it opens beside the chat
(legal-review-chat.open-a-table). A Non-legal person is never offered or given a table
(conv.review-table-chat.r.never-for-a-non-legal-person). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-table/start-from-sent-documents.md](../part-10-review-tables/legal-review-table/start-from-sent-documents.md))

## 2. Rules it follows

#### legal-review-table.start-from-sent-documents.r.documents-show-as-cards-and-only-pdf-doc-docx · Documents sent show as cards, and only the three file types count
**When** a person adds documents to the ask box on Home or in a chat (from its + menu, Upload files, Repository, SharePoint or Google Drive, or by dragging them onto it), **the system shall** show each document as a card, up to 10 one by one and 11 or more as one card per source with a list, and shall count only the PDF, DOC and DOCX ones towards a review table (legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.twelve-files-one-card: Given Grace, a Legal Senior, is on Home. When she drags 12 supplier PDFs from her computer onto the ask box. Then the box shows one card for Your computer, with the 12 names in a list; with 4 files instead, it shows 4 cards, one per file; read back: she sends them; the chat's first message shows the same one card for Your computer.

#### legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows · Only PDF, DOC and DOCX become rows, and Clavia says how many it left out
**When** Clavia makes a table from documents sent in the chat, or adds documents sent in a chat to the table it holds (Add to <table>), **the system shall** make a row of each PDF, DOC and DOCX file only, leave every other file in the chat as it was sent, and say how many files it left out (legal-review-table.start-from-sent-documents.t.files-left-out); when no sent file is a PDF, DOC or DOCX, what happens is legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row.
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.a-png-is-left-out: Given Grace attaches 5 PDFs and 1 PNG scan on Home. When she sends them with "review these". Then the new table has 5 rows, one per PDF; Clavia says it left 1 file out (legal-review-table.start-from-sent-documents.t.files-left-out); the PNG stays in the chat as she sent it; read back: Grace reloads the table; it still has 5 rows and no row for the PNG.
- Example legal-review-table.start-from-sent-documents.x.a-spreadsheet-sent-to-a-table: Given the chat holds "Supplier MSAs", 30 rows, open beside it; Grace has Edit on it. When she sends 2 PDFs and 1 .xlsx price list and picks Add to Supplier MSAs (Recommended) on the card. Then Clavia says "Added 2 documents to Supplier MSAs. I’m filling in every column for them now." and says it left 1 file out (legal-review-table.start-from-sent-documents.t.files-left-out); the table has 32 rows, the 2 PDFs last; the .xlsx is not a row and stays in the chat as she sent it; read back: the list's Documents cell for "Supplier MSAs" reads 32.

#### legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row · No file sent is a PDF, DOC or DOCX
**When** a Legal person sends files in a chat and none of them is a PDF, DOC or DOCX, **the system shall** make no table and add no row, keep the files in the chat as they were sent, say how many files it left out (legal-review-table.start-from-sent-documents.t.files-left-out), and ask for PDF, DOC or DOCX documents with the line of B2.1 row 10 (kind.review-home-message.review-with-no-documents).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.only-images-sent: Given Grace attaches 2 JPG photos of a contract on Home and nothing else. When she sends them. Then no row can be made from either photo; both stay in the chat as she sent them; no table is made, Clavia says it left 2 files out and asks "Which documents would you like to review?" with the rest of B2.1 row 10's line; read back: Grace reloads the chat; both photos are in it as she sent them, and no row was made of either.

#### legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words · Sent from Home: a new chat, and the table at once
**When** a Legal person sends documents from Home, **the system shall** open a new chat named from the words sent, cut short, or "New Review Table" when no words were sent, and make the table at once, with no card asking "Put these documents in a review table?" first; unless none of the files sent is a PDF, DOC or DOCX, which is legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row.
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.three-ndas-from-home: Given Grace is on Home; she attaches 3 NDAs, each with a different counterparty. When she sends them with "Which of these renew automatically?". Then a new chat opens, named from her words cut short; no "Put these documents in a review table?" card shows; the table "NDA review" opens beside the chat with 3 rows; Grace owns it, it is Active, and General access reads Restricted with nobody else listed in Share; read back: Grace opens Review Tables; "NDA review" is on the list, Status Active, Owner Grace (You), Documents 3.
- Example legal-review-table.start-from-sent-documents.x.no-words-sent: Given Grace attaches 2 DOCX supplier agreements on Home and types nothing. When she sends them. Then the new chat is named "New Review Table"; the table is made at once, and Clavia asks what to look for with the question card (legal-review-column.add-first-columns-from-the-card); read back: Grace's History lists the chat as "New Review Table".

#### legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens · With documents in hand, Clavia makes the table and opens it
**When** Clavia has the documents for a new table, **the system shall** make the table in the chat it was asked in, owned by the person who asked, Active, with General access restricted and shared with nobody yet, name it (legal-review-table.r.clavia-names-the-table-in-this-order), make a row of each document (legal-review-row.add-from-the-computer), add any chosen template's columns first and then the first columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card), and open it beside the chat (legal-review-chat.open-a-table).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.three-ndas-from-home: Given Grace is on Home; she attaches 3 NDAs, each with a different counterparty. When she sends them with "Which of these renew automatically?". Then a new chat opens, named from her words cut short; no "Put these documents in a review table?" card shows; the table "NDA review" opens beside the chat with 3 rows; Grace owns it, it is Active, and General access reads Restricted with nobody else listed in Share; read back: Grace opens Review Tables; "NDA review" is on the list, Status Active, Owner Grace (You), Documents 3.
- Example legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat: Given the chat holds "Supplier renewals"; Grace sends 3 DPAs. When she picks Start a new table on the card. Then a new table "DPA review" is made in the same chat and opens beside it; the switcher lists both tables; "Supplier renewals" keeps its 40 rows; read back: Grace reopens the chat from History; its switcher lists "Supplier renewals" and "DPA review".

#### legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new · In a chat that holds a table, the card asks: add, or a new table
**When** documents are sent, or a new search is asked, in a chat that already holds a review table, unless none of the files sent is a PDF, DOC or DOCX (legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row), **the system shall** ask on the question card "Add these to <table>, or start a new table?" with Add to <table> (Recommended) and Start a new table; Add to <table> adds each PDF, DOC and DOCX sent as a row of the table open beside the chat (legal-review-row.add-from-the-computer), leaves every other file out as legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows says, and says legal-review-table.start-from-sent-documents.t.added-n-documents-to with N the number of rows it made, and Start a new table makes a new table in the same chat and opens it.
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.add-to-supplier-renewals: Given the chat holds "Supplier renewals", 40 rows and 3 columns, open beside it; Grace has Edit on it. When she sends 2 more PDFs and picks Add to Supplier renewals (Recommended) on the card. Then Clavia says "Added 2 documents to Supplier renewals. I’m filling in every column for them now."; the table has 42 rows, the 2 new ones last; no new table is made; read back: the list's Documents cell for "Supplier renewals" reads 42.
- Example legal-review-table.start-from-sent-documents.x.start-a-new-table-in-the-chat: Given the chat holds "Supplier renewals"; Grace sends 3 DPAs. When she picks Start a new table on the card. Then a new table "DPA review" is made in the same chat and opens beside it; the switcher lists both tables; "Supplier renewals" keeps its 40 rows; read back: Grace reopens the chat from History; its switcher lists "Supplier renewals" and "DPA review".
- Example legal-review-table.start-from-sent-documents.x.a-spreadsheet-sent-to-a-table: Given the chat holds "Supplier MSAs", 30 rows, open beside it; Grace has Edit on it. When she sends 2 PDFs and 1 .xlsx price list and picks Add to Supplier MSAs (Recommended) on the card. Then Clavia says "Added 2 documents to Supplier MSAs. I’m filling in every column for them now." and says it left 1 file out (legal-review-table.start-from-sent-documents.t.files-left-out); the table has 32 rows, the 2 PDFs last; the .xlsx is not a row and stays in the chat as she sent it; read back: the list's Documents cell for "Supplier MSAs" reads 32.

#### legal-review-table.start-from-sent-documents.r.words-sent-documents-read-find-ask · Words sent with documents say what to find only when they ask something
**When** words are sent with the documents, **the system shall** read them as what to find in the documents when they ask something (a question, a topic, "find the notice period"), and as nothing to find when they only hand the documents over ("review these", "put these in a table", "here are the contracts"), and the first columns then follow from what they ask (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.find-the-notice-period: Given Grace attaches 6 supplier agreements on Home. When she sends them with "find the notice period". Then the table is made with a Notice period column, read for all 6 rows at once (legal-review-column.add-first-columns-from-the-request); read back: Grace reopens the table; its only column is Notice period.
- Example legal-review-table.start-from-sent-documents.x.review-these: Given Grace attaches 6 supplier agreements on Home. When she sends them with "review these". Then the table opens with 6 rows and no columns; Clavia asks what to look for on the question card, with 1 to 3 suggested columns.

#### legal-review-table.start-from-sent-documents.r.start-in-chat-with-documents · Start in chat with documents makes the table as Home does
**When** a person sends Start in chat from the Create page with documents added, **the system shall** make the table as for documents sent on Home (legal-review-table.start-from-sent-documents.r.sent-home-new-chat-named-words); with words only and no documents, the start is a search of the Repository (legal-review-table.search-for-documents).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.create-page-with-two-uploads: Given Matt, a Legal Admin, is on the Create page after New Review Table › Start in chat. When he uploads 2 PDFs with Upload files, types "liability caps" and presses Send. Then a new chat opens with his words as its first message, and the table is made at once with 2 rows and a Liability cap column; read back: Matt's Review Tables list shows the new table with Documents 2.

#### legal-review-table.start-from-sent-documents.r.repository-documents-become-the-rows · Start from the Repository: the chosen documents are the rows
**When** a person sends Start from the Repository from the Create page, **the system shall** make a row of each Repository document they chose, as a link to that document (legal-review-row.f.repository-document), and add the first columns after any chosen template's columns (legal-review-column.add-first-columns-from-the-request or legal-review-column.add-first-columns-from-the-card).
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.eight-dpas-from-the-repository: Given Matt picks 8 DPAs in the Repository picker after New Review Table › Start from the Repository, and the chip "8 documents from the Repository" is on the Create page. When he presses Send with no words. Then the chat's first message reads "Set up a review table for these 8 documents from the Repository." with the documents as chips; the table has 8 rows, each a link to its Repository document, and Clavia asks for the first columns on the card; read back: Matt opens a row's document from the table; it is the Repository's own DPA, not a copy.

#### legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table · A start that fails part way keeps the table and offers to try that step again
**If** Clavia has made a new table but a later step of the start fails (its rows, a template's columns or the first columns can't be added), **then the system shall** keep the table with what was added, and Clavia shall say what failed and offer to try that step again, with Try again.
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.the-first-columns-fail: Given Matt sends three NDAs on Home; the table is made with its 3 rows, and adding the first columns fails. When Clavia's reply ends. Then the table stays, beside the chat, with its 3 rows and no columns; Clavia says it couldn't add the first columns, with Try again; read back: Matt presses Try again; the first columns are added, and reloading shows one table, not two.

#### legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working · A lost answer keeps Clavia working, then one short error with Try again
**If** the answer to a start is lost (a timeout, a 502 or 504) while the table may still be made, **then the system shall** keep the reply showing Clavia working (its Thoughts) while it looks again for up to 30 seconds; show the table's card if the table lands; and only if it has not, end the reply with one short error in place, with Try again there, keeping the person's message as sent, as the chat apps of large models (Claude, ChatGPT) do.
- Status: decided.
- Example legal-review-table.start-from-sent-documents.x.a-504-then-the-table-lands: Given Matt sends three NDAs on Home and the start's answer comes back as a 504, while the table is still being made. When the table lands 12 seconds later. Then the reply keeps showing Clavia working, with no error, until the table's card shows; had nothing landed in 30 seconds, the reply would end with one short error and Try again, and Matt's message would stay as sent; read back: Matt reloads the chat; it holds one table card and his message.

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **keep**. The chat the documents were sent in (or the new chat Home opens) holds the table from now on and shows its card; nothing else of the chat changes.
  - Rule [legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · With documents in hand, Clavia makes the table and opens it (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A new table has no assigned rows; nobody is part way through reviewing it.

## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 11. Documents sent with or without words (kind.review-home-message.documents-sent): the 11. Documents sent with or without words kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.documents-sent](../part-10-review-tables/kinds-review-home-message.md).
- Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed (kind.review-table-card.add-these-or-start-a-new-table): the Add these to <table>, or start a new table? — documents or a new review request in a chat that has a table; Add to <table> (Recommended), Start a new table; needed, fixed kind on Every question card Clavia asks with in Review tables. Home: [kind.review-table-card.add-these-or-start-a-new-table](../part-10-review-tables/kinds-review-table-card.md).
- Adding rows… / Added rows: N documents to <table> · N rows (kind.review-thoughts-step.added-rows): the Adding rows… / Added rows: N documents to <table> · N rows kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.added-rows](../part-10-review-tables/kinds-review-thoughts-step.md).
- Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) (kind.review-thoughts-step.read-the-documents): the Reading the documents… / Read the documents: <N documents or name> (up to 6 names when a table is made) kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.read-the-documents](../part-10-review-tables/kinds-review-thoughts-step.md).

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **copy**: n/a, a start makes a new table from documents; copying a table is legal-review-table.duplicate.
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- **empty-files**: [legal-review-table.start-from-sent-documents.r.no-sent-file-can-be-a-row](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · No file sent is a PDF, DOC or DOCX (decided).
- **empty-input**: [legal-review-table.start-from-sent-documents.x.no-words-sent](../part-10-review-tables/legal-review-table/start-from-sent-documents.md). Given Grace attaches 2 DOCX supplier agreements on Home and types nothing. When she sends them. Then the new chat is named "New Review Table"; the table is made at once, and Clavia asks what to look for with the question card (legal-review-column.add-first-columns-from-the-card); read back: Grace's History lists the chat as "New Review Table".
- **lands-where**: [legal-review-table.start-from-sent-documents.r.with-documents-the-table-is-made-and-opens](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · With documents in hand, Clavia makes the table and opens it (decided).
- **lost-answer**: [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A lost answer keeps Clavia working, then one short error with Try again (decided).
- **non-legal**: [conv.review-table-chat.r.never-for-a-non-legal-person](../conventions/review-table-chat.md) · A request over several documents is offered a table only for a Legal person (decided).
- **outside**: n/a, nothing is sent out of the app; the documents become rows of the table (legal-review-row.add-from-the-computer).
- **part-done**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **read-cap**: n/a, it reads only which tables the one chat already holds, a handful, to ask the card; no list is paged.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- **time**: n/a, the table is made at once; no date or timer changes what it does.
- **too-many**: [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- **who-may**: [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 8. Where the screen says something else

- screen.question-card.option shows: Added N documents to <table>. I’m filling in every column for them now.. What really happens: every PDF, DOC and DOCX sent becomes a row at the end of the table open beside the chat, N counting those rows (a file already in the table is added again), any other file is left out and said (legal-review-table.start-from-sent-documents.t.files-left-out), and a reading of every existing column starts for the new rows only (rule [legal-review-table.start-from-sent-documents.r.in-a-chat-with-a-table-the-card-asks-add-or-new](../part-10-review-tables/legal-review-table/start-from-sent-documents.md)).
- screen.composer.send shows: N files weren’t added: only PDF, DOC and DOCX can be rows.. What really happens: the table is made, or the rows added, from the PDF, DOC and DOCX files alone; each other file stays in the chat as it was sent, and N counts those files (rule [legal-review-table.start-from-sent-documents.r.only-pdf-doc-and-docx-become-rows](../part-10-review-tables/legal-review-table/start-from-sent-documents.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- [conv.review-table-chat.r.never-for-a-non-legal-person](../conventions/review-table-chat.md) · A request over several documents is offered a table only for a Legal person (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.r.the-server-checks-every-action](../part-10-review-tables/legal-review-table/00-about.md) · The server checks every action (decided).
- [legal-review-table.r.at-most-10000-documents](../part-10-review-tables/legal-review-table/00-about.md) · At most 10,000 documents in a table (decided).
- [legal-review-table.r.for-the-legal-team-only](../part-10-review-tables/legal-review-table/00-about.md) · Review tables are for the Legal team only (decided).

## 10. Open questions on the way

- [q.legal-review-table-files-left-out-words](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, answered): When Clavia makes a table from documents sent on Home and some are not PDF, DOC or DOCX, what words does it use for the files it left out? If no answer: N files weren’t added: only PDF, DOC and DOCX can be rows..
- [q.legal-review-table-no-sent-file-can-be-a-row](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, answered): A Legal person sends only files that cannot be rows (say a .pptx and a .png), on Home or in a chat that holds a table. B2.6 makes a table at once, but rows-only leaves it no row. What happens? If no answer: no table is made and no row added; Clavia says it left the N files out and asks for PDF, DOC or DOCX documents with B2.1 row 10's line.
- [q.legal-review-table-start-answer-lost](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, answered): The answer to a start is lost (a timeout, a 502 or 504) while the table may still be made. What does the chat show, and how long does it look again? If no answer: Clavia keeps working in Thoughts and looks again for up to 30 seconds; a table that lands shows its card, and only then does it say it couldn't set up the table, with Try again.
- [q.legal-review-table-start-stops-part-way](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) (two-way door, answered): Clavia has made a new table but a later step fails (its rows, a template's columns or the first columns can't be added). What is left? If no answer: the table stays with what was added, and Clavia says what failed and offers to try that step again.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
