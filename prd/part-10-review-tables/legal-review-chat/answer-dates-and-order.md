---
id: legal-review-chat.answer-dates-and-order
kind: action
thing: legal-review-chat
verb: domain
title: Answer questions about dates, order and date windows, and sort the table
feature: feat.review-table-chat-answers.scope.dates-and-windows
who_may: [actor.lawyer, actor.legal-admin]
started_from: [screen.composer.send]
started_by: []
touches: []
writes_fields: []
writes_history: []
edits_kinds: []
reads: [legal-review-answer, legal-review-column, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Answer questions about dates, order and date windows, and sort the table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-chat-answer-dates-and-order.md](../../answers/legal-review-chat-answer-dates-and-order.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In a table's chat a person asks which documents renew or must be acted on before a date, which come first, which end
in a window, or which renew in the window the chat searched. Clavia answers from the date columns (renewal words read
Renewal date, acting words read Notice deadline), shows a small table or chips, and, for order and window questions,
sorts the asker's view by that date with Undo (legal-review-view.change-from-chat, legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries).
Other date questions ("which renews last?", "list the renewal dates") are answered as asked. The reply is part-1's
message (chat-thread.ask). Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need · Before a date: how many, a small table, and how many deadlines passed or near
**When** a person asks which documents renew, or must be acted on, before a date, **the system shall** take today as the asker's own day in their time zone, read Renewal date for renewal words and Notice deadline for acting words, reply with legal-review-chat.answer-dates-and-order.t.renew-before, then a small table with the columns Document, Renewal date and Notice deadline, showing up to ten documents and how many more are in the table, then legal-review-chat.answer-dates-and-order.t.deadlines-passed-and-due; **when** none does, **the system shall** reply with legal-review-chat.answer-dates-and-order.t.none-renews-before.

```rule
id: legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need
ears: event
uses: [legal-review-answer.f.value, legal-review-column.f.answer-type]
cases: [time, too many]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.renew-before-january, legal-review-chat.answer-dates-and-order.x.none-before-march]
sources:
  - pm:request-2026-11-30-review-tables.md "): renewal words use Renewal date, acting words use Notice deadline. "
  - pm:request-2026-11-30-review-tables.md "21 of the 27 renew before 1 January 2027."
  - pm:request-2026-11-30-review-tables.md "11 more in the table"
  - pm:request-2026-11-30-review-tables.md "13 of their notice deadlines have already passed, and 2 are due in the next 30 days."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

Already passed and in the next 30 days count from today, the asker's own day in their time zone: the PM's answer for
group 4 to q.legal-review-chat-which-today.

#### legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next · Which come first: the first 5, and the table sorted, with Undo
**When** a person asks which come first, what is most urgent or what the next deadline is, **the system shall** reply with legal-review-chat.answer-dates-and-order.t.first-5-deadlines, sort the asker's view by Notice deadline, soonest first (legal-review-view.change-from-chat), and offer Undo.

```rule
id: legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next
ears: event
uses: [legal-review-answer.f.value, legal-review-view.f.sort]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.most-urgent]
sources:
  - pm:request-2026-11-30-review-tables.md "The first 5 notice deadlines: <chips>. I’ve sorted the table by Notice deadline, soonest first. 16 have already passed."
  - pm:request-2026-11-30-review-tables.md " + **Undo**."
```

#### legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents · A window: how many end or renew in it, and the table sorted
**When** a person asks which end or renew in a window ("Which end in March?", "…in the next 60 days"), **the system shall** reply with legal-review-chat.answer-dates-and-order.t.end-or-renew-in, the window as read from the asker's own today in their time zone (March 2027), with chips, and sort the asker's view by that date with Undo.

```rule
id: legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents
ears: event
uses: [legal-review-answer.f.value, legal-review-view.f.sort]
cases: [time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.which-end-in-march]
sources:
  - pm:request-2026-11-30-review-tables.md "N of the M documents end or renew in March 2027: <chips>."
  - pm:request-2026-11-30-review-tables.md " + the sort with Undo."
  - pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)"
```

A month with no year is read as the next such month (March asked in November 2026 is March 2027), as the request's
example shows; the windows Clavia reads are legal-review-table.search-for-documents's.

#### legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all · The window the chat searched: all, split by renewing and ending, sorted by notice deadline
**When** a person asks which renew in the window the chat searched ("which renew in that window?"), **the system shall** reply with legal-review-chat.answer-dates-and-order.t.all-in-that-window, counting those that renew automatically and those that simply end, sort the asker's view by Notice deadline, soonest first, and offer Undo.

```rule
id: legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all
ears: event
uses: [legal-review-answer.f.value, legal-review-view.f.sort, chat-thread.f.messages]
cases: [time]
states: []
remembers: the window of the chat's search, read from the chat's own messages (chat-thread.f.messages), until another search in this chat names another window
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.in-that-window]
sources:
  - pm:request-2026-11-30-review-tables.md "All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top."
```

#### legal-review-chat.answer-dates-and-order.r.renews-last-list-renewal-dates-answered · Other date questions are answered as asked, never with the window sentence
**If** a date question is not about before a date, order, or a window ("Which renews last?", "list the renewal dates"), **then the system shall** answer it as asked (the last one; the list rule of legal-review-chat.answer-which-ones), never with the window sentence.

```rule
id: legal-review-chat.answer-dates-and-order.r.renews-last-list-renewal-dates-answered
ears: unwanted
uses: [legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.which-renews-last, legal-review-chat.answer-dates-and-order.x.in-that-window]
sources:
  - pm:request-2026-11-30-review-tables.md ": answered as asked (the last one; the list rule of B7.2). (Fixes the prototype, which gave the window sentence to every renewal question.)"
```

#### legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document · In the small table, a name opens the document at the clause; a value selects its cell
**When** a person presses a document's name in the small table, **the system shall** open the document at that column's clause, for whoever may open it (legal-review-table.c.may-open-the-document); **when** they press a value, **the system shall** select its cell.

```rule
id: legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document
ears: event
uses: [legal-review-table.c.may-open-the-document]
cases: [who-may]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-chat.answer-dates-and-order.x.renew-before-january]
sources:
  - pm:request-2026-11-30-review-tables.md "- In the small table, a document name opens the document at that column's clause, and a value selects its cell."
```

## 3. Examples

```example
id: legal-review-chat.answer-dates-and-order.x.renew-before-january
rules: [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need, legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document]
case: time
states: []
given:
  - today is 30 Nov 2026; Supplier renewals has 27 rows; 21 renew before 1 January 2027; 13 of their notice deadlines are past and 2 fall by 30 Dec 2026
when: Matt Rivera asks "Which renew before 1 January 2027?", then presses Kestrel Freight's name in the small table
then:
  - Clavia replies 21 of the 27 renew before 1 January 2027. then a table of 10 rows and 11 more in the table, then 13 of their notice deadlines have already passed, and 2 are due in the next 30 days.
  - the Kestrel document opens at its renewal clause
proof: none
```

```example
id: legal-review-chat.answer-dates-and-order.x.none-before-march
rules: [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need]
case: empty-input
states: []
given:
  - no Renewal date of the 27 falls before 1 March 2026
when: Matt asks "what renews before March 2026?"
then:
  - Clavia replies None of them renews before 1 Mar 2026. and shows no small table
proof: none
```

```example
id: legal-review-chat.answer-dates-and-order.x.most-urgent
rules: [legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next]
case: time
states: []
given:
  - 16 notice deadlines of the 27 are past
when: Grace Coleman asks "what's most urgent?", then presses Undo
then:
  - Clavia replies The first 5 notice deadlines: with 5 chips, then I’ve sorted the table by Notice deadline, soonest first. 16 have already passed.
  - Grace's view is sorted by Notice deadline; Undo puts back her earlier sort; Matt's view does not change
proof: none
```

```example
id: legal-review-chat.answer-dates-and-order.x.which-end-in-march
rules: [legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents]
case: time
states: []
given:
  - today is 30 Nov 2026; 3 of the 27 end or renew in March 2027
when: Grace asks "Which end in March?"
then:
  - Clavia replies 3 of the 27 documents end or renew in March 2027: with 3 chips, and her view is sorted by that date with Undo
proof: none
```

```example
id: legal-review-chat.answer-dates-and-order.x.in-that-window
rules: [legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all, legal-review-chat.answer-dates-and-order.r.renews-last-list-renewal-dates-answered]
case: time
states: []
given:
  - the chat was made by the search contracts renewing Jan–Jun 2027; its table holds 101, 88 renewing automatically
when: Grace reloads the page and asks "which renew in that window?"
then:
  - Clavia replies All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top. with Undo
proof: none
```

```example
id: legal-review-chat.answer-dates-and-order.x.which-renews-last
rules: [legal-review-chat.answer-dates-and-order.r.renews-last-list-renewal-dates-answered]
case: happy path
states: []
given:
  - in Supplier renewals, Pylon Systems renews last, on 30 Nov 2028
when: Grace asks "which renews last?"
then:
  - Clavia names Pylon Systems and 30 Nov 2028 with a chip; no window sentence is given and the table is not sorted
proof: none
```

## 4. Ripple
None: the reply changes no link (touches is empty); a sort is the view's own write, on legal-review-view.change-from-chat.

## 5. People part way through
None: the chat holds no part-way state (legal-review-chat, sections 4 and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-chat.answer-dates-and-order.k.same-time | same-time | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-dates-and-order.k.copy | copy | n/a: a reply is a chat message; it is copied only with the message's own Copy, which is part-1's |
| legal-review-chat.answer-dates-and-order.k.outside | outside | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-dates-and-order.k.who-may | who-may | legal-review-chat.answer-dates-and-order.r.small-table-document-name-opens-document |
| legal-review-chat.answer-dates-and-order.k.server-check | server-check | conv.review-table-chat.r.beside-table-clavia-acts-asker-role |
| legal-review-chat.answer-dates-and-order.k.time | time | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need |
| legal-review-chat.answer-dates-and-order.k.empty-input | empty-input | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need |
| legal-review-chat.answer-dates-and-order.k.deleted-link | deleted-link | conv.review-table-chat.r.deleted-chat-stays-table-replaced-review |
| legal-review-chat.answer-dates-and-order.k.changed-while-open | changed-while-open | legal-review-chat.open-a-table.r.a-switch-mid-answer |
| legal-review-chat.answer-dates-and-order.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-chat.answer-dates-and-order.k.read-cap | read-cap | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need |
| legal-review-chat.answer-dates-and-order.k.outside-value | outside-value | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |
| legal-review-chat.answer-dates-and-order.k.outside-must-not-hold | outside-must-not-hold | conv.review-table-chat.r.the-model-is-given-only-what-the-asker-may-open |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-chat.answer-dates-and-order.t.renew-before | screen.bot-turn | 21 of the 27 renew before 1 January 2027. | counted from Renewal date (Notice deadline for acting words), then a small table of 10 rows and N more in the table | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need | n/a: no code yet |
| legal-review-chat.answer-dates-and-order.t.deadlines-passed-and-due | screen.bot-turn | 13 of their notice deadlines have already passed, and 2 are due in the next 30 days. | worked out from those documents' Notice deadline answers and the asker's own today in their time zone, in that order | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need | n/a: no code yet |
| legal-review-chat.answer-dates-and-order.t.none-renews-before | screen.bot-turn | None of them renews before … | no document's Renewal date is before the date asked; no small table | legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need | n/a: no code yet |
| legal-review-chat.answer-dates-and-order.t.first-5-deadlines | screen.bot-turn | The first 5 notice deadlines: <chips>. I’ve sorted the table by Notice deadline, soonest first. 16 have already passed. | the asker's view is sorted (legal-review-view.change-from-chat); Undo (screen.review-toast.undo) puts back their earlier sort; the passed count is worked out from Notice deadline and today | legal-review-chat.answer-dates-and-order.r.order-come-first-most-urgent-next | n/a: no code yet |
| legal-review-chat.answer-dates-and-order.t.end-or-renew-in | screen.bot-turn | N of the M documents end or renew in March 2027: <chips>. | the window as read, worked out from the words and today; the asker's view is sorted by that date with Undo | legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents | n/a: no code yet |
| legal-review-chat.answer-dates-and-order.t.all-in-that-window | screen.bot-turn | All 101 end or renew in that window: 88 renew automatically and 13 simply end. I’ve sorted the table by notice deadline, so the ones that need a decision soonest are at the top. | the window of the chat's own search; renew automatically is read from Auto-renews or the renewal clause; the asker's view is sorted with Undo | legal-review-chat.answer-dates-and-order.r.window-chat-searched-renew-window-all | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-chat-which-today
blocks: [legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need, legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents]
ask: Already passed, in the next 30 days and in March count from today. Whose today: the asker's time zone, or the company's?
options: [the asker's own time zone, as the rest of the app shows dates to them (recommended) | the company's time zone, the same for everyone in the shared chat]
recommended: the asker's own time zone, as the rest of the app shows dates to them
default_if_no_answer: the asker's own time zone, as the rest of the app shows dates to them
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: the asker's own time zone, as the rest of the app shows dates to them, carried into legal-review-chat.answer-dates-and-order.r.before-date-renew-before-january-need, legal-review-chat.answer-dates-and-order.r.window-end-march-next-days-documents
```
