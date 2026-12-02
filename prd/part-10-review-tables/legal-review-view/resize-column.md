---
id: legal-review-view.resize-column
kind: action
thing: legal-review-view
verb: update
title: Resize a column of a review table, for yourself
feature: feat.review-table-filters.scope.widths
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.column-resize]
started_by: []
touches: [legal-review-view.l.width-columns]
writes_fields: [legal-review-view.f.widths, legal-review-view.f.table, legal-review-view.f.person]
writes_history: []
edits_kinds: []
reads: [legal-review-table, legal-review-column]
ours: no-code-yet
status: draft
old_ids: []
---

# Resize a column of a review table, for yourself

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-view-resize-column.md](../../answers/legal-review-view-resize-column.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Anyone who may see a table drags the right edge of a column's header to make it wider or narrower,
the Name column's too. The width is kept for that person on that table; no one else's grid changes.
The Name column stays in view on sideways scroll whatever its width. A column is never dragged narrower than its
header's type icon and three letters of its name, or wider than the grid. Nothing of it is built
(`ours: no-code-yet`).

## 2. Rules

#### legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person · Dragging a header's right edge sets the width, kept for the person
**When** a person drags the right edge of a column's header, **the system shall** set that column's width in their grid to where they let go, and keep it for them on that table.

```rule
id: legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person
ears: event
uses: [legal-review-view.f.widths]
cases: []
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.resize-column.x.grace-widens-liability-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "**Resize** by dragging its right edge. Widths are kept per person per table."
```

#### legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid · A column is no narrower than its icon and three letters, and no wider than the grid
**While** a person drags a column's right edge, the Name column's included, **the system shall** stop the column at the width of its header's type icon and the first three letters of its name, however far they drag it in, and at the grid's own width, however far they drag it out.

```rule
id: legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid
ears: state
uses: [legal-review-view.f.widths, legal-review-column.f.name, legal-review-column.f.answer-type]
cases: [empty-input]
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.resize-column.x.grace-drags-too-far]
sources:
  - pm:request-2026-11-30-review-tables.md "Take suitable limits, that make sense"
  - pm:request-2026-11-30-review-tables.md "coordinator's choice, told to him: no narrower than the header's type icon and three letters of its name, no wider than the grid"
```

Hitansh Chandra left the limits to us ("Take suitable limits, that make sense"); the coordinator chose these and told him.
The narrowest width keeps every column findable by its icon and name, and no column is wider than the grid can show.

#### legal-review-view.resize-column.r.the-name-column-resizes-and-stays-in-view · The Name column resizes too, and stays in view
**When** a person drags the Name column's right edge, **the system shall** set its width like any column's, and keep the Name column in view, at any width, when the grid scrolls sideways.

```rule
id: legal-review-view.resize-column.r.the-name-column-resizes-and-stays-in-view
ears: event
uses: [legal-review-view.f.widths]
cases: []
states: []
level: edge
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.resize-column.x.grace-widens-liability-cap]
sources:
  - pm:request-2026-11-30-review-tables.md "The Name column can be dragged wider or narrower like every other column, and stays in view on sideways scroll."
```

#### legal-review-view.resize-column.r.widths-are-each-persons-own · A width changes only the person's own grid
**If** a column width arrives from a person who may not see the table (legal-review-table.c.may-see), as a Legal Admin always may, **then the system shall** refuse it; anyone on the table sets widths for their own grid only, every role alike, kept in their view.

```rule
id: legal-review-view.resize-column.r.widths-are-each-persons-own
ears: unwanted
uses: [legal-review-table.c.may-change-their-own-view, legal-review-view.f.person, legal-review-view.f.table, legal-review-view.f.widths, legal-review-view.f.sort, legal-review-view.f.filters, legal-review-view.f.hidden-columns, legal-review-view.f.wrap]
cases: [who-may, server-check]
states: []
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-view.resize-column.x.grace-widens-liability-cap, legal-review-view.resize-column.x.a-call-for-priya]
sources:
  - pm:request-2026-11-30-review-tables.md "column widths (the Name column's too)"
  - pm:request-2026-11-30-review-tables.md "They change only that person's view."
```

## 3. Examples

```example
id: legal-review-view.resize-column.x.grace-widens-liability-cap
rules: [legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person, legal-review-view.resize-column.r.the-name-column-resizes-and-stays-in-view, legal-review-view.resize-column.r.widths-are-each-persons-own]
case: happy path
states: []
given:
  - Grace and Matt both have "Supplier renewals" open, with 12 columns
when: Grace drags Liability cap's right edge to twice its width, narrows the Name column, and scrolls the grid to the last column
then:
  - Liability cap is twice as wide in her grid; Matt's is unchanged
  - the narrower Name column stays at the left while the other columns scroll past
  - read back: Grace opens the table the next day and both widths are as she left them
proof: none
```

```example
id: legal-review-view.resize-column.x.grace-drags-too-far
rules: [legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid]
case: empty-input
states: []
given:
  - Grace has "Supplier renewals" open; Liability cap is a Currency column
when: Grace drags Liability cap's right edge far to the left, past its header's start, then drags the Name column's right edge past the right side of the grid
then:
  - Liability cap stops at its type icon and "Lia"; it never shrinks to nothing
  - the Name column stops at the grid's own width
  - read back: Grace reopens the table; both widths are as she left them, at those limits
proof: none
```

```example
id: legal-review-view.resize-column.x.a-call-for-priya
rules: [legal-review-view.resize-column.r.widths-are-each-persons-own]
case: who-may
states: []
given:
  - Priya, a Legal Junior, is not on "Supplier renewals"
when: a width is sent in her name
then:
  - the call is refused and no view is written
  - read back: Grace's widths are as they were
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-view.resize-column~legal-review-view.l.width-columns | legal-review-view.l.width-columns | keep | the column is not changed; the person's view stores its width under the column's id | legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person | decided | see legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person |

## 5. People part way through
None: a person's view has no part-way state, and no reach row names one (legal-review-view, sections 4
and 5).

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-view.resize-column.k.same-time | same-time | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.resize-column.k.copy | copy | legal-review-table.duplicate.r.every-view-of-the-copy-starts-from-the-defaults |
| legal-review-view.resize-column.k.outside | outside | n/a: a width sends nothing out of the app |
| legal-review-view.resize-column.k.who-may | who-may | legal-review-view.resize-column.r.widths-are-each-persons-own |
| legal-review-view.resize-column.k.server-check | server-check | legal-review-view.resize-column.r.widths-are-each-persons-own |
| legal-review-view.resize-column.k.time | time | n/a: a width holds until the person drags it again |
| legal-review-view.resize-column.k.changed-while-open | changed-while-open | legal-review-view.r.the-latest-change-of-a-setting-holds |
| legal-review-view.resize-column.k.empty-input | empty-input | legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid |
| legal-review-view.resize-column.k.deleted-link | deleted-link | legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-view.resize-column.k.read-cap | read-cap | n/a: it reads only the table and the column it sizes |
| legal-review-view.resize-column.k.read-only | read-only | legal-review-view.r.a-view-stays-the-persons-own-on-an-archived-table |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-view.resize-column.t.resize-edge | screen.review-table.column-resize | no words: the header's right edge, dragged | sets this person's width for the column, kept on this table; nobody else's grid changes | legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person | n/a: no code yet |

## 8. Open questions

```question
id: q.legal-review-view-narrowest-and-widest
blocks: [legal-review-view.resize-column.r.drag-the-right-edge-kept-per-person]
ask: How narrow and how wide may a person drag a column, the Name column included?
options: [no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width | no limits]
recommended: no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width
default_if_no_answer: no narrower than its header's type icon and three letters of its name, and no wider than the grid's own width
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Take suitable limits, that make sense": Hitansh Chandra, 2026-11-30, answering this question in chat; the coordinator's choice, told to him: no narrower than the header's type icon and three letters of its name, and no wider than the grid's own width (the first option), carried into legal-review-view.resize-column.r.no-narrower-than-three-letters-no-wider-than-the-grid (new)
```
