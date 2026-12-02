---
id: legal-review-chat.answer-which-ones
kind: action
thing: legal-review-chat
verb: domain
title: Answer a which ones question, and list or filter the documents that match
feature: feat.review-table-chat-answers.scope.which-ones
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send, screen.question-card.option]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-column, legal-review-row]
ours: no-code-yet
status: draft
old_ids: [legal-review-chat.answer-which-ones.r.5-fewer-listed-chat-these-chips -> legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips, legal-review-chat.answer-which-ones.r.5-or-fewer-are-listed -> legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed]
---

# Answer a which ones question, and list or filter the documents that match

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-which-ones.md](../../answers/legal-review-chat-answer-which-ones.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks which documents have an answer: a value, an amount over or under a figure, an option
of a Single select or Multi-select column, Yes or No in a Yes / No column, whether a clause is there at all, or what a column's answers are across the table. Clavia counts from
the cells and lists 5 or fewer in the chat; for more it asks, on a card, to list them here or filter the table, with
Filter the table recommended. A filter is the asker's view change, done by legal-review-view.change-from-chat with
Undo. The reply is part-1's message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed · Five or fewer are listed in the chat; more ask first
**When** a which ones answer matches documents, **the system shall** list them in the chat when they are 5 or fewer (legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips), and ask with the card List them here, or filter the table? when they are more (legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter).

```rule
id: legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed
ears: event
uses: [legal-review-answer.f.value]
cases: [too many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.four-with-30-days, legal-review-chat.answer-which-ones.x.seven-with-60-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- G7 "
  - pm:request-2026-11-30-review-tables.md ": 5 or fewer listed in chat; more → ask List them / Filter the table."
```

#### legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips · Five or fewer: These N, as chips with their values
**When** 5 or fewer documents match, **the system shall** reply with legal-review-chat.answer-which-ones.t.these-n, each document a chip with its value.

```rule
id: legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips
ears: event
uses: [legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.four-with-30-days]
sources:
  - pm:request-2026-11-30-review-tables.md "- **5 or fewer:** listed in the chat: "
  - pm:request-2026-11-30-review-tables.md "These 4: <chips with values>."
```

#### legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter · More than five: the count, then List them or Filter the table
**When** more than 5 documents match, **the system shall** say legal-review-chat.answer-which-ones.t.column-is-value-for-n-of-m, then ask with the card List them here, or filter the table? (kind.review-table-card.list-them-or-filter), Filter the table recommended; List them gives legal-review-chat.answer-which-ones.t.these-n-numbered, up to 50 matches numbered with their values, then and N more in the table with Filter the table; Filter the table filters the asker's view to them (legal-review-view.change-from-chat) and says legal-review-chat.answer-which-ones.t.filtered-to-n, with Undo.

```rule
id: legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter
ears: event
uses: [legal-review-answer.f.value, legal-review-view.f.filters]
cases: [too many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.seven-with-60-days]
sources:
  - pm:request-2026-11-30-review-tables.md "<Column> is 60 days for 7 of the 27 documents."
  - pm:request-2026-11-30-review-tables.md "These 7: 1. <document>"
  - pm:request-2026-11-30-review-tables.md "Filtered the table to the 7. Show all 27"
```

A List them list shows up to 50 matches, then and N more in the table with Filter the table: the PM's answer for
group 7 to q.legal-review-chat-how-long-a-list. The and N more words are ours.

#### legal-review-chat.answer-which-ones.r.none-none-documents-column-value · None match: said with the column and the value
**When** no document matches, **the system shall** reply with legal-review-chat.answer-which-ones.t.none-of-the, naming the column and the value asked for.

```rule
id: legal-review-chat.answer-which-ones.r.none-none-documents-column-value
ears: event
uses: [legal-review-answer.f.value]
cases: [empty-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.none-with-120-days]
sources:
  - pm:request-2026-11-30-review-tables.md "None of the 27 documents has a <Column> that is <value>."
```

#### legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days · Amounts are compared as numbers, and words that cannot be compared are said
**When** the question compares amounts ("a cap over $1m", "more than 60 days' notice", "at least 12 months"), **the system shall** compare the answers as numbers in the same currency or unit, and say legal-review-chat.answer-which-ones.t.left-out-in-words for the answers given as a rule in words, with chips to them; amounts in another currency are never converted: they are left out and said in the same way.

```rule
id: legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days
ears: event
uses: [legal-review-answer.f.value, legal-review-column.f.answer-type]
cases: [bad input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.caps-over-a-million]
sources:
  - pm:request-2026-11-30-review-tables.md "): compared as numbers, in the same currency; answers in words that can't be compared are said: "
  - pm:request-2026-11-30-review-tables.md "3 give the cap as a rule in words, so I left them out: <chips>."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

Amounts in another currency are never converted; they are left out and said, as answers in words are: the PM's answer
for group 4 to q.legal-review-chat-amounts-in-another-currency.

#### legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option · Single select, Multi-select and Yes / No are counted by option
**When** the question is about a Single select, Multi-select or Yes / No column, **the system shall** count the answers by option (Yes and No for a Yes / No column), the option asked about first (legal-review-chat.answer-which-ones.t.counted-by-option).

```rule
id: legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option
ears: event
uses: [legal-review-answer.f.value, legal-review-column.f.options]
cases: []
states: []
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-chat.answer-which-ones.x.exit-without-cause]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Pick lists and yes-or-no:** counted by option: "
  - pm:request-2026-12-02-review-tables-new-design.md "Single select and Multi-select replace Pick list (one) and Pick list (many)."
  - pm:request-2026-12-02-review-tables-new-design.md "Yes / No is added; this reverses the earlier "
  - pm:request-2026-11-30-review-tables.md "15 of the 59: Us only. Either party: 9. Neither: 35."
```

#### legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer · Presence: how many have an answer, and how many do not mention it
**When** the question asks which documents have a clause at all ("which have a non-solicit clause"), **the system shall** reply with legal-review-chat.answer-which-ones.t.presence, the documents with an answer as chips, and the rest counted as not mentioning it.

```rule
id: legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.non-solicit]
sources:
  - pm:request-2026-11-30-review-tables.md "N of the M documents have an answer for <Column>: <chips>. The other N don’t mention it."
```

#### legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across · A column's answers across the table: up to 3 common answers, then the rest
**When** the question asks what a column's answers are across the table ("what are the notice periods?"), **the system shall** reply with legal-review-chat.answer-which-ones.t.column-across: up to 3 most common answers with their counts, the count Not found, and, when there are other answers, and N others, for example: with 5 chips.

```rule
id: legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across
ears: event
uses: [legal-review-answer.f.value, legal-review-answer.f.empty-kind]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-which-ones.x.what-are-the-notice-periods]
sources:
  - pm:request-2026-11-30-review-tables.md "<Column> across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6."
  - pm:request-2026-11-30-review-tables.md "and N others, for example: <5 chips>"
```

## 3. Examples

```example
id: legal-review-chat.answer-which-ones.x.four-with-30-days
rules: [legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips]
case: happy path
states: []
given:
  - 4 of the 27 documents of Supplier renewals have a Notice period of 30 days
when: Matt Rivera asks "which ones have 30 days' notice?"
then:
  - Clavia replies These 4: with 4 chips, each counterparty with 30 days; no card shows
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.seven-with-60-days
rules: [legal-review-chat.answer-which-ones.r.five-or-fewer-are-listed, legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter]
case: too many
states: []
given:
  - 7 of the 27 have a Notice period of 60 days
when: Matt asks "which have 60 days' notice?", presses Filter the table, then Undo
then:
  - Clavia says Notice period is 60 days for 7 of the 27 documents. and the card asks List them here, or filter the table? with Filter the table selected
  - after Filter the table the message says Filtered the table to the 7. Show all 27 and his view shows 7 rows; Undo brings back all 27
  - had he picked List them, the message would list These 7: 1. … to 7., each with its value
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.none-with-120-days
rules: [legal-review-chat.answer-which-ones.r.none-none-documents-column-value]
case: empty-input
states: []
given:
  - no document of the 27 has a Notice period of 120 days
when: Matt asks "which ones need 120 days' notice?"
then:
  - Clavia replies None of the 27 documents has a Notice period that is 120 days.
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.caps-over-a-million
rules: [legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days]
case: bad input
states: []
given:
  - Cap amount: 5 documents above USD 1,000,000, 19 below, 3 given as 12 months of fees
when: Matt asks "which have a cap over $1m?"
then:
  - the 5 above are listed; the reply adds 3 give the cap as a rule in words, so I left them out: and 3 chips
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.exit-without-cause
rules: [legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option]
case: happy path
states: []
given:
  - Exit without cause across 59 documents: Us only 15, Either party 9, Neither 35
when: Grace Coleman asks "which can only we end early?"
then:
  - Clavia replies 15 of the 59: Us only. Either party: 9. Neither: 35.
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.non-solicit
rules: [legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer]
case: happy path
states: []
given:
  - a Non-solicit column has answers for 8 of 27 documents and Not found for 19
when: Grace asks "which have a non-solicit clause?"
then:
  - Clavia replies 8 of the 27 documents have an answer for Non-solicit: with 8 chips, then The other 19 don’t mention it.
proof: none
```

```example
id: legal-review-chat.answer-which-ones.x.what-are-the-notice-periods
rules: [legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across]
case: happy path
states: []
given:
  - Notice period across 27: 90 days 10, 60 days 7, 30 days 4, Not found 6
when: Grace asks "what are the notice periods?"
then:
  - Clavia replies Notice period across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6.
  - with a fourth answer kind present, the reply would add and 1 others, for example: and its chip
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty); a filter is the view's own write, on legal-review-view.change-from-chat.

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-which-ones.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-which-ones.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-which-ones.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-which-ones.k.who-may | who-may | legal-review-chat.answer-from-the-table.r.review-person-answers-count-only-rows |
| legal-review-chat.answer-which-ones.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.answer-which-ones.k.time | time | n/a: dates and windows are legal-review-chat.answer-dates-and-order's |
| legal-review-chat.answer-which-ones.k.empty-input | empty-input | legal-review-chat.answer-which-ones.r.none-none-documents-column-value |
| legal-review-chat.answer-which-ones.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.answer-which-ones.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.answer-which-ones.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-which-ones.k.read-cap | read-cap | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter |
| legal-review-chat.answer-which-ones.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-which-ones.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-which-ones.t.these-n | screen.bot-turn | These 4: <chips with values>. | 5 or fewer matches, each a chip that selects its cell | legal-review-chat.answer-which-ones.r.five-fewer-listed-chat-these-chips | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.column-is-value-for-n-of-m | screen.bot-turn | <Column> is 60 days for 7 of the 27 documents. | said before the card when more than 5 match; the card is kind.review-table-card.list-them-or-filter | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.these-n-numbered | screen.bot-turn | These 7: 1. <document> · <value> … | after List them: up to 50 matches numbered with their values; past 50, and N more in the table with Filter the table | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.filtered-to-n | screen.bot-turn | Filtered the table to the 7. Show all 27 | after Filter the table: the asker's view only is filtered (legal-review-view.change-from-chat); Show all 27 clears it, and Undo (screen.review-toast.undo) takes the filter back | legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.none-of-the | screen.bot-turn | None of the 27 documents has a <Column> that is <value>. | no document matches; nothing is filtered | legal-review-chat.answer-which-ones.r.none-none-documents-column-value | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.left-out-in-words | screen.bot-turn | 3 give the cap as a rule in words, so I left them out: <chips>. | answers that are a rule in words, not a figure, are not compared; their chips let the person check them | legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.counted-by-option | screen.bot-turn | 15 of the 59: Us only. Either party: 9. Neither: 35. | every option counted, the one asked about first | legal-review-chat.answer-which-ones.r.pick-lists-yes-no-counted-option | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.presence | screen.bot-turn | N of the M documents have an answer for <Column>: <chips>. The other N don’t mention it. | documents with an answer as chips; Not found and Not applicable count as not mentioning it | legal-review-chat.answer-which-ones.r.presence-non-solicit-clause-documents-answer | n/a: no code yet |
| legal-review-chat.answer-which-ones.t.column-across | screen.bot-turn | <Column> across 27 documents: 90 days in 10, 60 days in 7, 30 days in 4. Not found in 6. | up to 3 most common answers, then and N others, for example: <5 chips> when there are more kinds of answer | legal-review-chat.answer-which-ones.r.summary-column-notice-periods-column-across | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-how-long-a-list
blocks: [legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter]
ask: A person picks List them for 900 matches. Does the message list all 900?
options: [up to 50 numbered, then and N more in the table with Filter the table (recommended) | all of them, however many | up to 100]
recommended: up to 50 numbered, then and N more in the table with Filter the table
default_if_no_answer: up to 50 numbered, then and N more in the table with Filter the table
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Do what fits": Hitansh Chandra, 2026-11-30, his answer for group 7 of the open-question groups, given for every question of the group (owner rule: past a limit, do as much as fits within it and say what was left out, never refuse the whole step; a long list shows the first part and says how many more; a control with nothing to act on is off with its reason on hover); for this question it means the recommended option: up to 50 numbered, then and N more in the table with Filter the table, carried into legal-review-chat.answer-which-ones.r.more-than-5-asks-list-or-filter
```

```question
id: q.legal-review-chat-amounts-in-another-currency
blocks: [legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days]
ask: Asked for caps over $1m, some caps are in EUR or GBP. Are they compared, and how?
options: [not converted: they are left out and said, as answers in words are (3 are in another currency, so I left them out: <chips>.) (recommended) | converted at today's rate and compared]
recommended: not converted: they are left out and said, as answers in words are
default_if_no_answer: not converted: they are left out and said, as answers in words are
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: not converted: they are left out and said, as answers in words are, carried into legal-review-chat.answer-which-ones.r.comparisons-amounts-cap-over-more-days
```
