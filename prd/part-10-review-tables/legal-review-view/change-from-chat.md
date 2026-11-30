---
id: legal-review-view.change-from-chat
kind: action
thing: legal-review-view
verb: update
title: Sort, filter, hide or show a review table's columns by asking Clavia
feature: feat.review-table-chat.scope.view-changes
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.composer.send, screen.question-card.option]
started_by: [legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order]
touches: [legal-review-view.l.sort-column, legal-review-view.l.filter-columns, legal-review-view.l.hidden-columns]
writes_fields: [legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.hidden-columns, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-chat, legal-review-column, legal-review-answer, legal-review-row]
ours: no-code-yet
status: draft
old_ids: []
---

# Sort, filter, hide or show a review table's columns by asking Clavia

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-change-from-chat.md](../../answers/legal-review-view-change-from-chat.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
In the table's chat, anyone with a chat asks Clavia to sort the table, filter it by a value or to named
documents, clear the filters, hide a column or show one again. Each change is made at once, to the
asker's own view only, and always carries Undo. An answer that sorts or filters the table (B7.2,
B7.3: legal-review-chat.answer-which-ones, legal-review-chat.answer-dates-and-order) changes the view
through this action too, and says so. View has no chat. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view · A view change by chat is the asker's own, at once, with Undo
**If** a person with no chat on the table (View, or someone not on it) asks for a view change, **then the system shall** refuse it; for the owner, Legal Admins, Edit and Review it shall make the change at once, to the asker's view only, with Undo, where the Undo of a hide does what Show it does.

```rule
id: legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view
ears: unwanted
uses: [legal-review-table.c.may-use-the-chat, legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.hidden-columns, legal-review-view.f.wrap, legal-review-view.f.widths]
cases: [who-may, server-check, time]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.nina-sorts-grace-does-not-see-it, legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "For everyone with a chat. They change only the asker's view, happen at once, and always carry **Undo** (for Hide, Undo and Show it do the same)."
  - pm:request-2026-11-30-review-tables.md "B12. Confirm first, or Undo after: Changes the asker's view only · Sort, filter, show only, show all, hide, show · At once, with **Undo**"
```

The Undo lasts 10 seconds (legal-review-table.r.undo-stays-10-seconds). View has no chat
(legal-review-chat.r.view-opens-table-without-chat-cant).

#### legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest · Sort by chat sorts the column and says how
**When** a person asks to sort by a column, **the system shall** sort their view by it in the direction asked or the type's first one (dates soonest first, numbers and amounts lowest first, text A to Z), say legal-review-view.change-from-chat.t.sorted-by with Undo, and on Undo put back their earlier sort and say legal-review-view.change-from-chat.t.undone; with no such column, it shall say legal-review-view.change-from-chat.t.no-column-to-sort-by and change nothing.

```rule
id: legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest
ears: event
uses: [legal-review-view.f.sort, legal-review-column.f.answer-type, legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares]
cases: [bad-input]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline, legal-review-view.change-from-chat.x.no-exit-fee-column]
sources:
  - pm:request-2026-11-30-review-tables.md "(dates: soonest/latest first; numbers and amounts: lowest/highest first; text: A to Z / Z to A) + Undo →"
  - pm:request-2026-11-30-review-tables.md "This table has no <words> column to sort by."
```

The sort compares as a sort from the menu does (legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares).

#### legal-review-view.change-from-chat.r.filter-value-show-only-ones-days · Filter by value filters the view and says how many
**When** a person asks to see only the rows whose answer has a value ("show only the ones with 30 days' notice", "filter to Either party"), **the system shall** filter their view by that rule and say legal-review-view.change-from-chat.t.filtered-to, naming the rule, with Show all and Undo; what becomes of filter rules they already had is legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set.

```rule
id: legal-review-view.change-from-chat.r.filter-value-show-only-ones-days
ears: event
uses: [legal-review-view.f.filters, legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.thirty-days-notice]
sources:
  - pm:request-2026-11-30-review-tables.md "Filtered the table to the 7: Notice period is 30 days. Show all 27"
```

Whether the chat's rule replaces the asker's own rules or joins them is
legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set.
Show all in the message clears the filters, as asking to show all does
(legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters).

#### legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set · A chat filter and the filter rules already set
**When** a person who already has filter rules asks the chat to filter by a value or to named documents, **the system shall** replace their rules with the chat's rule, and Undo in the message shall put their old rules back.

```rule
id: legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set
ears: event
uses: [legal-review-view.f.filters]
cases: [changed-while-open]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.grace-already-filters-to-flagged]
sources:
  - pm:request-2026-11-30-review-tables.md "Filtered the table to the 7: Notice period is 30 days. Show all 27"
  - pm:request-2026-11-30-review-tables.md "New one replaces"
```

Group 5's answer settles it (q.legal-review-view-chat-filter-replaces): a new filter from the chat replaces the person's rules, as a progress-line
button's does (legal-review-view.filter.r.the-progress-line-buttons-filter). The request gives the message.

#### legal-review-view.change-from-chat.r.show-only-named-documents-show-only · Show only named documents filters to them
**When** a person asks to see only named documents ("show only Brightline and Kestrel"), **the system shall** filter their view to those documents' rows and say legal-review-view.change-from-chat.t.filtered-to with Show all and Undo; filter rules they already had are legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set, and a name not in the table is said by legal-review-chat.say-who-is-not-in-the-table.

```rule
id: legal-review-view.change-from-chat.r.show-only-named-documents-show-only
ears: event
uses: [legal-review-view.f.filters, legal-review-row.f.name]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.brightline-and-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "Filtered the table to the 2. Show all 27"
```

For those who may add documents, the offer of B7.7 follows (legal-review-row.add-from-chat.r.the-offer-adds-a-counterpartys-documents).

#### legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters · Show all clears the filters
**When** a person asks to show all or clear the filters, or clicks Show all in a filter message, **the system shall** clear their filters and say legal-review-view.change-from-chat.t.cleared-the-filters.

```rule
id: legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters
ears: event
uses: [legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.brightline-and-kestrel]
sources:
  - pm:request-2026-11-30-review-tables.md "Cleared the filters. All N rows are back."
```

#### legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers · Hide by chat hides the column and says how to show it again
**When** a person asks to hide a column, **the system shall** hide it in their view and say legal-review-view.change-from-chat.t.hid with Undo, which shows it again and says legal-review-view.change-from-chat.t.showing-again.

```rule
id: legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers
ears: event
uses: [legal-review-view.f.hidden-columns]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.matt-hides-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar."
```

#### legal-review-view.change-from-chat.r.show-hidden-column-show-column-column · Show a hidden column by chat
**When** a person asks to show a column hidden for them, **the system shall** show it in their view and say legal-review-view.change-from-chat.t.showing-again.

```rule
id: legal-review-view.change-from-chat.r.show-hidden-column-show-column-column
ears: event
uses: [legal-review-view.f.hidden-columns]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.matt-hides-governing-law]
sources:
  - pm:request-2026-11-30-review-tables.md "is showing again."
```

#### legal-review-view.change-from-chat.r.an-unknown-column-is-said · A column the table does not have is said
**If** a person asks to hide, show or filter on a column the table does not have, **then the system shall** change nothing and say "I can’t find a column called “<words>”."

```rule
id: legal-review-view.change-from-chat.r.an-unknown-column-is-said
ears: unwanted
uses: [legal-review-column.f.name]
cases: [bad-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.no-exit-fee-column]
sources:
  - pm:request-2026-11-30-review-tables.md "I can’t find a column called “<words>”."
```

#### legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries · An answer that sorts or filters the table says so, with Undo
**When** Clavia's answer to a question sorts or filters the asker's view (Filter the table on a list card, or the sort of a date question), **the system shall** say so in the answer and give it Undo, which puts back the asker's earlier sort or filters.

```rule
id: legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries
ears: event
uses: [legal-review-view.f.sort, legal-review-view.f.filters]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline]
sources:
  - pm:request-2026-11-30-review-tables.md "An answer that sorts or filters the table (B7.3) says so and carries Undo too."
```

## 3. Examples

```example
id: legal-review-view.change-from-chat.x.grace-sorts-by-notice-deadline
rules: [legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view, legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest, legal-review-view.change-from-chat.r.answer-sorts-filters-table-says-carries]
case: time
states: []
given:
  - Grace's view of "Supplier renewals" is sorted by Renewal date; the table has a Notice deadline column
when: Grace types "sort by notice deadline", then presses Undo within 10 seconds, then asks "which come first?"
then:
  - Clavia says "Sorted by Notice deadline, soonest first." with Undo; after Undo it says "Undone." and her sort is Renewal date again
  - the answer to "which come first?" sorts her view by Notice deadline and says so, with Undo
  - read back: Grace opens the table the next day and it is sorted by Notice deadline
proof: none
```

```example
id: legal-review-view.change-from-chat.x.nina-sorts-grace-does-not-see-it
rules: [legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view]
case: who-may
states: []
given:
  - Nina has Review and Tom has View on "Supplier renewals"; Grace has it open too
when: Nina types "sort by cap amount highest first", and a view change by chat is sent in Tom's name
then:
  - Nina's view is sorted by Cap amount, highest first; Grace's grid does not change
  - Tom's call is refused: he has no chat
  - read back: Grace reopens the table and her sort is as it was
proof: none
```

```example
id: legal-review-view.change-from-chat.x.no-exit-fee-column
rules: [legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest, legal-review-view.change-from-chat.r.an-unknown-column-is-said]
case: bad-input
states: []
given:
  - "Supplier renewals" has no Exit fee column
when: Matt types "sort by exit fee", then "hide exit fee"
then:
  - Clavia says "This table has no exit fee column to sort by.", then "I can’t find a column called “exit fee”."
  - read back: Matt's view is as it was when he reloads the table
proof: none
```

```example
id: legal-review-view.change-from-chat.x.thirty-days-notice
rules: [legal-review-view.change-from-chat.r.filter-value-show-only-ones-days]
case: happy path
states: []
given:
  - 7 of the 27 rows have a Notice period of 30 days; Grace has no filter rules
when: Grace types "show only the ones with 30 days' notice"
then:
  - Clavia says "Filtered the table to the 7: Notice period is 30 days. Show all 27" with Undo, and her grid shows 7 rows
  - read back: Grace opens the filter builder and sees the rule Notice period Equals 30
proof: none
```

```example
id: legal-review-view.change-from-chat.x.grace-already-filters-to-flagged
rules: [legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set]
case: changed-while-open
states: []
given:
  - Grace's view has one filter rule, Review state is Flagged; 7 of the 27 rows have a Notice period of 30 days
when: Grace types "show only the ones with 30 days' notice"
then:
  - her filters hold only Notice period Equals 30, and Undo puts Review state is Flagged back
  - read back: Grace opens the filter builder and sees only the rule Notice period Equals 30
proof: none
```

```example
id: legal-review-view.change-from-chat.x.brightline-and-kestrel
rules: [legal-review-view.change-from-chat.r.show-only-named-documents-show-only, legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters]
case: happy path
states: []
given:
  - "Supplier renewals" has 27 rows, one Brightline Hosting and one Kestrel Freight
when: Matt types "show only Brightline and Kestrel", then "show all"
then:
  - first Clavia says "Filtered the table to the 2. Show all 27" and his grid shows the 2 rows
  - then Clavia says "Cleared the filters. All 27 rows are back."
  - read back: Matt reloads the table and every row shows
proof: none
```

```example
id: legal-review-view.change-from-chat.x.matt-hides-governing-law
rules: [legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers, legal-review-view.change-from-chat.r.show-hidden-column-show-column-column]
case: happy path
states: []
given:
  - Matt hides no column
when: he types "hide governing law", and later "show the governing law column"
then:
  - Clavia says "Hid Governing law. Its answers are kept; show it again from 1 hidden columns in the toolbar." with Undo
  - later Clavia says "Governing law is showing again."
  - read back: Matt reloads the table and Governing law shows
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.change-from-chat~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | the column is not changed; the asker's view stores it as their sort | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest | decided | see legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest |
| legal-review-view.change-from-chat~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | keep | the columns are not changed; the asker's view stores the ones its rule uses | legal-review-view.change-from-chat.r.filter-value-show-only-ones-days | decided | see legal-review-view.change-from-chat.r.filter-value-show-only-ones-days |
| legal-review-view.change-from-chat~legal-review-view.l.hidden-columns | legal-review-view.l.hidden-columns | keep | the column and its answers are not changed; the asker's view lists it as hidden or not | legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers | decided | see legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.change-from-chat.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.change-from-chat.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.change-from-chat.k.outside | outside | n/a: the view change sends nothing out; Clavia reads the ask as every chat turn does |
| legal-review-view.change-from-chat.k.who-may | who-may | legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view |
| legal-review-view.change-from-chat.k.server-check | server-check | legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view |
| legal-review-view.change-from-chat.k.time | time | legal-review-view.change-from-chat.r.everyone-chat-change-only-asker-view |
| legal-review-view.change-from-chat.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.change-from-chat.k.input-while-busy | input-while-busy | conv.review-table-chat.r.one-message-is-answered-at-a-time |
| legal-review-view.change-from-chat.k.empty-input | empty-input | legal-review-view.change-from-chat.r.an-unknown-column-is-said |
| legal-review-view.change-from-chat.k.bad-input | bad-input | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest |
| legal-review-view.change-from-chat.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.change-from-chat.k.read-cap | read-cap | n/a: the sort and filter run over every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), and the counts in the message count them all |
| legal-review-view.change-from-chat.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.change-from-chat.t.sorted-by | screen.composer.send | Sorted by <Column>, soonest first. Undo | the asker's view only is sorted by the column; the direction words follow the type (soonest or latest, lowest or highest, A to Z or Z to A) | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest | n/a: no code yet |
| legal-review-view.change-from-chat.t.undone | screen.review-toast.undo | Undone. | the asker's earlier sort is back | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest | n/a: no code yet |
| legal-review-view.change-from-chat.t.no-column-to-sort-by | screen.composer.send | This table has no <words> column to sort by. | nothing changed; the table has no such column | legal-review-view.change-from-chat.r.sort-sort-column-soonest-first-highest | n/a: no code yet |
| legal-review-view.change-from-chat.t.filtered-to | screen.composer.send | Filtered the table to the 7: Notice period is 30 days. Show all 27 (or Filtered the table to the 2. Show all 27) Undo | the asker's view shows only those rows; Show all clears the filters; nobody else's grid changes | legal-review-view.change-from-chat.r.filter-value-show-only-ones-days | n/a: no code yet |
| legal-review-view.change-from-chat.t.cleared-the-filters | screen.composer.send | Cleared the filters. All N rows are back. | the asker has no filter rules left | legal-review-view.change-from-chat.r.show-all-clear-filters-cleared-filters | n/a: no code yet |
| legal-review-view.change-from-chat.t.hid | screen.composer.send | Hid <Column>. Its answers are kept; show it again from N hidden columns in the toolbar. Undo | the column is hidden for the asker only; N hidden columns on the toolbar (screen.review-table.hidden-columns) shows it again, and so does Undo | legal-review-view.change-from-chat.r.hide-hide-column-hid-column-answers | n/a: no code yet |
| legal-review-view.change-from-chat.t.showing-again | screen.composer.send | <Column> is showing again. | the column is back in the asker's grid | legal-review-view.change-from-chat.r.show-hidden-column-show-column-column | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-view-chat-filter-replaces
blocks: [legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set]
ask: A person with filter rules asks the chat to filter by a value or to named documents. Does the chat's rule replace their rules, or join them?
options: [it replaces them, and Undo puts the old rules back | it joins them as one more rule]
recommended: it replaces them, and Undo puts the old rules back
default_if_no_answer: it replaces them, and Undo puts the old rules back
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "New one replaces": Hitansh Chandra, 2026-11-30, his answer for group 5 of the open-question groups, given for every question of the group (owner rule: a new filter from a progress-line button or the chat replaces the person's filter rules; the plain view has no wrap, sort, filter or hidden column and standard widths; Clear all empties the builder until Apply; a view is the person's own on any table they can open, archived included); for this question it means the recommended option: it replaces them, and Undo puts the old rules back, carried into legal-review-view.change-from-chat.r.a-chat-filter-and-the-rules-already-set
```
