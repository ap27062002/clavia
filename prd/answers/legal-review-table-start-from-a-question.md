---
id: book.answer-legal-review-table-start-from-a-question
kind: generated
title: What happens when someone does this: Make a review table from a question, from the Start in chat page
status: generated
---

# What happens when: Make a review table from a question, from the Start in chat page

Action `legal-review-table.start-from-a-question`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-table/start-from-a-question.md](../part-10-review-tables/legal-review-table/start-from-a-question.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Build table and answer, with N documents · N columns beside it; off while no document is ticked" on Proposed columns, in Clavia's reply: I'll add these columns to answer it (ours: under the cards, after I'll add these columns to answer it); the action Ask a question on the Start in chat page, which starts a table from it.
- **Where the code starts it:** `screen.review-question-page.send`, `screen.review-proposed-columns.build`.
- **Its own rules:** 7 (7 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 1 rows.
- **At a glance:** legal-review-table.l.chat → keep; people in legal-review-row.s.assigned → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

New review table › Start in chat is question-first (dec.2026-12-02.start-in-chat-is-question-first). The person asks
one question on the Start in chat page (legal-review-chat.send-from-the-question-page), and this page holds what Clavia
then does. It searches the Repository, and an outside folder only when the question names one (the scope reads All sources) and says what it found, such as
Found 6 NDAs in 2 …. It lists the documents found, every one ticked, and the person can untick any of them. It then says
I'll add these columns to answer it, with one card per column (its name and question), each with a × that takes it
away. Then it makes the table: the documents still ticked are its rows, the columns still there are its first columns,
read at once (legal-review-column.add-first-columns-from-the-request), and the table opens beside the chat
(legal-review-chat.open-a-table). All sources is the Repository, and an outside folder only when the question names
it; the table is made on a press of Build table and answer; Clavia proposes the topics' columns and one that holds the
question itself (round 2 of the request). Nothing of it is built
(`ours: no-code-yet`).

Start from a template keeps the Create page (legal-review-chat.send-from-the-create-page); Start from the Repository is
no longer a way to start, as Start in chat already searches the Repository, and a folder the question names
(dec.2026-12-02.new-review-table-has-two-ways).

(from [part-10-review-tables/legal-review-table/start-from-a-question.md](../part-10-review-tables/legal-review-table/start-from-a-question.md))

## 2. Rules it follows

#### legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked · Clavia says what it found and lists every document ticked
**When** a question is sent from the Start in chat page, **the system shall** search the sources, say what it found, as legal-review-table.start-from-a-question.t.found-n-documents, and list the documents found with every one ticked; the person can untick any of them (screen.review-found-documents.tick), and tick it again, until the table is made.
- Status: decided.
- Example legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days: Given Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources; 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs". When she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer. Then a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched; Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×; Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat; read back: Grace opens Review tables; the new table is on her list with 6 documents.
- Example legal-review-table.start-from-a-question.x.grace-unticks-two: Given Clavia listed 6 NDAs found for Grace's question, all ticked. When she unticks Gale NDA and Ridge NDA; Build table and answer reads 4 documents beside it, and she presses it. Then the table has 4 rows; Gale NDA and Ridge NDA are not in it; read back: the list's Documents cell for the new table reads 4, and the Repository still holds all 6 NDAs.

#### legal-review-table.start-from-a-question.r.all-sources-is-searched · All sources searches the Repository, and an outside folder only when the question names it
**When** Clavia searches for a question sent from the Start in chat page, **the system shall** search the Repository (signed documents only; the Vault too once it exists), and search a SharePoint, Google Drive, OneDrive or Dropbox folder only when the question names that folder, matching its files by file and folder names only as legal-review-table.start-from-found-documents.r.named-sharepoint-google-drive-folder-order does; it reads the question as a search the way legal-review-table.search-for-documents reads words (a type, counterparties, a date window, topics kept as what to find). The scope reads All sources and is not changed on the page.
- Status: decided.
- Example legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days: Given Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources; 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs". When she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer. Then a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched; Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×; Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat; read back: Grace opens Review tables; the new table is on her list with 6 documents.
- Example legal-review-table.start-from-a-question.x.a-named-folder-is-searched: Given the Repository holds 6 signed NDAs; the SharePoint folder "Legal / NDAs", which Grace may read, holds 2 NDA drafts. When she asks "which NDAs in the SharePoint folder Legal / NDAs are one-way?". Then Clavia searches the Repository and the named folder, matching the folder's files by their names, and lists what it found, ticked; read back: after Build table and answer, the table's Source on the list names each way its rows came in.

#### legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards · Clavia proposes the columns as cards, each with a ×
**When** Clavia has listed the documents it found, **the system shall** say legal-review-table.start-from-a-question.t.ill-add-these-columns and show one card per column it will add, with the column's name and its question, each with a × (screen.review-proposed-columns.remove) that takes that column away before the table is made.
- Status: decided.
- Example legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days: Given Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources; 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs". When she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer. Then a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched; Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×; Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat; read back: Grace opens Review tables; the new table is on her list with 6 documents.
- Example legal-review-table.start-from-a-question.x.grace-removes-governing-law: Given Clavia proposed the columns Counterparty, Renewal date, Notice period and Governing law as cards. When Grace presses × on Governing law, then Build table and answer. Then the Governing law card goes at once; the table is made with Counterparty, Renewal date and Notice period, and no Governing law column; read back: Grace reopens the table; it has those 3 columns.

#### legal-review-table.start-from-a-question.r.which-columns-are-proposed · Clavia proposes the topics' columns and one column that holds the question
**When** Clavia proposes the columns for a question, **the system shall** propose the columns the question's topics need (legal-review-column.add-first-columns-from-the-request.r.columns-topic-question-needs-topic-clavia), each with a ×, plus one column holding the person's own question, marked Answers your question, with no ×.
- Status: decided.
- Example legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days: Given Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources; 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs". When she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer. Then a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched; Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×; Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat; read back: Grace opens Review tables; the new table is on her list with 6 documents.

#### legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept · The table is made from the documents still ticked and the columns still there
**When** the person presses Build table and answer (screen.review-proposed-columns.build), shown with N documents · N columns beside it, **the system shall** make the table in the chat the question was asked in, owned by the person who asked, Active, restricted and shared with nobody yet, with the documents still ticked as its rows in the order found and the proposed columns still there as its first columns, read at once (legal-review-column.add-first-columns-from-the-request), name it (legal-review-table.r.clavia-names-the-table-in-this-order) and open it beside the chat (legal-review-chat.open-a-table).
- Status: decided.
- Example legal-review-table.start-from-a-question.x.ndas-renewing-in-90-days: Given Grace Coleman, a Legal Senior, is on the Start in chat page; the scope reads All sources; 6 signed NDAs that renew in the next 90 days are in the Repository; 2 more NDA drafts sit in a SharePoint folder "Legal / NDAs". When she asks "which NDAs renew in the next 90 days?" and sends it, then presses Build table and answer. Then a new chat opens with her question; Clavia searches the Repository only, as the question names no folder, says Found 6 NDAs in the Repository and lists the 6 NDAs, every one ticked; the SharePoint drafts are not searched; Clavia says I'll add these columns to answer it, with one card per topic column, each with its name, its question and a ×, and one card holding her question, marked Answers your question, with no ×; Build table and answer shows 6 documents · N columns beside it; on the press the table has 6 rows and those columns, is owned by Grace, Active and Restricted, and opens beside the chat; read back: Grace opens Review tables; the new table is on her list with 6 documents.
- Example legal-review-table.start-from-a-question.x.grace-unticks-two: Given Clavia listed 6 NDAs found for Grace's question, all ticked. When she unticks Gale NDA and Ridge NDA; Build table and answer reads 4 documents beside it, and she presses it. Then the table has 4 rows; Gale NDA and Ridge NDA are not in it; read back: the list's Documents cell for the new table reads 4, and the Repository still holds all 6 NDAs.

#### legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept · Nothing found, too many found, or nothing left ticked
**If** the search finds nothing, **then the system shall** say so and ask again; **if** it finds more than 10,000 documents, list nothing and ask the person to narrow the question (as a search on Home does: legal-review-table.search-for-documents.r.nothing-found, legal-review-table.search-for-documents.r.over-10000-found-no-card); and **if** the person unticks every document, keep Build table and answer off, so no empty table is made.
- Status: decided.
- Example legal-review-table.start-from-a-question.x.nothing-found: Given no document in the Repository is a franchise agreement. When she asks "which franchise agreements end this year?". Then Clavia says it found nothing and asks her again; no list, no cards and no Build table and answer show, and no table is made; read back: Grace's list has no new table.
- Example legal-review-table.start-from-a-question.x.nothing-left-ticked: Given Clavia listed 3 NDAs for Grace's question, all ticked. When she unticks all 3. Then Build table and answer turns off, reading 0 documents beside it, and no table is made; read back: Grace's list has no new table.

#### legal-review-table.start-from-a-question.r.legal-people-only · Only Legal people start a table from a question
**If** someone who is not a Legal person reaches the Start in chat page or sends a question to it, **then the system shall** show them no page and refuse the call on the server, as every review-table start does (legal-review-table.r.for-the-legal-team-only).
- Status: decided.
- Example legal-review-table.start-from-a-question.x.priya-has-no-page: Given Priya is a Non-legal Senior; she has no Review tables in her rail. When a question is sent to the Start in chat page in her name, straight to the server. Then the server refuses it and no table is made; read back: no review table names Priya as its owner.

## 3. What happens to linked things

### Links this action changes

- **legal-review-table.l.chat** (legal-review-table → legal-review-chat): **keep**. The new chat Send opened holds the table from now on and shows its card, once Build table and answer makes it.
  - Rule [legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · The table is made from the documents still ticked and the columns still there (its words are above).

## 4. People part way through

- **Assigned to a person to review on legal-review-row** (`legal-review-row.s.assigned`): **keep**. A new table has no assigned rows.

## 5. Step kinds and triggers it reaches

Step kinds, content kinds and filters that store a link it reaches (section 3 says what happens to each link):

- legal-review-table.l.chat: a review table, opened beside its chat (kind.chat-artifact.review-table).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **changed-while-open**: n/a, a create; the found list and the column cards change only by the asker's own unticks and ×.
- **copy**: n/a, a question makes a new table; copying a table is legal-review-table.duplicate.
- **deleted-link**: [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- **empty-input**: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Nothing found, too many found, or nothing left ticked (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **lands-where**: [legal-review-table.start-from-a-question.r.the-table-is-made-from-what-is-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · The table is made from the documents still ticked and the columns still there (decided).
- **lost-answer**: [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A lost answer keeps Clavia working, then one short error with Try again (decided).
- **outside**: [legal-review-table.start-from-a-question.r.all-sources-is-searched](../part-10-review-tables/legal-review-table/start-from-a-question.md) · All sources searches the Repository, and an outside folder only when the question names it (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [legal-review-table.start-from-a-question.r.all-sources-is-searched](../part-10-review-tables/legal-review-table/start-from-a-question.md) · All sources searches the Repository, and an outside folder only when the question names it (decided).
- **part-done**: [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- **read-cap**: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Nothing found, too many found, or nothing left ticked (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.start-from-a-question.r.legal-people-only](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Only Legal people start a table from a question (decided).
- **time**: n/a, a date window in the question is read as legal-review-table.search-for-documents reads it (legal-review-table.start-from-a-question.r.all-sources-is-searched); nothing waits on a timer.
- **who-may**: [legal-review-table.start-from-a-question.r.legal-people-only](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Only Legal people start a table from a question (decided).

## 8. Where the screen says something else

- screen.review-question-page.send shows: Found N <kind> in N … (for example Found 6 NDAs in 2 …). What really happens: the first number counts the documents found and listed, every one ticked; the end names where they were found: the Repository, or a folder the question named (legal-review-table.start-from-a-question.r.all-sources-is-searched) (rule [legal-review-table.start-from-a-question.r.clavia-says-what-it-found-and-lists-it-ticked](../part-10-review-tables/legal-review-table/start-from-a-question.md)).
- screen.review-question-page.send shows: I'll add these columns to answer it. What really happens: the cards under it are the columns the table will be made with, unless their × takes them away (rule [legal-review-table.start-from-a-question.r.clavia-proposes-columns-as-cards](../part-10-review-tables/legal-review-table/start-from-a-question.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-table.start-from-sent-documents.r.a-start-that-fails-part-way-keeps-the-table](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A start that fails part way keeps the table and offers to try that step again (decided).
- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.start-from-sent-documents.r.a-lost-answer-keeps-clavia-working](../part-10-review-tables/legal-review-table/start-from-sent-documents.md) · A lost answer keeps Clavia working, then one short error with Try again (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).

## 10. Open questions on the way

- [q.legal-review-table-question-all-sources](../part-10-review-tables/legal-review-table/start-from-a-question.md) (one-way door, answered): The Start in chat page's scope reads All sources, and Start in chat searches every source. Which sources does it search for a person, and can the person narrow the scope? Searching SharePoint, Google Drive, OneDrive or Dropbox reads files of an outside system through the company connection. If no answer: wait.
- [q.legal-review-table-question-how-the-table-is-made](../part-10-review-tables/legal-review-table/start-from-a-question.md) (two-way door, answered): After Clavia lists the documents and proposes the columns, the request says "Then it makes the table." Is the table made on a press, so unticks and × land first, or at once? If no answer: on a press of Build table and answer, as the design draws, with N documents · N columns beside it counting what is still ticked and kept.
- [q.legal-review-table-question-nothing-or-too-many](../part-10-review-tables/legal-review-table/start-from-a-question.md) (two-way door, answered): The search for a question finds nothing, finds more than 10,000 documents, or the person unticks every document. What does Clavia do? If no answer: as a search on Home: nothing found says so and asks for the question again; over 10,000 found lists nothing and asks to narrow it; with no document ticked the table cannot be made.
- [q.legal-review-table-question-the-proposed-columns](../part-10-review-tables/legal-review-table/start-from-a-question.md) (two-way door, answered): Which columns does Clavia propose for a question, and is the column that answers the question itself always kept? The design marks one card Answers your question and gives it no ×. If no answer: the columns the question's topics need (kinds-review-column-topic, as add-first-columns-from-the-request picks them), plus one column whose question is the person's own, marked Answers your question, with no ×; Clavia answers from it once read.

See also: [the legal-review-table page](../part-10-review-tables/legal-review-table/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
