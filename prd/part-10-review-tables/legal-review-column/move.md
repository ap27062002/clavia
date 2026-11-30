---
id: legal-review-column.move
kind: action
thing: legal-review-column
verb: update
title: Move a column to another place in the table
feature: feat.review-table-columns.scope.reorder
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.column-drag, screen.review-column-menu.move-left, screen.review-column-menu.move-right]
started_by: [legal-review-column.change-from-chat]
touches: [legal-review-reading.l.columns]
writes_fields: [legal-review-column.f.position, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Move a column to another place in the table

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-move.md](../../answers/legal-review-column-move.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
The owner, an Edit person or a Legal Admin drags a column's header to another place, or uses **Move
left** and **Move right** on the column's menu, the keyboard way. Asked in the chat ("move Notice
deadline after Renewal date"), Clavia moves it too (legal-review-column.change-from-chat). The order of
the columns is the table's, the same for everyone on it; widths, hidden columns and sort stay each
person's own (legal-review-view). The Name column stays first. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.move.r.the-order-is-the-same-for-everyone · One order of columns for everyone
**When** the owner, an Edit person or a Legal Admin moves a column, **the system shall** save its new place in the table's one order of columns, shift the columns between its old and new places by one, and show the new order to everyone on the table at once; the headers of Review and View people cannot be dragged.

```rule
id: legal-review-column.move.r.the-order-is-the-same-for-everyone
ears: event
uses: [legal-review-column.f.position, legal-review-table.c.may-change-columns, legal-review-table.r.changes-by-others-show-live]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.move.x.grace-drags-the-deadline, legal-review-column.move.x.lena-cannot-drag]
sources:
  - pm:request-2026-11-30-review-tables.md "- **Reorder** (owner, Edit, Legal Admin): drag a header to another place. The order is the same for everyone."
  - pm:request-2026-11-30-review-tables.md "D8 Owner and Edit drag columns; same order for everyone."
```

The server refuses a move from anyone who may not change columns, and on a read-only table
(legal-review-table.r.the-server-checks-every-action).

#### legal-review-column.move.r.move-left-and-right-from-the-menu · Move left and Move right, the keyboard way
**When** a person picks **Move left** or **Move right** on a column's menu, **the system shall** swap the column with the one beside it on that side; Move left is off on the first column after Name, and Move right on the last.

```rule
id: legal-review-column.move.r.move-left-and-right-from-the-menu
ears: event
uses: [legal-review-column.f.position, legal-review-column.r.the-column-menu-keys]
cases: [keyboard, numeric-range]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.move.x.matt-moves-left-twice]
sources:
  - pm:request-2026-11-30-review-tables.md "Moving it with the keyboard: the column menu's **Move left** / **Move right**."
  - pm:request-2026-11-30-review-tables.md "6. **Move left**, **Move right** — owner, Edit, Legal Admin."
```

That the ends are off is the plain reading of a swap with the column beside it; the Name column is not
a question column and never moves (legal-review-column.move.r.the-order-is-the-same-for-everyone keeps it
first).

## 3. Examples

```example
id: legal-review-column.move.x.grace-drags-the-deadline
rules: [legal-review-column.move.r.the-order-is-the-same-for-everyone]
case: happy path
states: []
given:
  - the columns read Renewal date, Notice period, Governing law, Notice deadline; Matt has the table open
when: Grace drags Notice deadline's header to between Notice period and Governing law
then:
  - the columns read Renewal date, Notice period, Notice deadline, Governing law, for Grace and, without a reload, for Matt
  - read back: Lena opens the table later; she sees the same new order
proof: none
```

```example
id: legal-review-column.move.x.lena-cannot-drag
rules: [legal-review-column.move.r.the-order-is-the-same-for-everyone]
case: who-may
states: []
given:
  - Lena has Review on Supplier renewals
when: Lena tries to drag a header, opens its menu, and sends a move straight to the server
then:
  - the header does not move, the menu has no Move left or Move right, and the move is refused
proof: none
```

```example
id: legal-review-column.move.x.matt-moves-left-twice
rules: [legal-review-column.move.r.move-left-and-right-from-the-menu]
case: keyboard
states: []
given:
  - the columns read Renewal date, Notice period, Governing law
when: Matt opens Governing law's menu with the keyboard, picks Move left, then opens it again and picks Move left
then:
  - the columns read Governing law, Renewal date, Notice period
  - on the third opening Move left is off
  - read back: Matt reloads the table; the order is the new one
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.move~legal-review-reading.l.columns | legal-review-reading.l.columns | unknown | a reading that still runs on the column goes on or not | q.legal-review-column-changed-while-read | unknown | see q.legal-review-column-changed-while-read |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what this action does to a reading that waits or runs is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.move.k.same-time | same-time | q.legal-review-table-two-people-change-columns |
| legal-review-column.move.k.copy | copy | n/a: a move copies nothing |
| legal-review-column.move.k.outside | outside | n/a: a move saves inside the app and sends nothing out |
| legal-review-column.move.k.who-may | who-may | legal-review-column.move.r.the-order-is-the-same-for-everyone |
| legal-review-column.move.k.server-check | server-check | legal-review-column.move.r.the-order-is-the-same-for-everyone |
| legal-review-column.move.k.time | time | n/a: a move takes effect when the header is dropped or the menu item picked |
| legal-review-column.move.k.empty-input | empty-input | n/a: a move takes no typed input; a drop back on the column's own place changes nothing |
| legal-review-column.move.k.deleted-link | deleted-link | q.legal-review-table-two-people-change-columns |
| legal-review-column.move.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.move.k.read-cap | read-cap | n/a: a move reads one table's columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.move.k.numeric-range | numeric-range | legal-review-column.move.r.move-left-and-right-from-the-menu |
| legal-review-column.move.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.move.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
None: a move from the header or the menu shows no message; a move asked in the chat says
legal-review-column.change-from-chat.t.moved.

## 8. Open questions

```question
id: q.legal-review-table-two-people-change-columns
blocks: [legal-review-column.move.r.the-order-is-the-same-for-everyone]
ask: Two people move, edit, run or remove the same columns at the same moment (Grace drags Notice deadline while Matt removes it). What happens?
options: [the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is (recommended) | the first save wins and the later one is refused with a message]
recommended: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is
default_if_no_answer: the later save wins, and the other sees the change live; a change sent for a column already removed is refused and the person sees the table as it now is
door: two-way
level: edge
who: [product]
status: open
answer: none
```
