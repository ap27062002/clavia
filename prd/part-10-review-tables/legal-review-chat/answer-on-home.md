---
id: legal-review-chat.answer-on-home
kind: action
thing: legal-review-chat
verb: domain
title: Answer a one-document question, a summary or a comparison on Home, with no table
feature: feat.review-table-start.scope.home-answers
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

# Answer a one-document question, a summary or a comparison on Home, with no table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-on-home.md](../../answers/legal-review-chat-answer-on-home.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
On Home a Legal person asks about one document or one counterparty's documents, or asks for a summary, a comparison
or an explanation of one or a few named counterparties (rows 5 and 6 of kind.review-home-message). Clavia answers in
the chat from those Repository documents, each fact with its clause, and makes no table and no column. A question
across documents of more than one family is a search instead (legal-review-table.search-for-documents). The reply is
part-1's message (chat-thread.ask); this page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-on-home.r.a-one-document-question-is-answered-from-that-document · A one-document question on Home is answered from that document, with no table
**When** a Legal person on Home asks a question about one document, or one counterparty's documents, **the system shall** answer it in the chat from that document, citing the clause (conv.review-table-chat.r.chat-answer-taken-cell-cites-cell), and make no table and no column.

```rule
id: legal-review-chat.answer-on-home.r.a-one-document-question-is-answered-from-that-document
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: []
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.when-does-kestrel-renew]
sources:
  - pm:request-2026-11-30-review-tables.md "Answered straight in the chat from that document, citing the clause. No table (B2.5)"
  - pm:request-2026-11-30-review-tables.md "- G10 One-contract questions from Home answered straight from that document; table only for several documents; "
```

#### legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several · A counterparty's family: how many, then up to 3 documents with their answers
**When** the question is about one counterparty that has several documents, **the system shall** begin with legal-review-chat.answer-on-home.t.has-n-documents, then give, for up to 3 of its documents, the ones that answer the question best by Clavia's reading, the document's name and the answer with its clause (Renewal date: 31 Jan 2027 · Clause 12.2), each read from the document.

```rule
id: legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: [too many]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.when-does-kestrel-renew]
sources:
  - pm:request-2026-11-30-review-tables.md "<Counterparty> has N documents with us."
  - pm:request-2026-11-30-review-tables.md " (when several), then for up to 3 documents the name and the answer with its clause: "
  - pm:request-2026-11-30-review-tables.md ". Read from the document; no column, no table."
  - pm:request-2026-11-30-review-tables.md "Best fit"
```

Which 3 documents of a family Clavia answers from is the PM's answer to q.legal-review-chat-which-3-documents-first:
the up to 3 that answer the question best, by Clavia's reading, not the main agreement first or the newest.

#### legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type · A summary gives up to 3 documents, each in a few sentences, then the rest by type
**When** a Legal person asks for a summary of one counterparty or one document, **the system shall** give, for up to 3 documents, those that fit the ask best by Clavia's reading, the name and a few sentences in the shape of legal-review-chat.answer-on-home.t.summary, filled from the document, leaving out a sentence whose value the document does not give; then, when there are more, legal-review-chat.answer-on-home.t.and-n-more with the rest counted by type.

```rule
id: legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type
ears: event
uses: [legal-repository-document.f.type, legal-repository-document.c.may-use]
cases: [too many]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.summarise-brightline]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Summary:** for up to 3 documents, the name and a few sentences: "
  - pm:request-2026-11-30-review-tables.md "A <type> between us and <counterparty>, where we are the customer. It started on <date> for an initial term of N months, and renews automatically on <date> unless notice is given N days before. Liability is capped at <cap>, and the law of <law> governs it. Annual fees are <amount>."
  - pm:request-2026-11-30-review-tables.md "And N more: 4 amendments, 4 order forms and 7 others."
  - pm:request-2026-11-30-review-tables.md "Best fit"
```

Leaving out a sentence the document gives no value for follows conv.review-table-chat.r.make-value-clause-column-count-claim:
Clavia never states a figure it did not read.

#### legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic · A comparison of named counterparties on a topic, each with its clause
**When** a Legal person asks to compare two or more counterparties on a topic, **the system shall** reply with legal-review-chat.answer-on-home.t.how-they-compare, then for each counterparty its main document, the one that answers the topic best by Clavia's reading, the answer and its clause; **when** no topic is named, **the system shall** ask with the card What should I compare them on? (kind.review-table-card.what-to-compare-on).

```rule
id: legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic
ears: event
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.compare-brightline-and-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "Here’s how they compare on <topic>:"
  - pm:request-2026-11-30-review-tables.md " then for each, the main document, the answer and its clause. Without a topic Clavia asks, on the question card, what to compare (its suggestions are the common topics: liability cap, renewal and notice, termination, governing law; Something else)."
  - pm:request-2026-11-30-review-tables.md "Best fit"
```

A counterparty's main document in a comparison is the one that answers the topic best, by Clavia's reading: the PM's
answer to q.legal-review-chat-which-3-documents-first.

#### legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said · A counterparty named but not found is said, never dropped
**If** a counterparty named in a summary, comparison or question has no document in the Repository the person may open, **then the system shall** say legal-review-chat.answer-on-home.t.couldnt-find-name for it, and answer the rest; it is never dropped silently.

```rule
id: legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said
ears: unwanted
uses: [legal-repository-document.f.counterparty, legal-repository-document.c.may-use]
cases: [deleted-link]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.compare-brightline-and-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "I couldn’t find <name> in the Repository."
  - pm:request-2026-11-30-review-tables.md " — never dropped silently. (Fixes the prototype.)"
```

#### legal-review-chat.answer-on-home.r.several-documents-question-across-more-family · A question across more than one family is a search, not an answer here
**If** a question on Home goes across several documents of more than one counterparty family, **then the system shall** not answer it here, and treat it as a search across documents (row 9 of kind.review-home-message, legal-review-table.search-for-documents).

```rule
id: legal-review-chat.answer-on-home.r.several-documents-question-across-more-family
ears: unwanted
uses: [legal-repository-document.f.counterparty]
cases: [too many]
states: []
status: decided
decision: dec.2026-11-30.home-adds-the-review-table-paths
questions: []
examples: [legal-review-chat.answer-on-home.x.which-ndas-let-them-assign, legal-review-chat.answer-on-home.x.when-does-kestrel-renew]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Several documents and a question across them** (more than one family) is a search (B2.1 row 9), not an answer here."
```

## 3. Examples

```example
id: legal-review-chat.answer-on-home.x.when-does-kestrel-renew
rules: [legal-review-chat.answer-on-home.r.a-one-document-question-is-answered-from-that-document, legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several, legal-review-chat.answer-on-home.r.several-documents-question-across-more-family]
case: happy path
states: []
given:
  - Kestrel Freight has 5 documents in the Repository: its supplier agreement, 2 amendments and 2 order forms
when: Grace Coleman sends "When does the Kestrel agreement renew?" on Home
then:
  - Clavia replies Kestrel Freight has 5 documents with us. then up to 3 lines like Kestrel Freight – Supplier Agreement · Renewal date: 31 Jan 2027 · Clause 12.2, for the documents that answer when it renews best (an order form that says nothing of renewal is left out)
  - no table and no column are made; Thoughts says Read the documents: Kestrel Freight – Supplier Agreement
proof: none
```

```example
id: legal-review-chat.answer-on-home.x.summarise-brightline
rules: [legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type]
case: too many
states: []
given:
  - Brightline Hosting has 18 documents: its master agreement, 2 DPAs, 4 amendments, 4 order forms and 7 others
when: Grace sends "Summarise the Brightline agreement"
then:
  - 3 documents each get a name and a few sentences, for example A Master Agreement between us and Brightline Hosting, where we are the customer. It started on 1 Mar 2025 for an initial term of 24 months, …
  - then And 15 more: 4 amendments, 4 order forms and 7 others.
proof: none
```

```example
id: legal-review-chat.answer-on-home.x.compare-brightline-and-kestrel
rules: [legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic, legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said]
case: empty-input
states: []
given:
  - Brightline Hosting and Kestrel Freight are in the Repository; Zenith Ltd is not
when: Grace sends "compare Brightline, Kestrel and Zenith", answers Liability cap on the card that asks What should I compare them on?
then:
  - Clavia replies Here’s how they compare on liability cap: then Brightline's and Kestrel's main documents, each answer and its clause
  - and I couldn’t find Zenith in the Repository.
proof: none
```

```example
id: legal-review-chat.answer-on-home.x.which-ndas-let-them-assign
rules: [legal-review-chat.answer-on-home.r.several-documents-question-across-more-family]
case: too many
states: []
given:
  - the Repository holds 40 signed NDAs with 33 counterparties
when: Grace sends "which NDAs let the other side assign?"
then:
  - it is not answered as a one-document answer; Clavia searches and asks Put these documents in a review table? (legal-review-table.search-for-documents)
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-on-home.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-on-home.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-on-home.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-on-home.k.who-may | who-may | conv.review-table-chat.r.clavia-reads-only-table-documents-repository |
| legal-review-chat.answer-on-home.k.server-check | server-check | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-on-home.k.time | time | n/a: a renewal date is read from the document as it stands; the answer works out no date from today |
| legal-review-chat.answer-on-home.k.empty-input | empty-input | legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic |
| legal-review-chat.answer-on-home.k.deleted-link | deleted-link | legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said |
| legal-review-chat.answer-on-home.k.changed-while-open | changed-while-open | n/a: on Home no table is open beside the chat, so no other write changes what it answers |
| legal-review-chat.answer-on-home.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-on-home.k.read-cap | read-cap | legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several |
| legal-review-chat.answer-on-home.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-on-home.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-on-home.t.has-n-documents | screen.bot-turn | <Counterparty> has N documents with us. | shown only when the counterparty has several documents; N counts the documents the person may open | legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several | n/a: no code yet |
| legal-review-chat.answer-on-home.t.summary | screen.bot-turn | A <type> between us and <counterparty>, where we are the customer. It started on <date> for an initial term of N months, and renews automatically on <date> unless notice is given N days before. Liability is capped at <cap>, and the law of <law> governs it. Annual fees are <amount>. | filled from the document for each of up to 3 documents; where we are the customer follows our side in the document | legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type | n/a: no code yet |
| legal-review-chat.answer-on-home.t.and-n-more | screen.bot-turn | And N more: 4 amendments, 4 order forms and 7 others. | the counterparty's other documents the person may open, counted by type | legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type | n/a: no code yet |
| legal-review-chat.answer-on-home.t.how-they-compare | screen.bot-turn | Here’s how they compare on <topic>: | then one line per counterparty: its main document (the one that answers the topic best), the answer and its clause | legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic | n/a: no code yet |
| legal-review-chat.answer-on-home.t.couldnt-find-name | screen.bot-turn | I couldn’t find <name> in the Repository. | the rest of the answer is still given; the name is never dropped | legal-review-chat.answer-on-home.r.counterparty-named-but-not-found-said | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-which-3-documents-first
blocks: [legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several]
ask: A counterparty has more than 3 documents. Which up to 3 does Clavia answer from on Home, and which is its main document in a comparison?
options: [the master or main agreement first, then the newest amendments and order forms by signed date (recommended) | the 3 newest by signed date | the 3 that answer the question best, by Clavia's reading]
recommended: the master or main agreement first, then the newest amendments and order forms by signed date
default_if_no_answer: the master or main agreement first, then the newest amendments and order forms by signed date
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Best fit": Hitansh Chandra, 2026-11-30, answering this question in chat; the third option: the 3 that answer the question best, by Clavia's reading, and the main document in a comparison the one that answers the topic best, carried into legal-review-chat.answer-on-home.r.document-counterparty-family-counterparty-documents-several, legal-review-chat.answer-on-home.r.summary-documents-name-few-sentences-type, legal-review-chat.answer-on-home.r.compare-more-counterparties-topic-compare-topic
```
