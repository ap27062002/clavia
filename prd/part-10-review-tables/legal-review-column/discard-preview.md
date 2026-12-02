---
id: legal-review-column.discard-preview
kind: action
thing: legal-review-column
verb: delete
title: Discard a preview column, or every preview column
feature: feat.review-table-columns.scope.preview
who_may: [actor.legal-admin, actor.lawyer]
started_from: [screen.review-table.preview-box-discard, screen.review-column-card.close, screen.review-column-menu.remove-preview]
started_by: []
touches: [legal-review-answer.l.column, legal-review-reading.l.columns, legal-review-column.l.mentions, legal-review-view.l.width-columns, legal-review-view.l.hidden-columns, legal-review-view.l.sort-column, legal-review-view.l.filter-columns]
writes_fields: [legal-review-column.f.preview, legal-review-table.f.last-updated]
writes_history: []
edits_kinds: []
reads: [legal-review-table]
ours: no-code-yet
status: draft
old_ids: []
---

# Discard a preview column, or every preview column

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/legal-review-column-discard-preview.md](../../answers/legal-review-column-discard-preview.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A preview column is taken out of the table with its answers in three ways: **Discard** in the toolbar's
preview box takes every preview column; × on the column card after a preview, and **Delete column** on a
preview column's menu, take that one. The column and its 5 answers are gone; the documents are not
changed. A column that is no longer a preview is removed with legal-review-column.remove instead. Who may:
legal-review-table.c.may-change-columns. Nothing of
it is built (`ours: no-code-yet`).

## 2. Rules

#### legal-review-column.discard-preview.r.discard-removes-every-preview-column · Discard takes every preview column and its answers
**When** a person presses **Discard** in the toolbar's preview box, **the system shall** take every preview column of the table out with its answers, take the box away, and show legal-review-column.discard-preview.t.discarded, with no ask first and no Undo; **while** the 5 rows are still being read, Discard is off.

```rule
id: legal-review-column.discard-preview.r.discard-removes-every-preview-column
ears: event
uses: [legal-review-column.f.preview, legal-review-table.c.may-change-columns, legal-review-column.preview.r.while-in-preview, legal-review-column.discard-preview.t.discarded]
cases: [input-while-busy, confirm-first]
states: [legal-review-column.s.preview, legal-review-reading.s.running]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.discard-preview.x.matt-discards-three, legal-review-column.discard-preview.x.lena-cannot-discard]
sources:
  - pm:request-2026-11-30-review-tables.md "Discard removes every preview column: "
  - pm:request-2026-11-30-review-tables.md "while the 5 are read; Discard is off then)."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

The server refuses a discard from anyone who may not change columns
(legal-review-table.r.the-server-checks-every-action).

#### legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu · One preview column goes from its menu or its card
**When** a person presses **Delete column** on a preview column's menu, or × on the column card after a preview, **the system shall** take that preview column out with its answers, with no ask first and no Undo, leave every other preview column as it is, and show legal-review-column.discard-preview.t.removed-the-preview; **while** that column's 5 rows are still being read, × and Delete column are off, as Discard is.

```rule
id: legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu
ears: event
uses: [legal-review-column.f.preview, legal-review-column.discard-preview.t.removed-the-preview]
cases: [input-while-busy]
states: [legal-review-column.s.preview]
status: decided
decision: dec.2026-10-27.pm-is-the-reference
questions: []
examples: [legal-review-column.discard-preview.x.grace-removes-one-preview]
sources:
  - pm:request-2026-11-30-review-tables.md "- each preview column can also be removed from its menu: "
  - pm:request-2026-11-30-review-tables.md "× removes the preview column and its answers."
  - pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)"
```

Every way to discard a preview is off while its 5 rows are read (the PM's answer to
q.legal-review-column-discard-while-the-5-are-read, group 3), and no discard asks first or offers Undo: only 5 answers
per column are lost, and Preview reads them again (the PM's answer to q.legal-review-column-a-discard-asks-first, group 1;
Hitansh Chandra, 2026-11-30).

## 3. Examples

```example
id: legal-review-column.discard-preview.x.matt-discards-three
rules: [legal-review-column.discard-preview.r.discard-removes-every-preview-column]
case: happy path
states: [legal-review-column.s.preview]
given:
  - the toolbar box reads "Previewing 3 columns…", then "3 columns in preview · Discard · Run all"
when: Matt tries Discard while the box reads Previewing, then presses it once the box changes
then:
  - Discard was off while the 5 rows were read
  - the three columns and their answers go, the box goes, and the message reads "Discarded the preview"
  - read back: Matt reloads the table; none of the three columns is there, and the documents' other answers are as they were
proof: none
```

```example
id: legal-review-column.discard-preview.x.lena-cannot-discard
rules: [legal-review-column.discard-preview.r.discard-removes-every-preview-column]
case: who-may
states: [legal-review-column.s.preview]
given:
  - Cap amount is a preview column; Lena has Review
when: Lena opens Cap amount's menu and sends a discard straight to the server
then:
  - the menu has no Delete column, and no preview box shows to her
  - the discard is refused, and Cap amount stays a preview
proof: none
```

```example
id: legal-review-column.discard-preview.x.grace-removes-one-preview
rules: [legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu]
case: happy path
states: [legal-review-column.s.preview]
given:
  - Cap amount and Governing law are preview columns
when: Grace presses Delete column on Cap amount's menu
then:
  - Cap amount and its 5 answers go; Governing law stays a preview, and the box reads "1 columns in preview · Discard · Run all"
  - the message reads "Removed the preview of Cap amount"
  - read back: Grace reloads the table; only Governing law is in preview
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| legal-review-column.discard-preview~legal-review-answer.l.column | legal-review-answer.l.column | cascade | the 5 answers of each preview column go with it, with their history and comments, as a remove takes a column's answers | legal-review-column.discard-preview.r.discard-removes-every-preview-column | decided | see legal-review-column.discard-preview.r.discard-removes-every-preview-column |
| legal-review-column.discard-preview~legal-review-reading.l.columns | legal-review-reading.l.columns | clear | while the preview's own reading still has the column's 5 rows to read, Discard, × and Remove are all off (legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu); any other reading that still has the column to read drops its cells, its total drops, and the rest goes on | legal-review-reading.r.a-removed-column-or-row-leaves-the-reading | decided | see legal-review-reading.r.a-removed-column-or-row-leaves-the-reading |
| legal-review-column.discard-preview~legal-review-column.l.mentions | legal-review-column.l.mentions | clear | a column whose prompt mentions the preview column keeps the words of the mention as plain text, as a remove leaves it | legal-review-column.remove.r.a-mention-becomes-plain-text | decided | see legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.discard-preview~legal-review-view.l.width-columns | legal-review-view.l.width-columns | clear | a width a person kept for the preview column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.hidden-columns | legal-review-view.l.hidden-columns | clear | a person who hid the preview column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.sort-column | legal-review-view.l.sort-column | clear | a person sorted by the preview column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.filter-columns | legal-review-view.l.filter-columns | clear | a person's filter rule on the preview column | legal-review-view.r.a-removed-column-leaves-every-view | decided | see legal-review-view.r.a-removed-column-leaves-every-view |

## 5. People part way through
None: a column holds nobody part way through anything, and a reading that waits or runs (legal-review-reading section 4) holds no person; what it does to a reading that still has the column to read is the ripple row on legal-review-reading.l.columns.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| legal-review-column.discard-preview.k.same-time | same-time | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.discard-preview.k.copy | copy | n/a: a discard copies nothing |
| legal-review-column.discard-preview.k.outside | outside | n/a: a discard changes only the table and sends nothing out |
| legal-review-column.discard-preview.k.who-may | who-may | legal-review-column.discard-preview.r.discard-removes-every-preview-column |
| legal-review-column.discard-preview.k.server-check | server-check | legal-review-table.r.the-server-checks-every-action |
| legal-review-column.discard-preview.k.time | time | n/a: the discard takes effect when pressed, and its message has no Undo |
| legal-review-column.discard-preview.k.empty-input | empty-input | n/a: a discard takes no input; it acts on the preview columns it is pressed for |
| legal-review-column.discard-preview.k.deleted-link | deleted-link | legal-review-column.move.r.two-people-change-columns-at-once-the-later-wins |
| legal-review-column.discard-preview.k.changed-while-open | changed-while-open | legal-review-table.r.changes-by-others-show-live |
| legal-review-column.discard-preview.k.read-cap | read-cap | n/a: a discard reads one table's preview columns, at most 100 (legal-review-table.r.at-most-100-columns) |
| legal-review-column.discard-preview.k.confirm-first | confirm-first | legal-review-column.discard-preview.r.discard-removes-every-preview-column |
| legal-review-column.discard-preview.k.input-while-busy | input-while-busy | legal-review-column.discard-preview.r.discard-removes-every-preview-column |
| legal-review-column.discard-preview.k.part-done | part-done | q.legal-review-column-a-lost-or-half-saved-change |
| legal-review-column.discard-preview.k.call-fails | call-fails | q.legal-review-column-a-lost-or-half-saved-change |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| legal-review-column.discard-preview.t.discarded | screen.review-table.preview-box-discard | Discarded the preview | every preview column and its answers are gone, with no Undo | legal-review-column.discard-preview.r.discard-removes-every-preview-column | yes |
| legal-review-column.discard-preview.t.removed-the-preview | screen.review-column-menu.remove-preview | Removed the preview of <name> | that one preview column and its answers are gone, with no Undo; the other preview columns stay | legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | yes |

## 8. Open questions

```question
id: q.legal-review-column-a-discard-asks-first
blocks: [legal-review-column.discard-preview.k.confirm-first]
ask: Does discarding a preview ask first, and does its message have Undo? The request gives Discarded the preview and Removed the preview of <name> with no ask and no Undo.
options: [no ask and no Undo: only 5 answers per column are lost, and Preview reads them again (recommended) | no ask, with Undo for 10 seconds | ask first, as removing a column does]
recommended: no ask and no Undo: only 5 answers per column are lost, and Preview reads them again
default_if_no_answer: no ask and no Undo: only 5 answers per column are lost, and Preview reads them again
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Yes, model it (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 1 of the open-question groups, given for every question of the group (owner rule: where the request has no message for a case, the book writes the words after the nearest line of the request and names the case; an act the request gives no message keeps none, and gets no Undo unless it can be put back); for this question it means the recommended option: no ask and no Undo: only 5 answers per column are lost, and Preview reads them again, carried into legal-review-column.discard-preview.r.discard-removes-every-preview-column, legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu, legal-review-column.discard-preview.k.confirm-first
```

```question
id: q.legal-review-column-discard-while-the-5-are-read
blocks: [legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu]
ask: While a preview's 5 rows are still being read, are × on the card and Delete column on the column's menu off, as Discard is?
options: [yes: every way to discard a preview is off until its 5 rows are read (recommended) | no: × and Remove stop the preview's reading and take the column out at once]
recommended: yes: every way to discard a preview is off until its 5 rows are read
default_if_no_answer: yes: every way to discard a preview is off until its 5 rows are read
door: two-way
level: edge
who: [product]
status: answered
answer: pm:request-2026-11-30-review-tables.md "Read only what's needed (Rec.)": Hitansh Chandra, 2026-11-30, his answer for group 3 of the open-question groups, given for every question of the group (owner rule: a reading reads only what it can and needs to, in the order it was asked, says nothing when there is nothing to read, never retries an Unreadable file (Upload a better copy does), and its outcome shows to the person who looks, once; a verified answer stays verified unless a person changes it); for this question it means the recommended option: yes: every way to discard a preview is off until its 5 rows are read, carried into legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu
```
