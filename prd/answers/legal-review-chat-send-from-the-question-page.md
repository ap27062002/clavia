---
id: book.answer-legal-review-chat-send-from-the-question-page
kind: generated
title: What happens when someone does this: Ask a question on the Start in chat page, which starts a table from it
status: generated
---

# What happens when: Ask a question on the Start in chat page, which starts a table from it

Action `legal-review-chat.send-from-the-question-page`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/send-from-the-question-page.md](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "an example question to start from" on Start in chat page: What do you want to find out? (ours: under the scope, a few); "Send" on Start in chat page: What do you want to find out? (ours: the ask box's corner).
- **Where the code starts it:** `screen.review-question-page.send`, `screen.review-question-page.example`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

New review table › Start in chat opens the Start in chat page, which is question-first
(dec.2026-12-02.start-in-chat-is-question-first). Its title is What do you want to find out?, with the line Ask a
question about your contracts. Clavia finds the ones that matter, sets up the columns and answers. It has one ask box;
under it is the scope, which reads All sources, and a few example questions to start from. Send hands the question to
legal-review-table.start-from-a-question, which searches, lists what it found, proposes the columns and makes the table.
Send opens a new chat with the question as its first message, and Clavia's steps are its replies there; an example
question is sent at once; Send is off with no words; and what was typed is kept as a draft in the browser (round 2). The Create page stays for
Start from a template only (legal-review-chat.send-from-the-create-page). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/send-from-the-question-page.md](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md))

## 2. Rules it follows

#### legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out · The Start in chat page: its title, line, ask box, scope and examples
**While** the Start in chat page is open, **the system shall** show the title legal-review-chat.send-from-the-question-page.t.what-do-you-want-to-find-out, the line legal-review-chat.send-from-the-question-page.t.ask-a-question, one ask box (screen.review-question-page.ask-box), under it the scope reading All sources (screen.review-question-page.scope), and a few example questions to start from (screen.review-question-page.example).
- Status: decided.
- Example legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas: Given Grace Coleman, a Legal Senior, picks New review table › Start in chat on the Review tables list. When she reads the page, types "which NDAs renew in the next 90 days?" and presses Send. Then the page read What do you want to find out? and Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers., with one ask box, All sources under it and a few example questions; Clavia searches and says what it found (legal-review-table.start-from-a-question); read back: once the table is made, Grace finds it on her Review tables list.

#### legal-review-chat.send-from-the-question-page.r.send-starts-the-table-from-the-question · Send starts a table from the question
**When** a Legal person presses Send on the Start in chat page with a question in the box, **the system shall** start legal-review-table.start-from-a-question with that question.
- Status: decided.
- Example legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas: Given Grace Coleman, a Legal Senior, picks New review table › Start in chat on the Review tables list. When she reads the page, types "which NDAs renew in the next 90 days?" and presses Send. Then the page read What do you want to find out? and Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers., with one ask box, All sources under it and a few example questions; Clavia searches and says what it found (legal-review-table.start-from-a-question); read back: once the table is made, Grace finds it on her Review tables list.

#### legal-review-chat.send-from-the-question-page.r.where-the-question-goes · Send opens a new chat with the question, and Clavia's steps are its replies
**When** Send is pressed on the Start in chat page, **the system shall** open a new chat with the question as its first message; Clavia's steps (what it found, the columns it will add, Build table and answer) are its replies there, and the table opens beside that chat.
- Status: decided.
- Example legal-review-chat.send-from-the-question-page.x.grace-asks-about-ndas: Given Grace Coleman, a Legal Senior, picks New review table › Start in chat on the Review tables list. When she reads the page, types "which NDAs renew in the next 90 days?" and presses Send. Then the page read What do you want to find out? and Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers., with one ask box, All sources under it and a few example questions; Clavia searches and says what it found (legal-review-table.start-from-a-question); read back: once the table is made, Grace finds it on her Review tables list.

#### legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft · An example question, an empty box and a draft
**When** the person presses an example question, **the system shall** send it at once, as if typed and sent; **while** the box is empty or holds spaces only, keep Send off; and **when** the person leaves the page without sending, keep what was typed as a draft in that browser.
- Status: decided.
- Example legal-review-chat.send-from-the-question-page.x.only-spaces: Given the Start in chat page's box holds three spaces. When Grace looks at Send. Then nothing is searched and no table is made; read back: Grace opens Review tables; no new table is on her list.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **call-fails**: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Which table start the send begins (decided).
- **changed-while-open**: n/a, the page shows no table or record another person can change.
- **copy**: n/a, a send starts a new table; it copies nothing.
- **deleted-link**: n/a, the page links to nothing; a document found and gone before the table is made is legal-review-row.r.a-gone-repository-document-leaves-the-row-marked.
- **empty-input**: [legal-review-chat.send-from-the-question-page.r.examples-empty-box-and-draft](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md) · An example question, an empty box and a draft (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **lands-where**: [legal-review-chat.send-from-the-question-page.r.where-the-question-goes](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md) · Send opens a new chat with the question, and Clavia's steps are its replies (decided).
- **outside**: [legal-review-table.start-from-a-question.r.all-sources-is-searched](../part-10-review-tables/legal-review-table/start-from-a-question.md) · All sources searches the Repository, and an outside folder only when the question names it (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [legal-review-table.start-from-a-question.r.all-sources-is-searched](../part-10-review-tables/legal-review-table/start-from-a-question.md) · All sources searches the Repository, and an outside folder only when the question names it (decided).
- **part-done**: [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Which table start the send begins (decided).
- **read-cap**: [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Nothing found, too many found, or nothing left ticked (decided).
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [legal-review-table.start-from-a-question.r.legal-people-only](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Only Legal people start a table from a question (decided).
- **time**: n/a, nothing waits on a timer; a date window in the question is read by the search (legal-review-table.start-from-a-question.r.all-sources-is-searched).
- **who-may**: [legal-review-table.start-from-a-question.r.legal-people-only](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Only Legal people start a table from a question (decided).

## 8. Where the screen says something else

- screen.review-question-page.ask-box shows: What do you want to find out?. What really happens: the page's title; the question typed under it is what Clavia searches for and answers (rule [legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md)).
- screen.review-question-page.ask-box shows: Ask a question about your contracts. Clavia finds the ones that matter, sets up the columns and answers.. What really happens: Clavia searches the sources, lists the documents it found, proposes the columns and makes the table (legal-review-table.start-from-a-question) (rule [legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md)).
- screen.review-question-page.scope shows: All sources. What really happens: the question is searched in the Repository, and in an outside folder only when the question names it (legal-review-table.start-from-a-question.r.all-sources-is-searched) (rule [legal-review-chat.send-from-the-question-page.r.the-page-asks-what-you-want-to-find-out](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.send-from-the-create-page.r.send-opens-a-new-chat](../part-10-review-tables/legal-review-chat/send-from-the-create-page.md) · Which table start the send begins (decided).
- [legal-review-row.r.a-gone-repository-document-leaves-the-row-marked](../part-10-review-tables/legal-review-row/00-about.md) · A row whose Repository document is gone stays, marked No longer in the Repository (decided).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [legal-review-table.start-from-a-question.r.all-sources-is-searched](../part-10-review-tables/legal-review-table/start-from-a-question.md) · All sources searches the Repository, and an outside folder only when the question names it (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [legal-review-table.start-from-a-question.r.nothing-found-too-many-or-nothing-kept](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Nothing found, too many found, or nothing left ticked (decided).
- [legal-review-table.start-from-a-question.r.legal-people-only](../part-10-review-tables/legal-review-table/start-from-a-question.md) · Only Legal people start a table from a question (decided).

## 10. Open questions on the way

- [q.legal-review-chat-question-page-examples-and-draft](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md) (two-way door, answered): On the Start in chat page, what does pressing an example question do; is Send off while the box is empty or holds spaces only; and is what was typed kept as a draft when the person leaves? If no answer: an example is sent as the question at once, as the design draws; Send is off with no words; what was typed is kept as a draft for that person in their browser, as on the Create page.
- [q.legal-review-chat-question-page-opens-a-chat](../part-10-review-tables/legal-review-chat/send-from-the-question-page.md) (two-way door, answered): Send on the Start in chat page: does it open a new chat with the question as its first message, so the found list, the column cards and then the table sit in that chat as the Create page's Send does, or do Clavia's steps show on the page itself until the table is made? If no answer: a new chat with the question as its first message, as the Create page's Send; Clavia's steps are its replies, and the table opens beside it.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
