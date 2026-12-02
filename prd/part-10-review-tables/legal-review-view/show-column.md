---
id: legal-review-view.show-column
kind: action
thing: legal-review-view
verb: update
title: Show a hidden column of a review table again
feature: feat.review-table-filters.scope.hide
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.hidden-column-item, screen.review-table.show-all, screen.review-column-menu.show-hidden]
started_by: []
touches: [legal-review-view.l.hidden-columns]
writes_fields: [legal-review-view.f.hidden-columns, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Show a hidden column of a review table again

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-show-column.md](../../answers/legal-review-view-show-column.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
While some columns are hidden for a person, their toolbar shows **N hidden columns** (one hidden
column: N hidden column), a menu with one row per hidden column; clicking one shows it, and **Show all**,
when more than one is hidden, shows them all. A column's menu offers **Show hidden columns (N)** too, which opens
the same list. Both are kept, shown once a column is hidden, though the new design does not draw them yet
(dec.2026-12-02.review-tables-follow-the-new-design).
The Undo of a hide is the same call. Showing by chat is legal-review-view.change-from-chat. Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all · The hidden columns menu shows one, or all
**When** a person clicks a row of the N hidden columns menu, **the system shall** show that column in their grid again, at its place in the table's column order; **when** they click Show all, offered only while more than one is hidden, it shall show every hidden column; and the button goes once none is hidden.

```rule
id: legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all
ears: event
uses: [legal-review-view.f.hidden-columns, legal-review-column.f.position]
cases: []
states: []
status: decided
decision: dec.2026-12-02.review-tables-follow-the-new-design
questions: []
examples: [legal-review-view.show-column.x.grace-shows-governing-law]
sources:
  - pm:request-2026-12-02-review-tables-new-design.md "Show hidden columns, and the toolbar's"
  - pm:request-2026-11-30-review-tables.md "A menu with one row per hidden column; clicking one shows it; **Show all** when more than one"
  - pm:request-2026-11-30-review-tables.md "Everyone, only when some columns are hidden for them"
```

The column's place is the one order everyone shares (legal-review-column.f.position).

#### legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu · Show hidden columns (N) in a column's menu opens the hidden columns list
**When** a person picks Show hidden columns (N) in a column's menu, offered while some columns are hidden for them, **the system shall** open the same list as the toolbar's N hidden columns, one row per hidden column and Show all when more than one is hidden, and show nothing until they pick there; a pick shows its column, or all of them, as legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all says.

```rule
id: legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu
ears: event
uses: [legal-review-view.f.hidden-columns]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.show-column.x.matt-shows-both]
sources:
  - pm:request-2026-11-30-review-tables.md "7. **Show hidden columns (N)** — when some are hidden."
  - pm:request-2026-11-30-review-tables.md "Opens the list"
```

#### legal-review-view.show-column.r.each-person-shows-their-own · Showing a column changes only the person's own grid
**If** showing a column is asked by a person who may not see the table (legal-review-table.c.may-see), **then the system shall** refuse it; for those on the table, showing a hidden column puts it back in their grid alone, every role alike, and is saved in their view.

```rule
id: legal-review-view.show-column.r.each-person-shows-their-own
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.hidden-columns, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.wrap, legal-review-view.f.widths]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.show-column.x.grace-shows-governing-law, legal-review-view.show-column.x.a-call-for-priya]
sources:
  - pm:request-2026-11-30-review-tables.md "They change only that person's view."
```

## 3. Examples

```example
id: legal-review-view.show-column.x.grace-shows-governing-law
rules: [legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all, legal-review-view.show-column.r.each-person-shows-their-own]
case: happy path
states: []
given:
  - Grace has Governing law and Cap amount hidden; her toolbar reads 2 hidden columns; Matt hides nothing
when: she opens 2 hidden columns and clicks Governing law
then:
  - Governing law is back in her grid, between Notice period and Cap amount's place, as in the table's order
  - the toolbar reads 1 hidden column, and its menu has no Show all
  - Matt's grid does not change
  - read back: Grace opens the table the next day and Governing law shows; Cap amount is still hidden
proof: none
```

```example
id: legal-review-view.show-column.x.matt-shows-both
rules: [legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu]
case: n/a: from the column menu
states: []
given:
  - Matt has 2 columns hidden
when: he opens Renewal date's menu, picks Show hidden columns (2), and then Show all in the list that opens
then:
  - the list of his 2 hidden columns opens, the same as the toolbar's 2 hidden columns, with Show all; no column shows before he picks
  - after Show all both columns are back in his grid and the toolbar has no hidden columns button
  - read back: Matt reloads the table and every column shows
proof: none
```

```example
id: legal-review-view.show-column.x.a-call-for-priya
rules: [legal-review-view.show-column.r.each-person-shows-their-own]
case: who-may
states: []
given:
  - Priya, a Legal Junior, is not on "Supplier renewals"
when: a show call is sent in her name
then:
  - the call is refused and no view is written
  - read back: Grace's view of the table is as it was
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.show-column~legal-review-view.l.hidden-columns | legal-review-view.l.hidden-columns | keep | the column is not changed; the person's view no longer lists it as hidden | legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all | decided | see legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.show-column.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.show-column.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.show-column.k.outside | outside | n/a: showing a column sends nothing out of the app |
| legal-review-view.show-column.k.who-may | who-may | legal-review-view.show-column.r.each-person-shows-their-own |
| legal-review-view.show-column.k.server-check | server-check | legal-review-view.show-column.r.each-person-shows-their-own |
| legal-review-view.show-column.k.time | time | n/a: a shown column stays shown until the person hides it again |
| legal-review-view.show-column.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.show-column.k.empty-input | empty-input | n/a: the button and the menu item show only while some column is hidden |
| legal-review-view.show-column.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.show-column.k.read-cap | read-cap | n/a: it reads only the table's columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-view.show-column.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.show-column.t.n-hidden-columns | screen.review-table.hidden-column-item | N hidden columns (N hidden column for one) | a menu of the columns this person hid; each row shows its column again, and Show all (screen.review-table.show-all) shows them all | legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all | n/a: no code yet |
| legal-review-view.show-column.t.show-hidden-columns | screen.review-column-menu.show-hidden | Show hidden columns (N) | opens the same list as the toolbar's N hidden columns (screen.review-table.hidden-column-item); a row there shows its column, and Show all shows every column this person hid | legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-view-show-hidden-columns-from-the-column-menu
blocks: [legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu]
ask: A column's menu offers Show hidden columns (N). Does it show all N at once, or open the list of hidden columns to pick from?
options: [it shows all N at once | it opens the same list as the toolbar's N hidden columns]
recommended: it shows all N at once
default_if_no_answer: it shows all N at once
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Opens the list": Hitansh Chandra, 2026-11-30, answering this question in chat; the second option: it opens the same list as the toolbar's N hidden columns, carried into legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu
```
