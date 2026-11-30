---
id: book.answer-legal-review-view-show-column
kind: generated
title: What happens when someone does this: Show a hidden column of a review table again
status: generated
---

# What happens when: Show a hidden column of a review table again

Action `legal-review-view.show-column`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/show-column.md](../part-10-review-tables/legal-review-view/show-column.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "Show hidden columns (N)" on Column menu (ours: the column menu, before the second divider, when some columns are hidden); "a hidden column's name" on The review table (ours: the hidden columns menu, one row per hidden column); "Show all" on The review table (ours: the hidden columns menu, last, when more than one column is hidden).
- **Where the code starts it:** `screen.review-table.hidden-column-item`, `screen.review-table.show-all`, `screen.review-column-menu.show-hidden`.
- **Its own rules:** 3 (2 decided, 1 unknown).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.hidden-columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

While some columns are hidden for a person, their toolbar shows **N hidden columns** (one hidden
column: N hidden column), a menu with one row per hidden column; clicking one shows it, and **Show all**,
when more than one is hidden, shows them all. A column's menu offers **Show hidden columns (N)** too.
The Undo of a hide is the same call. Showing by chat is legal-review-view.change-from-chat. Nothing of
it is built (`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/show-column.md](../part-10-review-tables/legal-review-view/show-column.md))

## 2. Rules it follows

#### legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all · The hidden columns menu shows one, or all
**When** a person clicks a row of the N hidden columns menu, **the system shall** show that column in their grid again, at its place in the table's column order; **when** they click Show all, offered only while more than one is hidden, it shall show every hidden column; and the button goes once none is hidden.
- Status: decided.
- Example legal-review-view.show-column.x.grace-shows-governing-law: Given Grace has Governing law and Cap amount hidden; her toolbar reads 2 hidden columns; Matt hides nothing. When she opens 2 hidden columns and clicks Governing law. Then Governing law is back in her grid, between Notice period and Cap amount's place, as in the table's order; the toolbar reads 1 hidden column, and its menu has no Show all; Matt's grid does not change; read back: Grace opens the table the next day and Governing law shows; Cap amount is still hidden.

#### legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu · Show hidden columns (N) in a column's menu shows them all
**When** a person picks Show hidden columns (N) in a column's menu, offered while some columns are hidden for them, **the system shall** show all N hidden columns in their grid again.
- Status: unknown; open: q.legal-review-view-show-hidden-columns-from-the-column-menu.
- Example legal-review-view.show-column.x.matt-shows-both: Given Matt has 2 columns hidden. When he opens Renewal date's menu and picks Show hidden columns (2). Then both columns are back in his grid and the toolbar has no hidden columns button; read back: Matt reloads the table and every column shows.

#### legal-review-view.show-column.r.each-person-shows-their-own · Showing a column changes only the person's own grid
**If** showing a column is asked by a person who may not see the table (legal-review-table.c.may-see), **then the system shall** refuse it; for those on the table, showing a hidden column puts it back in their grid alone, every role alike, and is saved in their view.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). Whether it holds on an archived table is q.legal-review-view-on-an-archived-table
- Example legal-review-view.show-column.x.grace-shows-governing-law: Given Grace has Governing law and Cap amount hidden; her toolbar reads 2 hidden columns; Matt hides nothing. When she opens 2 hidden columns and clicks Governing law. Then Governing law is back in her grid, between Notice period and Cap amount's place, as in the table's order; the toolbar reads 1 hidden column, and its menu has no Show all; Matt's grid does not change; read back: Grace opens the table the next day and Governing law shows; Cap amount is still hidden.
- Example legal-review-view.show-column.x.a-call-for-priya: Given Priya, a Legal Junior, is not on "Supplier renewals". When a show call is sent in her name. Then the call is refused and no view is written; read back: Grace's view of the table is as it was.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.hidden-columns** (legal-review-view → legal-review-column): **keep**. The column is not changed; the person's view no longer lists it as hidden.
  - Rule [legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all](../part-10-review-tables/legal-review-view/show-column.md) · The hidden columns menu shows one, or all (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [legal-review-view.history.none](../part-10-review-tables/legal-review-view/00-about.md): none: a change to a person's view writes no history, audit, activity or log row, and nobody else is told. Copies: n/a: no history row is written, so no field is copied into one. Name readable after the target is deleted: n/a: no history row is written, so there is no copied name to read back. Kept for: n/a: nothing is kept; see the keep rule below.

## 7. Other cases

- **changed-while-open**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **copy**: [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md). Open question: A table is duplicated. Does the person who duplicates it get their view of the original on the copy?
- **deleted-link**: [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md). Open question: A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views?
- **empty-input**: n/a, the button and the menu item show only while some column is hidden.
- **outside**: n/a, showing a column sends nothing out of the app.
- **read-cap**: n/a, it reads only the table's columns, at most 100 (legal-review-table.r.at-most-100-columns).
- **read-only**: [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md). Open question: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.show-column.r.each-person-shows-their-own](../part-10-review-tables/legal-review-view/show-column.md) · Showing a column changes only the person's own grid (decided).
- **time**: n/a, a shown column stays shown until the person hides it again.
- **who-may**: [legal-review-view.show-column.r.each-person-shows-their-own](../part-10-review-tables/legal-review-view/show-column.md) · Showing a column changes only the person's own grid (decided).

## 8. Where the screen says something else

- screen.review-table.hidden-column-item shows: N hidden columns (N hidden column for one). What really happens: a menu of the columns this person hid; each row shows its column again, and Show all (screen.review-table.show-all) shows them all (rule [legal-review-view.show-column.r.the-hidden-columns-menu-shows-one-or-all](../part-10-review-tables/legal-review-view/show-column.md)).
- screen.review-column-menu.show-hidden shows: Show hidden columns (N). What really happens: shows every column this person hid (rule [legal-review-view.show-column.r.show-hidden-columns-in-the-column-menu](../part-10-review-tables/legal-review-view/show-column.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- [legal-review-table.r.at-most-100-columns](../part-10-review-tables/legal-review-table/00-about.md) · At most 100 columns in a table (decided).

## 10. Open questions on the way

- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.
- [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? If no answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table.
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-view-show-hidden-columns-from-the-column-menu](../part-10-review-tables/legal-review-view/show-column.md) (two-way door, open): A column's menu offers Show hidden columns (N). Does it show all N at once, or open the list of hidden columns to pick from? If no answer: it shows all N at once.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
