---
id: legal-review-chat.answer-one-document
kind: action
thing: legal-review-chat
verb: domain
title: Answer about one document from the document, with no column; say who can add one
feature: feat.review-table-chat-answers.scope.one-document
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-row, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Answer about one document from the document, with no column; say who can add one

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-one-document.md](../../answers/legal-review-chat-answer-one-document.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Beside a table, a question that no column of the table answers ends here. When it is about a single contract, or the
documents of a single counterparty, Clavia reads that file, gives the answer with its clause, and leaves the columns
as they are. When it goes across many documents, a person who may add columns gets the offer card
(legal-review-column.offer-from-a-question); a person who may not (Review) hears that the table lacks the column, who
can add it, and which columns Clavia can answer from instead. The reply is part-1's message (chat-thread.ask); this
page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document · One document, no column: read from the document, citing the clause, no column added
**When** a question is about one document (or one family) of the table and no column answers it ("What law governs the Kestrel agreement?"), **the system shall** read that document, answer as legal-review-chat.answer-one-document.t.one-document-answer with the clause, and add no column and offer none.

```rule
id: legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document
ears: event
uses: [legal-review-row.f.file, legal-review-column.f.name, legal-review-column.f.prompt]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-one-document.x.what-law-governs-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "): answered from that document, citing the clause, without adding a column: "
  - pm:request-2026-11-30-review-tables.md "- Without such a column: read from the document, citing the clause, without adding a column (B6.11)."
```

#### legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column · Across documents with no column, for someone who cannot add one: who can, and the columns it has
**If** a question goes across documents, no column answers it, and the asker may not change columns (legal-review-table.c.may-change-columns), **then the system shall** offer no column and reply with legal-review-chat.answer-one-document.t.no-column-and-cant-add, naming the missing column and listing the table's columns it can answer from.

```rule
id: legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column
ears: unwanted
uses: [legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-one-document.x.lena-asks-about-insurance, legal-review-chat.answer-one-document.x.matt-asks-about-insurance]
sources:
  - pm:request-2026-11-30-review-tables.md "This table has no <A> column, and only people who can edit it can add one. I can answer from the ones it has: <list>."
```

## 3. Examples

```example
id: legal-review-chat.answer-one-document.x.what-law-governs-kestrel
rules: [legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document]
case: happy path
states: []
given:
  - Supplier renewals has no Governing law column; Kestrel Freight – Supplier Agreement is a row
when: Matt Rivera asks "What law governs the Kestrel agreement?"
then:
  - Clavia replies Kestrel Freight – Supplier Agreement, Governing law: England and Wales, Clause 23.1, in the shape of the one-document answer row; the clause opens the document there
  - no column is added and no offer card shows
proof: none
```

```example
id: legal-review-chat.answer-one-document.x.lena-asks-about-insurance
rules: [legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals, whose columns are Renewal date, Notice period and Liability cap
when: Lena asks "which suppliers carry professional indemnity insurance?"
then:
  - Clavia replies This table has no Insurance column, and only people who can edit it can add one. I can answer from the ones it has: Renewal date, Notice period, Liability cap.
  - no card shows and no column is added
proof: none
```

```example
id: legal-review-chat.answer-one-document.x.matt-asks-about-insurance
rules: [legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column]
case: who-may
states: []
given:
  - Matt has Edit on the same table
when: Matt asks the same question
then:
  - the offer card Add a Insurance column? shows (legal-review-column.offer-from-a-question)
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-one-document.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-one-document.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-one-document.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-one-document.k.who-may | who-may | legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column |
| legal-review-chat.answer-one-document.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.answer-one-document.k.time | time | n/a: the answer is read from the document as it stands |
| legal-review-chat.answer-one-document.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask); a document that does not say gets Not found's words (conv.review-table-chat.r.answer-memory-outside-table-documents-except) |
| legal-review-chat.answer-one-document.k.deleted-link | deleted-link | legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents |
| legal-review-chat.answer-one-document.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.answer-one-document.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-one-document.k.read-cap | read-cap | n/a: it reads one document (or one family) of the table, never a list of rows |
| legal-review-chat.answer-one-document.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-one-document.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-one-document.t.one-document-answer | screen.bot-turn | Kestrel Freight – Supplier Agreement · Governing law: England and Wales · Clause 23.1 | the document's name, the answer read from it and the clause, which opens the document there for whoever may open it; no column is added | legal-review-chat.answer-one-document.r.one-document-and-no-column-is-read-from-the-document | n/a: no code yet |
| legal-review-chat.answer-one-document.t.no-column-and-cant-add | screen.bot-turn | This table has no <A> column, and only people who can edit it can add one. I can answer from the ones it has: <list>. | said to a person who may not change columns; those who may (the owner, Edit, Legal Admins) add it with + Add column (screen.review-table.add-column) or by chat | legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column | n/a: no code yet |

## 8. Open questions
None: the request gives both replies.
