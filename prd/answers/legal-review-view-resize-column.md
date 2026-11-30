---
id: book.answer-legal-review-view-resize-column
kind: generated
title: What happens when someone does this: Resize a column of a review table, for yourself
status: generated
---

# What happens when: Resize a column of a review table, for yourself

Action `legal-review-view.resize-column`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-10-review-tables/legal-review-view/resize-column.md](../part-10-review-tables/legal-review-view/resize-column.md).

## In short

- **Who may:** Legal admin (`actor.legal-admin`), Lawyer (`actor.lawyer`).
- **Started from:** "no words: a header's right edge" on The review table (ours: the right edge of each header, the Name column's too).
- **Where the code starts it:** `screen.review-table.column-resize`.
- **Its own rules:** 3 (3 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.width-columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Anyone who may see a table drags the right edge of a column's header to make it wider or narrower,
the Name column's too. The width is kept for that person on that table; no one else's grid changes.
The Name column stays in view on sideways scroll whatever its width. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/resize-column.md](../part-10-review-tables/legal-review-view/resize-column.md))

## 2. Rules it follows

#### legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person · Dragging a header's right edge sets the width, kept for the person
**When** a person drags the right edge of a column's header, **the system shall** set that column's width in their grid to where they let go, and keep it for them on that table.
- Status: decided.
- Example legal-review-view.resize-column.x.grace-widens-liability-cap: Given Grace and Matt both have "Supplier renewals" open, with 12 columns. When Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column. Then Liability cap is twice as wide in her grid; Matt's is unchanged; the narrower Name column stays at the left while the other columns scroll past; read back: Grace opens the table the next day and both widths are as she left them.

#### legal-review-view.resize-column.r.the-name-column-resizes-and-stays-in-view · The Name column resizes too, and stays in view
**When** a person drags the Name column's right edge, **the system shall** set its width like any column's, and keep the Name column in view, at any width, when the grid scrolls sideways.
- Status: decided.
- Example legal-review-view.resize-column.x.grace-widens-liability-cap: Given Grace and Matt both have "Supplier renewals" open, with 12 columns. When Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column. Then Liability cap is twice as wide in her grid; Matt's is unchanged; the narrower Name column stays at the left while the other columns scroll past; read back: Grace opens the table the next day and both widths are as she left them.

#### legal-review-view.resize-column.r.widths-are-each-persons-own · A width changes only the person's own grid
**If** a column width arrives from a person who may not see the table (legal-review-table.c.may-see), as a Legal Admin always may, **then the system shall** refuse it; anyone on the table sets widths for their own grid only, every role alike, kept in their view.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). Whether it holds on an archived table is q.legal-review-view-on-an-archived-table
- Example legal-review-view.resize-column.x.grace-widens-liability-cap: Given Grace and Matt both have "Supplier renewals" open, with 12 columns. When Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column. Then Liability cap is twice as wide in her grid; Matt's is unchanged; the narrower Name column stays at the left while the other columns scroll past; read back: Grace opens the table the next day and both widths are as she left them.
- Example legal-review-view.resize-column.x.a-call-for-priya: Given Priya, a Legal Junior, is not on "Supplier renewals". When a width is sent in her name. Then the call is refused and no view is written; read back: Grace's widths are as they were.

## 3. What happens to linked things

### Links this action changes

- **legal-review-view.l.width-columns** (legal-review-view → legal-review-column): **keep**. The column is not changed; the person's view stores its width under the column's id.
  - Rule [legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person](../part-10-review-tables/legal-review-view/resize-column.md) · Dragging a header's right edge sets the width, kept for the person (its words are above).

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
- **empty-input**: [q.legal-review-view-narrowest-and-widest](../part-10-review-tables/legal-review-view/resize-column.md). Open question: How narrow and how wide may a person drag a column, the Name column included?
- **outside**: n/a, a width sends nothing out of the app.
- **read-cap**: n/a, it reads only the table and the column it sizes.
- **read-only**: [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md). Open question: An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves?
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.resize-column.r.widths-are-each-persons-own](../part-10-review-tables/legal-review-view/resize-column.md) · A width changes only the person's own grid (decided).
- **time**: n/a, a width holds until the person drags it again.
- **who-may**: [legal-review-view.resize-column.r.widths-are-each-persons-own](../part-10-review-tables/legal-review-view/resize-column.md) · A width changes only the person's own grid (decided).

## 8. Where the screen says something else

- screen.review-table.column-resize shows: no words: the header's right edge, dragged. What really happens: sets this person's width for the column, kept on this table; nobody else's grid changes (rule [legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person](../part-10-review-tables/legal-review-view/resize-column.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).

## 10. Open questions on the way

- [q.legal-review-view-a-removed-column](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A column is removed (or a preview discarded) while some people have it resized, hidden, sorted on or in a filter. What happens to their views? If no answer: the column leaves every view: its width and hidden mark go, a sort on it is cleared back to the table's own order, and filter rules on it are dropped.
- [q.legal-review-view-narrowest-and-widest](../part-10-review-tables/legal-review-view/resize-column.md) (two-way door, open): How narrow and how wide may a person drag a column, the Name column included? If no answer: no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width.
- [q.legal-review-view-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): An archived table is read only for its owner and Legal Admins. May they still sort, filter, hide columns, wrap and resize on it for themselves? If no answer: yes: a person's view changes nothing anyone else sees, so it stays open on an archived table.
- [q.legal-review-view-on-duplicate](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A table is duplicated. Does the person who duplicates it get their view of the original on the copy? If no answer: no: the copy starts with the defaults for everyone.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
