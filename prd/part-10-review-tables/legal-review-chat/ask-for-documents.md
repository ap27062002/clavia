---
id: legal-review-chat.ask-for-documents
kind: action
thing: legal-review-chat
verb: domain
title: Ask for the documents to review, on Home
feature: feat.review-table-start.scope.home-messages
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Ask for the documents to review, on Home

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-ask-for-documents.md](../../answers/legal-review-chat-ask-for-documents.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On Home a Legal person names a company that has no documents in the Repository (row 8 of kind.review-home-message),
or asks to review documents with none attached and nothing to search for (row 10). Clavia says so and asks for the
documents. After row 10 it highlights the ask box's + until it is used, and the next documents the person sends
carry on with this request, and a table is made from them (legal-review-table.start-from-sent-documents). After
row 8 Clavia only says so. The + is not highlighted, and documents sent next start a table of their own
(legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company). The reply is part-1's message
(chat-thread.ask); this page writes nothing of its own. A Non-legal person's request to review is answered by
legal-review-chat.answer-a-non-legal-person. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said · A named company with no documents is said, and the documents asked for
**When** a Legal person's message on Home names a company that has no document in the Repository they may open, **the system shall** reply with legal-review-chat.ask-for-documents.t.no-documents-with-that-company, with the name as they wrote it, and make no table; nothing more follows (legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company).

```rule
id: legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.ask-for-documents.x.no-documents-with-orion]
sources:
  - pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 8"
  - pm:request-2026-11-30-review-tables.md "I couldn’t find any documents with <name> in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document."
```

#### legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company · After a company with no documents, Clavia only says it
**When** Clavia has said a named company has no documents in the Repository (legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said), **the system shall** do nothing more: it shall not highlight the ask box's + (screen.composer.plus), and documents sent next in the chat start a table of their own, as any documents sent do (legal-review-table.start-from-sent-documents), without carrying on the request that named the company.

```rule
id: legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company
ears: event
uses: [chat-thread.f.messages]
cases: [deleted-link]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.ask-for-documents.x.no-documents-with-orion]
sources:
  - pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 8"
  - pm:request-2026-11-30-review-tables.md "No"
```

The PM's answer to q.legal-review-chat-after-no-documents-with-a-company is No: row 8 only says it. The request
gives the highlight and the carry-on in row 10 only, and they stay there
(legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request).

#### legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus · A request to review with no documents asks which, and highlights the +
**When** a Legal person on Home asks to review documents with none attached and nothing to search for, **the system shall** reply with legal-review-chat.ask-for-documents.t.which-documents, adding , showing the <a>, <b> and <c> for each when the request named what to find, and highlight the ask box's + (screen.composer.plus) until it is used.

```rule
id: legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus
ears: event
uses: [chat-thread.f.messages]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.ask-for-documents.x.review-these-for-notice-periods]
sources:
  - pm:request-2026-11-30-review-tables.md "B2.1 What Clavia does with a message on Home: 10"
  - pm:request-2026-11-30-review-tables.md "Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document[, showing the <a>, <b> and <c> for each]."
  - pm:request-2026-11-30-review-tables.md "The + button is highlighted until used"
```

#### legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request · The next documents sent carry on with the request
**When** the person next sends documents in the same chat after being asked which documents they would like to review (legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus), **the system shall** carry on with the earlier request: the table is made from those documents (legal-review-table.start-from-sent-documents) and what the request asked to find becomes its first columns (legal-review-column.add-first-columns-from-the-request).

```rule
id: legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request
ears: event
uses: [chat-thread.f.messages]
cases: []
states: []
remembers: the request that asked, read from the chat's own messages (chat-thread.f.messages), until documents are next sent in this chat or another request is asked
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.ask-for-documents.x.review-these-for-notice-periods]
sources:
  - pm:request-2026-11-30-review-tables.md "the next documents sent carry on with this request"
```

What the + highlight is, and how long it lasts across a reload, is the screen's; the request says only "until used",
read as until the + is next pressed or documents are sent.

## 3. Examples

```example
id: legal-review-chat.ask-for-documents.x.no-documents-with-orion
rules: [legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said, legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company]
case: deleted-link
states: []
given:
  - the Repository holds no document with Orion Logistics
when: Grace Coleman, Legal Senior, sends "review the Orion Logistics contracts" on Home
then:
  - Clavia replies I couldn’t find any documents with Orion Logistics in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document.
  - no table is made
  - the + is not highlighted
  - Grace then sends 3 PDFs with no words: a table of 3 rows is made from them as from any documents sent, and the Orion Logistics request is not carried into it
proof: none
```

```example
id: legal-review-chat.ask-for-documents.x.review-these-for-notice-periods
rules: [legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus, legal-review-chat.ask-for-documents.r.the-next-documents-carry-on-the-request]
case: happy path
states: []
given:
  - Grace is on Home with nothing attached
when: Grace sends "I need to review some contracts for notice periods, renewal dates and governing law", then reloads the page and sends 12 PDFs from her computer with no words
then:
  - the reply is Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document, showing the notice periods, renewal dates and governing law for each.
  - after the 12 PDFs, a table of 12 rows is made with Notice period, Renewal date and Governing law as its first columns
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.ask-for-documents.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.ask-for-documents.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.ask-for-documents.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.ask-for-documents.k.who-may | who-may | conv.review-table-chat.r.legal-people-only-non-legal-person |
| legal-review-chat.ask-for-documents.k.server-check | server-check | conv.review-table-chat.r.legal-people-only-non-legal-person |
| legal-review-chat.ask-for-documents.k.time | time | n/a: nothing waits on a date; the request is carried on whenever documents are next sent |
| legal-review-chat.ask-for-documents.k.empty-input | empty-input | legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus |
| legal-review-chat.ask-for-documents.k.deleted-link | deleted-link | legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said |
| legal-review-chat.ask-for-documents.k.changed-while-open | changed-while-open | n/a: on Home no table is open beside the chat, so no other write changes what it answers |
| legal-review-chat.ask-for-documents.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.ask-for-documents.k.read-cap | read-cap | n/a: it asks whether any Repository document has that counterparty, one yes or no, not a list |
| legal-review-chat.ask-for-documents.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.ask-for-documents.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.ask-for-documents.t.no-documents-with-that-company | screen.bot-turn | I couldn’t find any documents with <name> in the Repository. Add the documents you want to review from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document. | no table is made; the four sources named are the items of the ask box's + (screen.composer.plus), which is not highlighted; documents sent next make a table of their own, as any documents sent do (legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company) | legal-review-chat.ask-for-documents.r.a-company-with-no-documents-is-said | n/a: no code yet |
| legal-review-chat.ask-for-documents.t.which-documents | screen.bot-turn | Which documents would you like to review? Add them from the Repository, your computer, SharePoint or Google Drive, and I’ll set up a review table with one row per document[, showing the <a>, <b> and <c> for each]. | the + (screen.composer.plus) is highlighted until used; the bracket shows only when the request named what to find, and those become the first columns | legal-review-chat.ask-for-documents.r.asks-which-documents-and-highlights-the-plus | n/a: no code yet |

## 8. Open questions
The request gives both replies' words.

```question
id: q.legal-review-chat-after-no-documents-with-a-company
blocks: [legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company]
ask: On Home a Legal person names a company with no documents in the Repository (B2.1 row 8), and Clavia says so and asks for the documents. Row 10 highlights the + until used and lets the next documents sent carry on with the request; row 8 says neither. Do both happen after row 8 too?
options: [yes: the + is highlighted until used, and the next documents sent carry on with the request, as after row 10 (recommended) | no: row 8 only says it; documents sent next start a table of their own, as any documents sent do]
recommended: yes: the + is highlighted until used, and the next documents sent carry on with the request, as after row 10
default_if_no_answer: yes: the + is highlighted until used, and the next documents sent carry on with the request, as after row 10
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "No": Hitansh Chandra, 2026-11-30, answering this question in chat; the second option: no: row 8 only says it; documents sent next start a table of their own, as any documents sent do, carried into legal-review-chat.ask-for-documents.r.after-no-documents-with-a-company
```
