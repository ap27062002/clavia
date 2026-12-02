---
id: legal-review-view.sort
kind: action
thing: legal-review-view
verb: update
title: Sort a review table by a column, for yourself
feature: feat.review-table-filters.scope.sort
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-column-menu.sort-ascending, screen.review-column-menu.sort-descending, screen.review-column-menu.clear-sort]
started_by: []
touches: [legal-review-view.l.sort-column]
writes_fields: [legal-review-view.f.sort, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column, legal-review-answer]
ours: no-code-yet
status: draft
old_ids: []
---

# Sort a review table by a column, for yourself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-sort.md](../../answers/legal-review-view-sort.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone who may see a table sorts it from a column's menu: **Sort A to Z**, **Sort Z to A**, and
**Clear sort** when it is sorted by that column (Clear sort is kept, though the new design does not draw it yet). One sort at a time; clicking a header never sorts.
Each person sorts for themselves alone, and their sort comes back each time they open the table
(legal-review-view.r.settings-kept-per-person-per-table). A sort asked for in the chat is
legal-review-view.change-from-chat. Nothing of it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu · One sort at a time, only from the column menu
**When** a person picks Sort A to Z or Sort Z to A in a column's menu, **the system shall** sort their grid by that column in that direction, in place of any sort they had, mark the direction in that column's header, and offer Clear sort in that column's menu, which puts back the table's own order; clicking a header never sorts.

```rule
id: legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu
ears: event
uses: [legal-review-view.f.sort, legal-review-row.f.position]
cases: []
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-view.sort.x.grace-sorts-by-renewal-date]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Column menu: Edit question, Run again, Verify all in this column, Sort A to Z, Sort Z to A, Clear sort, Filter by this column, Hide column, Delete column."
  - pm:request-2026-12-02-review-tables-new-design.md "Clear sort;"
  - pm:request-2026-11-30-review-tables.md "**Sort:** one sort at a time; only from the menu (clicking a header never sorts)."
  - pm:request-2026-11-30-review-tables.md "4. **Sort ascending**, **Sort descending**, and **Clear sort** when sorted by this column."
```

#### legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares · Empty answers go last; each type compares its own way
**While** a person's grid is sorted by a column, **the system shall** put empty answers last in either direction, and compare dates as dates, Number as amounts with periods in days, Currency as amounts within one currency, grouped by currency with the most common currency first, each group sorted by amount, then rules in words, then empty answers, text A to Z ignoring case, Single select and Multi-select in the order of their options, and Yes / No as Yes, then No.

```rule
id: legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares
ears: state
uses: [legal-review-view.f.sort, legal-review-column.f.answer-type, legal-review-column.f.options, legal-review-answer.f.empty-kind, legal-review-answer.f.value]
cases: []
states: []
status: decided
decision: dec.2026-12-02.seven-answer-types-with-yes-no
questions: []
examples: [legal-review-view.sort.x.grace-sorts-by-renewal-date, legal-review-view.sort.x.caps-in-two-currencies]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Free text, Single select, Multi-select, Yes / No, Date, Number and Currency."
  - pm:request-2026-11-30-review-tables.md "Empty answers always go last. Dates compare as dates; Number as amounts (periods in days); Currency as amounts within one currency, with rules in words after amounts; text A–Z ignoring case; Pick lists in the order of their options."
```

Not found, Not applicable and Unreadable count as empty, as they do for filters
(legal-review-view.filter.r.empty-answers-not-found-not-applicable). Amounts are never converted: the
currencies are grouped, the most common first, group 4's answer (q.legal-review-view-sort-several-currencies).

#### legal-review-view.sort.r.a-sort-is-the-persons-own · A sort changes only the sorter's grid
**If** a sort comes from someone not on the table, or no longer able to see it, **then the system shall** refuse it; any role that may see the table sorts, and the sort reorders that person's grid alone, saved for them on that table.

```rule
id: legal-review-view.sort.r.a-sort-is-the-persons-own
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.sort, legal-review-view.f.wrap, legal-review-view.f.widths, legal-review-view.f.hidden-columns, legal-review-view.f.filters]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.sort.x.tom-sorts-nina-does-not-see-it, legal-review-view.sort.x.grace-sorts-by-renewal-date]
sources:
  - pm:request-2026-11-30-review-tables.md "Sort, filter, search, hide columns, wrap text (for themselves)"
  - pm:request-2026-11-30-review-tables.md "They change only that person's view."
```

The other settings of the person's view are left as they are. On an archived table the owner
and Legal Admins may still sort their own view (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table).

## 3. Examples

```example
id: legal-review-view.sort.x.grace-sorts-by-renewal-date
rules: [legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu, legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares, legal-review-view.sort.r.a-sort-is-the-persons-own]
case: happy path
states: []
given:
  - Grace's grid of "Supplier renewals" is sorted by Notice period; Renewal date reads 31 Jan 2027 for Kestrel, 30 Jun 2026 for Ridge and Not found for Gale
when: Grace opens Renewal date's menu and picks Sort A to Z
then:
  - the grid reads Ridge, Kestrel, Gale; the Notice period sort is gone
  - Renewal date's header shows the ascending mark and its menu now offers Clear sort
  - clicking the Renewal date header opens its menu and does not sort
  - read back: Grace opens the table again the next day and it is still sorted by Renewal date, soonest first
proof: none
```

```example
id: legal-review-view.sort.x.caps-in-two-currencies
rules: [legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares]
case: n/a: amounts and words
states: []
given:
  - Cap amount reads USD 250,000, USD 1,000,000, 12 months of fees and Not applicable on four rows
when: Matt sorts Cap amount descending
then:
  - USD 1,000,000, then USD 250,000, then 12 months of fees, then Not applicable
  - read back: Matt reloads the table and the order is the same
proof: none
```

```example
id: legal-review-view.sort.x.tom-sorts-nina-does-not-see-it
rules: [legal-review-view.sort.r.a-sort-is-the-persons-own]
case: who-may
states: []
given:
  - Tom has View and Nina has Review on "Supplier renewals"; Priya, a Legal Junior, is not on it
when: Tom sorts by Notice period descending, and a sort call is sent in Priya's name
then:
  - Tom's grid is sorted; Nina's is not
  - Priya's call is refused
  - read back: Nina reopens the table and it is in the table's own order
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.sort~legal-review-view.l.sort-column | legal-review-view.l.sort-column | keep | the column is not changed; the person's view stores its id as their sort, until they sort another way or clear it | legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu | decided | see legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.sort.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.sort.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.sort.k.outside | outside | n/a: a sort sends nothing out of the app |
| legal-review-view.sort.k.who-may | who-may | legal-review-view.sort.r.a-sort-is-the-persons-own |
| legal-review-view.sort.k.server-check | server-check | legal-review-view.sort.r.a-sort-is-the-persons-own |
| legal-review-view.sort.k.time | time | n/a: a sort holds until the person changes it; dates sort as dates, with no time zone in a date answer |
| legal-review-view.sort.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.sort.k.empty-input | empty-input | legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares |
| legal-review-view.sort.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.sort.k.read-cap | read-cap | n/a: the sort orders every row of the table, at most 10,000 (legal-review-table.r.at-most-10000-documents), not only the rows drawn (legal-review-row.r.only-the-rows-in-view-are-drawn) |
| legal-review-view.sort.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.sort.t.sort-ascending | screen.review-column-menu.sort-ascending | Sort A to Z | sorts this person's grid by the column, lowest, earliest or A first, empty answers last; nobody else's grid changes | legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu | n/a: no code yet |
| legal-review-view.sort.t.sort-descending | screen.review-column-menu.sort-descending | Sort Z to A | sorts this person's grid by the column, highest, latest or Z first, empty answers still last | legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares | n/a: no code yet |
| legal-review-view.sort.t.clear-sort | screen.review-column-menu.clear-sort | Clear sort | puts this person's grid back in the table's own order; shown only on the column the grid is sorted by | legal-review-view.sort.r.one-sort-at-a-time-only-from-the-menu | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-view-sort-several-currencies
blocks: [legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares]
ask: A Currency column holds amounts in more than one currency. Amounts compare within one currency; in what order do the currencies come?
options: [grouped by currency, the most common currency first, each group sorted by amount, then rules in words, then empty answers | grouped by currency in A to Z order of the currency code]
recommended: grouped by currency, the most common currency first, each group sorted by amount, then rules in words, then empty answers
default_if_no_answer: grouped by currency, the most common currency first, each group sorted by amount, then rules in words, then empty answers
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Asker's day, no FX (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 4 of the open-question groups, given for every question of the group (owner rule: the asker's own day in their time zone and calendar quarters; amounts are never converted; names compare without capitals or extra spaces, an option or column is followed by its key, and an empty name keeps the old one); for this question it means the recommended option: grouped by currency, the most common currency first, each group sorted by amount, then rules in words, then empty answers, carried into legal-review-view.sort.r.empty-answers-go-last-and-how-each-type-compares
```
