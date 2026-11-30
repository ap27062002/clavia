---
id: legal-review-chat.answer-a-non-legal-person
kind: action
thing: legal-review-chat
verb: domain
title: Answer a Non-legal person's request across documents, in the chat itself
feature: feat.review-table-start.scope.non-legal
who_may: [actor.requester]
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

# Answer a Non-legal person's request across documents, in the chat itself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-a-non-legal-person.md](../../answers/legal-review-chat-answer-a-non-legal-person.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A Non-legal person (a requester) sends files, a search, or a request to compare or analyse documents (rows 9 to 11
of kind.review-home-message). Clavia never offers, builds or opens a review table for them: it answers in the chat
itself, with its analysis or a plain table in the message, from the files they attached and the documents they may
open, and says nothing about review tables unless they ask. The reply is part-1's message (chat-thread.ask); this
page writes nothing of its own. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never · No card, no table and no offer for a Non-legal person
**If** a Non-legal person sends files, asks for a search, or asks for work across documents, in any words, **then the system shall** answer them here: the card Put these documents in a review table? is not shown, no table is built from what they sent, and no reply suggests one.

```rule
id: legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never
ears: unwanted
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-a-non-legal-person.x.helen-compares-five, legal-review-chat.answer-a-non-legal-person.x.grace-sends-the-same-five]
sources:
  - pm:request-2026-11-30-review-tables.md "- Clavia never offers a review table, never shows the card of B2.3 and never builds a table for them."
```

#### legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these · Asked to compare or analyse, it answers in the chat itself
**When** a Non-legal person asks to compare or analyse documents ("compare these 5 contracts in a table"), **the system shall** answer in the chat itself, with its analysis or a plain table in the message (one row per document, a few columns), read only from the files they attached and the documents they may open, each fact with its clause, and say nothing about review tables; a plain table holds up to 10 documents, and past that Clavia says how many it left out and asks them to name fewer.

```rule
id: legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these
ears: event
uses: [legal-repository-document.c.may-use]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-a-non-legal-person.x.helen-compares-five]
sources:
  - pm:request-2026-11-30-review-tables.md "- Asked to compare or analyse documents ("
  - pm:request-2026-11-30-review-tables.md "), it answers **in the chat itself**: its analysis, or a plain table in the message (one row per document, a few columns), from the files they attached and the documents they may open. It says nothing about review tables, unless asked; then: "
```

The request gives no size for a plain table in a message; up to 10 rows, with the rest counted and left out, is the
PM's answer for group 7 to q.legal-review-chat-non-legal-plain-table-size.

#### legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team · Asked about review tables, it says they are for the Legal team
**When** a Non-legal person asks about review tables, or asks for one, **the system shall** reply with legal-review-chat.answer-a-non-legal-person.t.review-tables-are-for-the-legal-team and answer from the documents they added.

```rule
id: legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team
ears: event
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: main
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-a-non-legal-person.x.helen-asks-for-a-review-table]
sources:
  - pm:request-2026-11-30-review-tables.md "Review tables are for the Legal team. I can answer here from the documents you added."
```

## 3. Examples

```example
id: legal-review-chat.answer-a-non-legal-person.x.helen-compares-five
rules: [legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never, legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these]
case: who-may
states: []
given:
  - Helen Marsh, the CFO, is Non-legal and attaches 5 supplier contracts
when: Helen sends "compare these 5 contracts in a table: fees, renewal and notice"
then:
  - the reply holds a plain table in the message, one row per contract with fees, renewal and notice, each with its clause
  - no card shows, no review table is made, and the words review table do not appear
proof: none
```

```example
id: legal-review-chat.answer-a-non-legal-person.x.grace-sends-the-same-five
rules: [legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never]
case: who-may
states: []
given:
  - Grace Coleman, Legal Senior, attaches the same 5 contracts
when: Grace sends the same words
then:
  - a review table of 5 rows is made and opens beside her chat (legal-review-table.start-from-sent-documents)
proof: none
```

```example
id: legal-review-chat.answer-a-non-legal-person.x.helen-asks-for-a-review-table
rules: [legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team]
case: who-may
states: []
given:
  - Helen has attached 3 order forms
when: Helen sends "can you put these in a review table?"
then:
  - Clavia replies Review tables are for the Legal team. I can answer here from the documents you added.
  - no table is made
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-a-non-legal-person.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-a-non-legal-person.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-a-non-legal-person.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-a-non-legal-person.k.who-may | who-may | legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never |
| legal-review-chat.answer-a-non-legal-person.k.server-check | server-check | legal-review-chat.answer-a-non-legal-person.r.clavia-never-offers-review-table-never |
| legal-review-chat.answer-a-non-legal-person.k.time | time | n/a: the answer works out nothing from today's date |
| legal-review-chat.answer-a-non-legal-person.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask); files with no words are answered as a request to analyse them |
| legal-review-chat.answer-a-non-legal-person.k.deleted-link | deleted-link | n/a: it reads only files attached to the message and documents the person may open at the time |
| legal-review-chat.answer-a-non-legal-person.k.changed-while-open | changed-while-open | n/a: no table is open beside a Non-legal person's chat |
| legal-review-chat.answer-a-non-legal-person.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-a-non-legal-person.k.read-cap | read-cap | legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these |
| legal-review-chat.answer-a-non-legal-person.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-a-non-legal-person.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-a-non-legal-person.t.review-tables-are-for-the-legal-team | screen.bot-turn | Review tables are for the Legal team. I can answer here from the documents you added. | said only when a Non-legal person asks about review tables; no table is made and the answer that follows is in the chat | legal-review-chat.answer-a-non-legal-person.r.asked-about-review-tables-says-for-the-legal-team | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-non-legal-plain-table-size
blocks: [legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these]
ask: A Non-legal person asks to compare many documents (say 40). How many rows may the plain table in the chat message hold, and what is said past that?
options: [up to 10 rows; past that Clavia says how many it left out and asks them to name fewer (recommended) | as many as they attached or may open, in one long message | up to 25 rows]
recommended: up to 10 rows; past that Clavia says how many it left out and asks them to name fewer
default_if_no_answer: up to 10 rows; past that Clavia says how many it left out and asks them to name fewer
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Do what fits": Hitansh Chandra, 2026-11-30, his answer for group 7 of the open-question groups, given for every question of the group (owner rule: past a limit, do as much as fits within it and say what was left out, never refuse the whole step; a long list shows the first part and says how many more; a control with nothing to act on is off with its reason on hover); for this question it means the recommended option: up to 10 rows; past that Clavia says how many it left out and asks them to name fewer, carried into legal-review-chat.answer-a-non-legal-person.r.asked-compare-analyse-documents-compare-these
```
