---
id: legal-review-chat.say-who-is-not-in-the-table
kind: action
thing: legal-review-chat
verb: domain
title: Say a counterparty is not in the table, and offer its Repository documents
feature: feat.review-table-chat-answers.scope.not-in-the-table
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-row, legal-repository-document]
ours: no-code-yet
status: draft
old_ids: []
---

# Say a counterparty is not in the table, and offer its Repository documents

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-say-who-is-not-in-the-table.md](../../answers/legal-review-chat-say-who-is-not-in-the-table.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person names a counterparty that has no row in the table: in a question, a comparison, a filter
(show only…) or a draft. Clavia says so, never drops the name. For those who may add documents, when the Repository
has that counterparty's documents, it offers to add them on a card; added, they are read and the question is
answered. When the Repository has none either, it says that too. Adding is legal-review-row.add-from-chat. The reply
is part-1's message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents · A counterparty not in the table is said, and its Repository documents offered
**When** a message names a counterparty with no row in the table, **the system shall** say legal-review-chat.say-who-is-not-in-the-table.t.no-name-in-this-table; then, for a person who may change documents (legal-review-table.c.may-change-documents), when the Repository has documents with that counterparty they may open, ask legal-review-chat.say-who-is-not-in-the-table.t.the-repository-has on a card (Add N documents, Not now); Add N documents adds and reads them (legal-review-row.add-from-chat) and then answers the question; Not now answers from the table as it is.

```rule
id: legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents
ears: event
uses: [legal-review-table.c.may-change-documents, legal-repository-document.c.may-use]
cases: [who-may, deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.say-who-is-not-in-the-table.x.add-pylons-three, legal-review-chat.say-who-is-not-in-the-table.x.lena-asks-about-pylon]
sources:
  - pm:request-2026-11-30-review-tables.md "There’s no <name> in this table."
  - pm:request-2026-11-30-review-tables.md " Then, for those who may add documents, when the Repository has its documents: "
  - pm:request-2026-11-30-review-tables.md "The Repository has 3 documents with <name>. Add them to the table?"
  - pm:request-2026-11-30-review-tables.md ". Added and read; then the question is answered."
  - pm:request-2026-11-30-review-tables.md "- G11 Counterparty not in the table → Clavia says so and offers to find its documents in the Repository and add them."
```

#### legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either · None in the Repository either: said so, nothing offered
**If** the Repository has no document with that counterparty that the person may open, **then the system shall** add legal-review-chat.say-who-is-not-in-the-table.t.none-in-the-repository-either to the line, and offer nothing.

```rule
id: legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either
ears: unwanted
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.say-who-is-not-in-the-table.x.zenith-nowhere]
sources:
  - pm:request-2026-11-30-review-tables.md "…and I couldn’t find any in the Repository either."
```

For a person who may not add documents, the request gives only the first line; whether they are told the Repository has
none is read as no: the line is said to them alone.

## 3. Examples

```example
id: legal-review-chat.say-who-is-not-in-the-table.x.add-pylons-three
rules: [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents]
case: happy path
states: []
given:
  - Supplier renewals has no Pylon Systems row; the Repository has 3 Pylon documents Matt Rivera may open
when: Matt asks "what's Pylon's notice period?" and presses Add 3 documents
then:
  - Clavia says There’s no Pylon Systems in this table. then The Repository has 3 documents with Pylon Systems. Add them to the table?
  - 3 rows are added and every column read for them; then the notice period is answered from the new cells
proof: none
```

```example
id: legal-review-chat.say-who-is-not-in-the-table.x.lena-asks-about-pylon
rules: [legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents]
case: who-may
states: []
given:
  - Lena Ortiz has Review on Supplier renewals
when: Lena asks "what's Pylon's notice period?"
then:
  - Clavia says There’s no Pylon Systems in this table.; no card shows and no row is added
proof: none
```

```example
id: legal-review-chat.say-who-is-not-in-the-table.x.zenith-nowhere
rules: [legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either]
case: deleted-link
states: []
given:
  - neither the table nor the Repository holds Zenith Ltd
when: Matt sends "show only Brightline and Zenith"
then:
  - Clavia says There’s no Zenith Ltd in this table. …and I couldn’t find any in the Repository either.; no card shows
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty); rows are added on legal-review-row.add-from-chat.

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.say-who-is-not-in-the-table.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.say-who-is-not-in-the-table.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.say-who-is-not-in-the-table.k.outside | outside | conv.review-table-chat.r.clavia-reads-only-table-documents-repository |
| legal-review-chat.say-who-is-not-in-the-table.k.who-may | who-may | legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents |
| legal-review-chat.say-who-is-not-in-the-table.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.say-who-is-not-in-the-table.k.time | time | n/a: nothing depends on a date |
| legal-review-chat.say-who-is-not-in-the-table.k.empty-input | empty-input | n/a: it runs only when a message names a counterparty |
| legal-review-chat.say-who-is-not-in-the-table.k.deleted-link | deleted-link | legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either |
| legal-review-chat.say-who-is-not-in-the-table.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.say-who-is-not-in-the-table.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.say-who-is-not-in-the-table.k.read-cap | read-cap | n/a: it counts one counterparty's Repository documents; adding them is capped by legal-review-row.add-from-chat at 10,000 rows |
| legal-review-chat.say-who-is-not-in-the-table.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.say-who-is-not-in-the-table.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.say-who-is-not-in-the-table.t.no-name-in-this-table | screen.bot-turn | There’s no <name> in this table. | the name as written; the rest of the answer is still given | legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents | n/a: no code yet |
| legal-review-chat.say-who-is-not-in-the-table.t.the-repository-has | screen.question-card | The Repository has 3 documents with <name>. Add them to the table? | asked only of those who may change documents; Add 3 documents adds and reads them (legal-review-row.add-from-chat), Not now adds none | legal-review-chat.say-who-is-not-in-the-table.r.says-so-and-offers-the-repositorys-documents | n/a: no code yet |
| legal-review-chat.say-who-is-not-in-the-table.t.none-in-the-repository-either | screen.bot-turn | …and I couldn’t find any in the Repository either. | follows the first line when the Repository holds none the person may open; nothing is offered | legal-review-chat.say-who-is-not-in-the-table.r.none-couldnt-find-repository-either | n/a: no code yet |

## 8. Open questions
None: the request gives every line; a person who may not add documents gets the first line only.
