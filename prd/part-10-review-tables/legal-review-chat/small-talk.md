---
id: legal-review-chat.small-talk
kind: action
thing: legal-review-chat
verb: domain
title: Reply to small talk and off-topic messages beside a review table
feature: feat.review-table-chat.scope.small-talk
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Reply to small talk and off-topic messages beside a review table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-small-talk.md](../../answers/legal-review-chat-small-talk.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A person in a review table's chat sends a greeting, an open ask, thanks, an "ok", or something that is about
nothing in the table. Clavia answers in one line, by the table open beside the chat, and changes nothing.
These are rows 1 and 13 of the order Clavia tests a message in (kind.review-table-message.small-talk,
kind.review-table-message.off-topic; conv.review-table-chat.r.messages-are-tested-in-order-first-fit-wins).
A message about another of the chat's tables that the asker is not on is answered here too, with one line and
nothing from that table. The reply is part-1's message (chat-thread.ask); this page writes nothing of its own.
Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything · A greeting is answered with the table's document count
**When** a person sends a greeting that asks nothing ("hi", "good morning") in a review table's chat, **the system shall** reply with the words of legal-review-chat.small-talk.t.greeting, the person's first name and N the number of documents (rows) in the table open beside the chat, and change nothing.

```rule
id: legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything
ears: event
uses: [legal-review-chat.f.open-table, legal-review-row.f.table, legal-review-table.c.may-use-the-chat]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.grace-says-hi]
sources:
  - pm:request-2026-11-30-review-tables.md "- Greeting: "
  - pm:request-2026-11-30-review-tables.md "Hi <First>. Ask me anything about the N documents in this table."
```

#### legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table · An open ask says what Clavia does beside a table
**When** a person sends an open ask ("what can you do", "help") in a review table's chat, **the system shall** reply with the words of legal-review-chat.small-talk.t.open-ask, N the number of documents in the open table, and change nothing.

```rule
id: legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table
ears: event
uses: [legal-review-chat.f.open-table, legal-review-row.f.table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.grace-says-hi]
sources:
  - pm:request-2026-11-30-review-tables.md "- Open ask: "
  - pm:request-2026-11-30-review-tables.md "I answer questions about the N documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say."
```

#### legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask · Thanks and ok get one line each
**When** a person sends thanks in a review table's chat, **the system shall** reply with legal-review-chat.small-talk.t.thanks; **when** they send "ok", "sure" or "got it", **the system shall** reply with legal-review-chat.small-talk.t.ok; in both cases nothing changes and no suggestion is offered for the person's own words.

```rule
id: legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.grace-says-thanks-then-ok]
sources:
  - pm:request-2026-11-30-review-tables.md "You’re welcome."
  - pm:request-2026-11-30-review-tables.md "Okay. Ask me anything else about this table when you’re ready."
```

The request lists "ok" under small talk ("Small talk: greeting, open ask, thanks, ok"); the words that count as an
ok are the Home list's ("ok", "sure", "got it", kind.review-home-message.ok), since the table chat's list names none.

#### legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers · An off-topic message gets one line and nothing changes
**When** a person sends a message about nothing in the documents, the table, its answers or its review, and it fits no earlier row of the order (kind.review-table-message.off-topic is the last row), **the system shall** reply with legal-review-chat.small-talk.t.off-topic, add no column, and change nothing.

```rule
id: legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers
ears: event
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.weather-is-off-topic]
sources:
  - pm:request-2026-11-30-review-tables.md "- Off-topic (nothing about documents, the table, its answers or its review): "
  - pm:request-2026-11-30-review-tables.md "I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet."
```

#### legal-review-chat.small-talk.r.review-action-words-never-off-topic · Review and action words are never off-topic
**If** a message holds review words (needs review, flagged, verified, assigned to me, who verified, what changed, unreadable) or action words (verify, flag, share, export, save as template, archive, delete), **then the system shall** never answer it as off-topic: it goes to legal-review-chat.answer-review-questions or legal-review-chat.point-to-the-control, which come earlier in the order.

```rule
id: legal-review-chat.small-talk.r.review-action-words-never-off-topic
ears: unwanted
uses: [legal-review-chat.f.open-table]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.whats-flagged-is-not-off-topic, legal-review-chat.small-talk.x.weather-is-off-topic]
sources:
  - pm:request-2026-11-30-review-tables.md "- Review and action words are never off-topic (B6.7, B6.8). (Fixes the prototype.)"
```

#### legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on · A table the asker is not on is never answered from
**If** a message is about one of the chat's tables that the asker is not on (they are in the chat, but not on that table), **then the system shall** reply with legal-review-chat.small-talk.t.no-access-to-that-table, naming the table as the asker sees it, and answer nothing from it, quote nothing of it and open nothing of it.

```rule
id: legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on
ears: unwanted
uses: [legal-review-table.c.may-see]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.small-talk.x.lena-asks-about-the-dpa-table, legal-review-chat.small-talk.x.grace-says-hi]
sources:
  - pm:request-2026-11-30-review-tables.md "Clavia never answers them from it: "
  - pm:request-2026-11-30-review-tables.md "You don't have access to <that table>. Ask its owner to share it."
```

How the table is named to such a person (A review table you don't have access to) is
legal-review-chat.open-a-table.r.a-table-you-are-not-on-shows-one-line.

## 3. Examples

```example
id: legal-review-chat.small-talk.x.grace-says-hi
rules: [legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything, legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table, legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on]
case: happy path
states: []
given:
  - Grace Coleman owns Supplier renewals, 27 documents, open beside its chat
when: Grace sends "hi", then "what can you do?"
then:
  - Clavia replies Hi Grace. Ask me anything about the 27 documents in this table.
  - then I answer questions about the 27 documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say.
  - the table, its columns, answers and view are as they were
proof: none
```

```example
id: legal-review-chat.small-talk.x.grace-says-thanks-then-ok
rules: [legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask]
case: happy path
states: []
given:
  - Grace has Supplier renewals open beside its chat; Clavia has just answered a question
when: Grace sends "thanks", then "got it"
then:
  - Clavia replies You’re welcome.
  - then Okay. Ask me anything else about this table when you’re ready.
  - nothing in the table changes
proof: none
```

```example
id: legal-review-chat.small-talk.x.weather-is-off-topic
rules: [legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers, legal-review-chat.small-talk.r.review-action-words-never-off-topic]
case: bad input
states: []
given:
  - Matt Rivera has Edit on Supplier renewals and has it open beside its chat
when: Matt sends "what's the weather in London?"
then:
  - Clavia replies I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet.
  - no column named Weather is added; nothing changes
proof: none
```

```example
id: legal-review-chat.small-talk.x.whats-flagged-is-not-off-topic
rules: [legal-review-chat.small-talk.r.review-action-words-never-off-topic]
case: bad input
states: []
given:
  - Supplier renewals has 4 flagged answers
when: Matt sends "whats flagged" with no question mark, and then "flag the risky ones"
then:
  - the first is answered as a review question, listing the 4 flagged answers (legal-review-chat.answer-review-questions)
  - the second is answered with where Flag is (legal-review-chat.point-to-the-control); neither gets the off-topic line
proof: none
```

```example
id: legal-review-chat.small-talk.x.lena-asks-about-the-dpa-table
rules: [legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on]
case: who-may
states: []
given:
  - one chat holds Supplier renewals and DPA review; Lena Ortiz is a Review person on Supplier renewals only
when: Lena sends "in the DPA table, which ones allow sub-processors?"
then:
  - Clavia replies You don't have access to DPA review. Ask its owner to share it.
  - nothing of DPA review is quoted or counted, and no chip to it is shown
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty).

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.small-talk.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.small-talk.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.small-talk.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.small-talk.k.who-may | who-may | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.small-talk.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.small-talk.k.time | time | n/a: the reply depends on no date or timer |
| legal-review-chat.small-talk.k.empty-input | empty-input | n/a: an empty box cannot be sent (chat-thread.ask) |
| legal-review-chat.small-talk.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.small-talk.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.small-talk.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.small-talk.k.read-cap | read-cap | n/a: it reads only the open table's row count, one number, at most 10,000 (conv.review-table-chat.r.clavia-never-hangs-limit-100-columns) |
| legal-review-chat.small-talk.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.small-talk.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.small-talk.t.greeting | screen.bot-turn | Hi <First>. Ask me anything about the N documents in this table. | the asker's first name, and N the rows of the table open beside the chat; nothing changes | legal-review-chat.small-talk.r.greeting-hi-first-ask-me-anything | n/a: no code yet |
| legal-review-chat.small-talk.t.open-ask | screen.bot-turn | I answer questions about the N documents in this table, add a column for anything it doesn’t cover yet, filter and sort it, and draft emails and notices from what the documents say. | N the rows of the open table; each job named is a row of kind.review-table-message | legal-review-chat.small-talk.r.open-ask-answer-questions-documents-table | n/a: no code yet |
| legal-review-chat.small-talk.t.thanks | screen.bot-turn | You’re welcome. | one line; nothing changes | legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask | n/a: no code yet |
| legal-review-chat.small-talk.t.ok | screen.bot-turn | Okay. Ask me anything else about this table when you’re ready. | one line; nothing changes | legal-review-chat.small-talk.r.thanks-re-welcome-ok-okay-ask | n/a: no code yet |
| legal-review-chat.small-talk.t.off-topic | screen.bot-turn | I can only help with this table and its documents. Ask about a clause or a term, and I’ll add it as a column if the table doesn’t have it yet. | no column is added for the off-topic words; a later question about a clause the table lacks gets the offer card (legal-review-column.offer-from-a-question) | legal-review-chat.small-talk.r.off-topic-nothing-documents-table-answers | n/a: no code yet |
| legal-review-chat.small-talk.t.no-access-to-that-table | screen.bot-turn | You don't have access to <that table>. Ask its owner to share it. | nothing of that table is read into the reply; its owner shares it with Share (screen.review-table.share), which the asker cannot press | legal-review-chat.small-talk.r.never-answers-from-a-table-the-asker-is-not-on | n/a: no code yet |

## 8. Open questions
None: the request gives every reply's words.
