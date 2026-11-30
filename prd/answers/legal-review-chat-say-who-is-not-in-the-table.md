---
id: book.answer-legal-review-chat-say-who-is-not-in-the-table
kind: generated
title: What happens when someone does this: Say a counterparty is not in the table, and offer its Repository documents
status: generated
---

# What happens when: Say a counterparty is not in the table, and offer its Repository documents

Action `legal-review-chat.say-who-is-not-in-the-table`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md).

## In short

- **Who may:** Lawyer (`actor.lawyer`), Legal admin (`actor.legal-admin`).
- **Started from:** "Send (the aria-label), and it is off until there is something to send, and, in a template's chat, while Clavia is still working (chat-thread.ask.r.a-template-chat-keeps-a-typed-message-in-the-box)" on The ask box (bottom right of the box; in a review table's chat, and on Home for review-table work, the message also starts the review-table flow its words fit (kind.review-table-message, kind.review-home-message)); the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table; the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording.
- **Where the code starts it:** `screen.composer.send`.
- **Its own rules:** 2 (2 decided).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

In a table's chat a person names a counterparty that has no row in the table: in a question, a comparison, a filter
(show only…) or a draft. Clavia says so, never drops the name. For those who may add documents, when the Repository
has that counterparty's documents, it offers to add them on a card; added, they are read and the question is
answered. When the Repository has none either, it says that too. Adding is legal-review-row.add-from-chat. The reply
is part-1's message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md))

## 2. Rules it follows

#### legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents · A counterparty not in the table is said, and its Repository documents offered
**When** a message names a counterparty with no row in the table, **the system shall** say legal-review-chat.say-who-is-not-in-the-table.t.no-name-in-this-table; then, for a person who may change documents (legal-review-table.c.may-change-documents), when the Repository has documents with that counterparty they may open, ask legal-review-chat.say-who-is-not-in-the-table.t.the-repository-has on a card (Add N documents, Not now); Add N documents adds and reads them (legal-review-row.add-from-chat) and then answers the question; Not now answers from the table as it is.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-documents](../part-10-review-tables/legal-review-table/00-about.md) (may add or remove documents and re-run a row): the table is not read only, and the person is the owner, a Legal Admin or Edit. Never Review or View. The same people see the watched-folder marks (legal-review-watched-folder.r.the-marks-show-to-who-may-add-documents)
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.say-who-is-not-in-the-table.x.add-pylons-three: Given Supplier renewals has no Pylon Systems row; the Repository has 3 Pylon documents Matt Rivera may open. When Matt asks "what's Pylon's notice period?" and presses Add 3 documents. Then Clavia says There’s no Pylon Systems in this table. then The Repository has 3 documents with Pylon Systems. Add them to the table?; 3 rows are added and every column read for them; then the notice period is answered from the new cells.
- Example legal-review-chat.say-who-is-not-in-the-table.x.lena-asks-about-pylon: Given Lena Ortiz has Review on Supplier renewals. When Lena asks "what's Pylon's notice period?". Then Clavia says There’s no Pylon Systems in this table.; no card shows and no row is added.

#### legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either · None in the Repository either: said so, nothing offered
**If** the Repository has no document with that counterparty that the person may open, **then the system shall** add legal-review-chat.say-who-is-not-in-the-table.t.none-in-the-repository-either to the line, and offer nothing.
- Status: decided.
- Uses the test [legal-repository-document.c.may-use](../part-6-vault/legal-repository-document/00-about.md) (may use the Repository): the person is on the Legal side, at any level: Legal Admin, Legal Senior or Legal Junior, each holding the Legal access side role from their team (dec.2026-11-19.side-and-level-roles-given-by-six-teams). Each may use the Repository; which documents they see, and whether as Viewer or Editor, is legal-repository-document.r.access-by-source-and-share and legal-repository-document.r.viewer-and-editor. A person on the Non-Legal side, at any level (Non-Legal Admin, Senior or Junior), never does, and does not see it at all. A share role (Admin, Contributor, Commenter on one item) never counts
- Example legal-review-chat.say-who-is-not-in-the-table.x.zenith-nowhere: Given neither the table nor the Repository holds Zenith Ltd. When Matt sends "show only Brightline and Zenith". Then Clavia says There’s no Zenith Ltd in this table. …and I couldn’t find any in the Repository either.; no card shows.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

Kinds that run this action:

- 12. A question: answered from the table, or from one document, or needing a new column (offer card) (kind.review-table-message.question): the 12. A question: answered from the table, or from one document, or needing a new column (offer card) kind on What Clavia does with each kind of message beside a table. Home: [kind.review-table-message.question](../part-10-review-tables/kinds-review-table-message.md).
- Searching the Repository… / Searched the Repository: <what> · N results, or No results (kind.review-thoughts-step.searched-the-repository): the Searching the Repository… / Searched the Repository: <what> · N results, or No results kind on The Thoughts steps of a review-table turn, and their wording. Home: [kind.review-thoughts-step.searched-the-repository](../part-10-review-tables/kinds-review-thoughts-step.md).

## 6. History rows it writes

None: no history rule names this action.


## 7. Other cases

- **changed-while-open**: [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- **copy**: n/a, a reply is a chat message; it is copied only with the message's own Copy, which is part-1's.
- **deleted-link**: [legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md) · None in the Repository either: said so, nothing offered (decided).
- **empty-input**: n/a, it runs only when a message names a counterparty.
- **input-while-busy**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **outside**: [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).
- **outside-must-not-hold**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **outside-value**: [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- **read-cap**: n/a, it counts one counterparty's Repository documents; adding them is capped by legal-review-row.add-from-chat at 10,000 rows.
- **same-time**: [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- **server-check**: [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).
- **time**: n/a, nothing depends on a date.
- **who-may**: [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md) · A counterparty not in the table is said, and its Repository documents offered (decided).

## 8. Where the screen says something else

- screen.bot-turn shows: There’s no <name> in this table.. What really happens: the name as written; the rest of the answer is still given (rule [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md)).
- screen.question-card shows: The Repository has 3 documents with <name>. Add them to the table?. What really happens: asked only of those who may change documents; Add 3 documents adds and reads them (legal-review-row.add-from-chat), Not now adds none (rule [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md)).
- screen.bot-turn shows: …and I couldn’t find any in the Repository either.. What really happens: follows the first line when the Repository holds none the person may open; nothing is offered (rule [legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either](../part-10-review-tables/legal-review-chat/say-who-is-not-in-the-table.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-chat.open-a-table.r.a-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) · A switch while Clavia answers is for the next message (unknown; open: q.legal-review-chat-switch-mid-answer).
- [conv.review-table-chat.r.one-message-is-answered-at-a-time](../conventions/review-table-chat.md) · One message is answered at a time; a message sent meanwhile waits in the box (decided).
- [conv.review-table-chat.r.clavia-reads-only-table-documents-repository](../conventions/review-table-chat.md) · Clavia reads only the table's documents, and the Repository when asked (decided).
- [conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open](../conventions/review-table-chat.md) · The model is given only what the asker may open (decided).
- [conv.review-table-chat.r.beside-table-clavia-acts-asker-role](../conventions/review-table-chat.md) · Beside a table, Clavia acts with the asker's role, and the server checks (decided).

## 10. Open questions on the way

- [q.legal-review-chat-switch-mid-answer](../part-10-review-tables/legal-review-chat/open-a-table.md) (two-way door, open): A person switches tables in the switcher while Clavia is still answering their question. Which table does the answer use? If no answer: the table open when the message was sent; the switch is for the next message.

See also: [the legal-review-chat page](../part-10-review-tables/legal-review-chat/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
