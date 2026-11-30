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
- **Its own rules:** 4 (4 decided).
- **Linked things it reaches:** 1 rows. **People part way through:** 0 rows.
- **At a glance:** legal-review-view.l.width-columns → keep. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

Anyone who may see a table drags the right edge of a column's header to make it wider or narrower,
the Name column's too. The width is kept for that person on that table; no one else's grid changes.
The Name column stays in view on sideways scroll whatever its width. A column is never dragged narrower than its
header's type icon and three letters of its name, or wider than the grid. Nothing of it is built
(`ours: no-code-yet`).

(from [part-10-review-tables/legal-review-view/resize-column.md](../part-10-review-tables/legal-review-view/resize-column.md))

## 2. Rules it follows

#### legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person · Dragging a header's right edge sets the width, kept for the person
**When** a person drags the right edge of a column's header, **the system shall** set that column's width in their grid to where they let go, and keep it for them on that table.
- Status: decided.
- Example legal-review-view.resize-column.x.grace-widens-liability-cap: Given Grace and Matt both have "Supplier renewals" open, with 12 columns. When Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column. Then Liability cap is twice as wide in her grid; Matt's is unchanged; the narrower Name column stays at the left while the other columns scroll past; read back: Grace opens the table the next day and both widths are as she left them.

#### legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid · A column is no narrower than its icon and three letters, and no wider than the grid
**While** a person drags a column's right edge, the Name column's included, **the system shall** stop the column at the width of its header's type icon and the first three letters of its name, however far they drag it in, and at the grid's own width, however far they drag it out.
- Status: decided.
- Example legal-review-view.resize-column.x.grace-drags-too-far: Given Grace has "Supplier renewals" open; Liability cap is a Currency column. When Grace drags Liability cap's right edge far to the left, past its header's start, then drags the Name column's right edge past the right side of the grid. Then Liability cap stops at its type icon and "Lia"; it never shrinks to nothing; the Name column stops at the grid's own width; read back: Grace reopens the table; both widths are as she left them, at those limits.

#### legal-review-view.resize-column.r.the-name-column-resizes-and-stays-in-view · The Name column resizes too, and stays in view
**When** a person drags the Name column's right edge, **the system shall** set its width like any column's, and keep the Name column in view, at any width, when the grid scrolls sideways.
- Status: decided.
- Example legal-review-view.resize-column.x.grace-widens-liability-cap: Given Grace and Matt both have "Supplier renewals" open, with 12 columns. When Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column. Then Liability cap is twice as wide in her grid; Matt's is unchanged; the narrower Name column stays at the left while the other columns scroll past; read back: Grace opens the table the next day and both widths are as she left them.

#### legal-review-view.resize-column.r.widths-are-each-persons-own · A width changes only the person's own grid
**If** a column width arrives from a person who may not see the table (legal-review-table.c.may-see), as a Legal Admin always may, **then the system shall** refuse it; anyone on the table sets widths for their own grid only, every role alike, kept in their view.
- Status: decided.
- Uses the test [legal-review-table.c.may-change-their-own-view](../part-10-review-tables/legal-review-table/00-about.md) (may sort, filter, search, hide columns and wrap text for themselves): the person may see the table, whatever their role. It changes only their own view (legal-review-view.r.settings-kept-per-person-per-table). It holds on an archived table too, for the owner and Legal Admins who see it (legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table)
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
- **copy**: [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- **deleted-link**: [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- **empty-input**: [legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid](../part-10-review-tables/legal-review-view/resize-column.md) · A column is no narrower than its icon and three letters, and no wider than the grid (decided).
- **outside**: n/a, a width sends nothing out of the app.
- **read-cap**: n/a, it reads only the table and the column it sizes.
- **read-only**: [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).
- **same-time**: [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- **server-check**: [legal-review-view.resize-column.r.widths-are-each-persons-own](../part-10-review-tables/legal-review-view/resize-column.md) · A width changes only the person's own grid (decided).
- **time**: n/a, a width holds until the person drags it again.
- **who-may**: [legal-review-view.resize-column.r.widths-are-each-persons-own](../part-10-review-tables/legal-review-view/resize-column.md) · A width changes only the person's own grid (decided).

## 8. Where the screen says something else

- screen.review-table.column-resize shows: no words: the header's right edge, dragged. What really happens: sets this person's width for the column, kept on this table; nobody else's grid changes (rule [legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person](../part-10-review-tables/legal-review-view/resize-column.md)).

## 9. Rules on other pages that decide part of this

- [legal-review-view.r.the-latest-change-of-a-setting-holds](../part-10-review-tables/legal-review-view/00-about.md) · The latest change of a setting holds (unknown; open: q.legal-review-view-two-places-at-once).
- [legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults](../part-10-review-tables/legal-review-table/duplicate.md) · Every view of the copy starts from the defaults (decided).
- [legal-review-view.r.a-removed-column-leaves-every-view](../part-10-review-tables/legal-review-view/00-about.md) · A removed column leaves every view (decided).
- [legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table](../part-10-review-tables/legal-review-view/00-about.md) · A view stays the person's own on an archived table (decided).

## 10. Open questions on the way

- [q.legal-review-view-narrowest-and-widest](../part-10-review-tables/legal-review-view/resize-column.md) (two-way door, answered): How narrow and how wide may a person drag a column, the Name column included? If no answer: no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width.
- [q.legal-review-view-two-places-at-once](../part-10-review-tables/legal-review-view/00-about.md) (two-way door, open): A person changes the same setting of their view in two places close together (two tabs, or the toolbar and the chat). Which change holds? If no answer: the one made last, shown in both places.

See also: [the legal-review-view page](../part-10-review-tables/legal-review-view/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
