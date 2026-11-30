---
id: book.answer-legal-review-chat-ask-for-documents
kind: generated
title: What happens when someone does this: Ask for the documents to review, on Home
status: generated
---

# What happens when: Ask for the documents to review, on Home

Action `legal-review-chat.ask-for-documents`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/ask-for-documents.md](../part-10-review-tables/legal-review-chat/ask-for-documents.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 8. A named company that has no documents in the Repository kind on What Clavia does with each kind of message on Home, for review tables; the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

On Home a Legal person names a company that has no documents in the Repository (row 8 of kind.review-home-message),
or asks to review documents with none attached and nothing to search for (row 10). Clavia says so and asks for the
documents. After row 10 it highlights the ask box's + until it is used, and the next documents the person sends
carry on with this request, and a table is made from them (legal-review-table.start-from-sent-documents). After
row 8 Clavia only says so. The + is not highlighted, and documents sent next start a table of their own
(legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company). The reply is part-1's message
(chat-thread.ask); this page writes nothing of its own. A Non-legal person's request to review is answered by
legal-review-chat.answer-a-non-legal-person. Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/ask-for-documents.md](../part-10-review-tables/legal-review-chat/ask-for-documents.md))

## 2. Rules it follows

#### legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said · A named company with no documents is said, and the documents asked for
**When** a Legal person's message on Home names a company that has no document in the Repository they may open, **the system shall** reply with legal-review-chat.ask-for-documents.t.no-documents-with-that-company, with the name as they wrote it, and make no table; nothing more follows (legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company).
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.ask-for-documents.x.no-documents-with-orion: Given the Repository holds no document with Orion Logistics. When Grace Coleman, Legal Senior, sends "review the Orion Logistics contracts" on Home. Then Clavia replies I couldn’t find any documents with Orion Logistics in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document.; no table is made; the + is not highlighted; Grace then sends 3 PDFs with no words: a table of 3 rows is made from them as from any documents sent, and the Orion Logistics request is not carried into it.

#### legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company · After a company with no documents, Clavia only says it
**When** Clavia has said a named company has no documents in the Repository (legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said), **the system shall** do nothing more: it shall not highlight the ask box's + (screen.composer.plus), and documents sent next in the chat start a table of their own, as any documents sent do (legal-review-table.start-from-sent-documents), without carrying on the request that named the company.
- Status: decided.
- Example legal-review-chat.ask-for-documents.x.no-documents-with-orion: Given the Repository holds no document with Orion Logistics. When Grace Coleman, Legal Senior, sends "review the Orion Logistics contracts" on Home. Then Clavia replies I couldn’t find any documents with Orion Logistics in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document.; no table is made; the + is not highlighted; Grace then sends 3 PDFs with no words: a table of 3 rows is made from them as from any documents sent, and the Orion Logistics request is not carried into it.

#### legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus · A request to review with no documents asks which, and highlights the +
**When** a Legal person on Home asks to review documents with none attached and nothing to search for, **the system shall** reply with legal-review-chat.ask-for-documents.t.which-documents, adding , showing the <a>, <b> and <c> for each when the request named what to find, and highlight the ask box's + (screen.composer.plus) until it is used.
- Status: decided.
- Example legal-review-chat.ask-for-documents.x.review-these-for-notice-periods: Given Grace is on Home with nothing attached. When Grace sends "I need to review some contracts for notice periods, renewal dates and governing law", then reloads the page and sends 12 PDFs from her computer with no words. Then the reply is Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document, showing the notice periods, renewal dates and governing law for each.; after the 12 PDFs, a table of 12 rows is made with Notice period, Renewal date and Governing law as its first columns.

#### legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request · The next documents sent carry on with the request
**When** the person next sends documents in the same chat after being asked which documents they would like to review (legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus), **the system shall** carry on with the earlier request: the table is made from those documents (legal-review-table.start-from-sent-documents) and what the request asked to find becomes its first columns (legal-review-column.add-first-columns-from-the-request).
- Status: decided.
- Example legal-review-chat.ask-for-documents.x.review-these-for-notice-periods: Given Grace is on Home with nothing attached. When Grace sends "I need to review some contracts for notice periods, renewal dates and governing law", then reloads the page and sends 12 PDFs from her computer with no words. Then the reply is Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document, showing the notice periods, renewal dates and governing law for each.; after the 12 PDFs, a table of 12 rows is made with Notice period, Renewal date and Governing law as its first columns.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 8. A named company that has no documents in the Repository (kind.review-home-message.company-not-in-the-repository): the 8. A named company that has no documents in the Repository kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.company-not-in-the-repository](../part-10-review-tables/kinds-review-home-message.md).
- 10. A request to review documents, with none attached and nothing to search for (kind.review-home-message.review-with-no-documents): the 10. A request to review documents, with none attached and nothing to search for kind on What Clavia does with each kind of message on Home, for review tables. Home: [kind.review-home-message.review-with-no-documents](../part-10-review-tables/kinds-review-home-message.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: n/a, on Home no table is open beside the chat, so no other write changes what it answers.
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said](../part-10-review-tables/legal-review-chat/ask-for-documents.md) · A named company with no documents is said, and the documents asked for (decided).
- **empty-input**: [legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus](../part-10-review-tables/legal-review-chat/ask-for-documents.md) · A request to review with no documents asks which, and highlights the + (decided).
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it asks whether any Repository document has that counterparty, one yes or no, not a list.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).
- **time**: n/a, nothing waits on a date; the request is carried on whenever documents are next sent.
- **who-may**: [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: I couldn’t find any documents with <name> in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document.. What really happens: no table is made; the four sources named are the items of the ask box's + (screen.composer.plus), which is not highlighted; documents sent next make a table of their own, as any documents sent do (legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company) (rule [legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said](../part-10-review-tables/legal-review-chat/ask-for-documents.md)).
- screen.bot-turn shows: Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document[, showing the <a>, <b> and <c> for each].. What really happens: the + (screen.composer.plus) is highlighted until used; the bracket shows only when the request named what to find, and those become the first columns (rule [legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus](../part-10-review-tables/legal-review-chat/ask-for-documents.md)).

## 9. Rules on other pages that decide part of this

- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.legal-people-only-non-legal-person](../conventions/review-table-chat.md) · Review-table work is for Legal people only (decided).

## 10. Open questions on the way

- [q.legal-review-chat-after-no-documents-with-a-company](../part-10-review-tables/legal-review-chat/ask-for-documents.md) (two-way door, answered): On Home a Legal person names a company with no documents in the Repository (B2.1 row 8), and Clavia says so and asks for the documents. Row 10 highlights the + until used and lets the next documents sent carry on with the request; row 8 says neither. Do both happen after row 8 too? If no answer: yes: the + is highlighted until used, and the next documents sent carry on with the request, as after row 10.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
