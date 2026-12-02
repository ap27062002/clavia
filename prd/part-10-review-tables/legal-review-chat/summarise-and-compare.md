---
id: legal-review-chat.summarise-and-compare
kind: action
thing: legal-review-chat
verb: domain
title: Summarise a document or compare documents beside a table
feature: feat.review-table-chat-answers.scope.summaries-and-comparisons
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-row, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Summarise a document or compare documents beside a table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-summarise-and-compare.md](../../answers/legal-review-chat-summarise-and-compare.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks for a summary of one document or one counterparty's family, a comparison of named
documents on a topic, or a summary of every document (row 11 of kind.review-table-message). One document or a family
is answered in the chat as on Home, from the table's documents; a comparison comes from the cells when the column
exists, else from the documents; every document goes through the offer card for a Summary column. The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.summarise-and-compare.r.document-family-summarise-brightline-agreement-answered · A summary of one document or family, as on Home, from the table's documents
**When** a person beside a table asks for a summary of one document or one counterparty's family ("Summarise the Brightline agreement"), **the system shall** answer in the chat as legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type does, reading only the table's documents.

```rule
id: legal-review-chat.summarise-and-compare.r.document-family-summarise-brightline-agreement-answered
ears: event
uses: [legal-review-row.f.file, legal-review-row.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.summarise-and-compare.x.summarise-brightline-in-the-table]
sources:
  - pm:request-2026-11-30-review-tables.md "): answered in the chat as B2.5, from the table's documents."
```

#### legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare · A comparison of named documents: from the cells, else the documents, each with its clause
**When** a person compares named documents of the table on a topic ("Compare Brightline and Kestrel on liability cap"), **the system shall** take each answer from the cell when the table has that column (cited as a chip, conv.review-table-chat.r.chat-answer-taken-cell-cites-cell), else from the document with its clause; a name not in the table is said (legal-review-chat.say-who-is-not-in-the-table), never dropped; with no topic, Clavia asks What should I compare them on? (kind.review-table-card.what-to-compare-on).

```rule
id: legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.citations, legal-review-column.f.name]
cases: [empty-input, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.summarise-and-compare.x.compare-on-the-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "): from the cells when the column exists, else from the documents, each with its clause. A name not in the table is said (B7.7), never dropped."
```

#### legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card · A summary of every document goes through the offer card
**When** a person asks for a summary of every document ("summarise each one in a line"), **the system shall** offer a Summary column with the offer card legal-review-chat.summarise-and-compare.t.add-a-one-line-summary-column (legal-review-column.offer-from-a-question), named from the words (One-line summary), and write no summaries in the chat; a person who cannot add a column gets legal-review-chat.answer-one-document.r.a-review-person-cannot-add-a-column.

```rule
id: legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card
ears: event
uses: [legal-review-table.c.may-change-columns]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.summarise-and-compare.x.each-in-a-line, legal-review-chat.summarise-and-compare.x.lena-asks-each-in-a-line]
sources:
  - pm:request-2026-11-30-review-tables.md "): a Summary column, through the offer card (B6.11): "
  - pm:request-2026-11-30-review-tables.md "Add a One-line summary column?"
```

## 3. Examples

```example
id: legal-review-chat.summarise-and-compare.x.summarise-brightline-in-the-table
rules: [legal-review-chat.summarise-and-compare.r.document-family-summarise-brightline-agreement-answered]
case: happy path
states: []
given:
  - Supplier renewals holds Brightline Hosting's master agreement and 2 amendments; the Repository holds 15 more Brightline documents not in the table
when: Matt Rivera sends "Summarise the Brightline agreement"
then:
  - Clavia gives the 3 documents in the table, each its name and a few sentences; the 15 outside the table are not read or counted
proof: none
```

```example
id: legal-review-chat.summarise-and-compare.x.compare-on-the-cap
rules: [legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare]
case: happy path
states: []
given:
  - Supplier renewals has a Liability cap column; Brightline Hosting and Kestrel Freight are rows; Zenith Ltd is not
when: Matt sends "Compare Brightline, Kestrel and Zenith on liability cap"
then:
  - Brightline's and Kestrel's caps come from their cells, as chips; neither document is read again
  - Zenith gets There’s no Zenith in this table. and, for Matt, the Repository offer (legal-review-chat.say-who-is-not-in-the-table)
proof: none
```

```example
id: legal-review-chat.summarise-and-compare.x.each-in-a-line
rules: [legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card]
case: happy path
states: []
given:
  - Supplier renewals has 27 rows and no summary column; Matt has Edit
when: Matt sends "summarise each one in a line"
then:
  - the offer card asks Add a One-line summary column? with its name and prompt shown and editable
  - no summary is written in the chat; after Add column, the column is read for all 27 (legal-review-column.offer-from-a-question)
proof: none
```

```example
id: legal-review-chat.summarise-and-compare.x.lena-asks-each-in-a-line
rules: [legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals
when: Lena sends "summarise each one in a line"
then:
  - no offer card shows; Clavia says the table has no such column and only people who can edit it can add one (legal-review-chat.answer-one-document)
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.summarise-and-compare.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.summarise-and-compare.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.summarise-and-compare.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.summarise-and-compare.k.who-may | who-may | legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card |
| legal-review-chat.summarise-and-compare.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.summarise-and-compare.k.time | time | n/a: a summary states dates read from the documents; it works out none from today |
| legal-review-chat.summarise-and-compare.k.empty-input | empty-input | legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare |
| legal-review-chat.summarise-and-compare.k.deleted-link | deleted-link | legal-review-chat.summarise-and-compare.r.compare-named-documents-table-topic-compare |
| legal-review-chat.summarise-and-compare.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.summarise-and-compare.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.summarise-and-compare.k.read-cap | read-cap | legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type |
| legal-review-chat.summarise-and-compare.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.summarise-and-compare.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.summarise-and-compare.t.add-a-one-line-summary-column | screen.question-card | Add a One-line summary column? | the offer card of legal-review-column.offer-from-a-question, with the column's name and prompt editable; Add column adds it and reads every document | legal-review-chat.summarise-and-compare.r.every-document-goes-through-the-offer-card | n/a: no code yet |

## 8. Open questions
None: the request settles each case; the card's own words are legal-review-column.offer-from-a-question's.
