---
id: chg.2026-12-04.legal-review-column-discard-preview
kind: change
title: One preview column is thrown away from its card or its menu
slice: slice.legal-review-column-discard-preview
status: open
---

# One preview column is thrown away from its card or its menu

## 1. Why
Atlas LB-1883 asks for the other two ways the book decides a preview column is discarded
(`legal-review-column.discard-preview`, both rules `status: decided`, decision
dec.2026-10-27.pm-is-the-reference, sources `pm:request-2026-11-30-review-tables.md`). The ticket says nothing
of it is built (`ours: no-code-yet`), and the worked examples the ticket asks for first
(`x.matt-discards-three`, `x.lena-cannot-discard`, `x.grace-removes-one-preview`) are already on the page, so
no worked example is written here. One of the three ways — **Discard** in the toolbar's preview box — was
built by LB-1884 (PR #1314, e42df350c); this slice builds the other two: **×** on the column card after a
preview, and **Delete column** on a preview column's menu, each taking that one preview column and its answers
out, with no ask and no Undo, leaving every other preview column as it is, saying "Removed the preview of
<name>", and off while that column's 5 rows are still being read.

**No book row needs to change**: every row this slice builds already exists and is decided, so each one keeps
its text and the code follows it. Nothing is added and nothing is removed. The two numbers the feature
promises — 100 columns per table and 5 documents per preview — stay exactly as they are. No stored field,
object, automation or agent is touched: the sample store in `app/src/data/reviewTables.ts` stands in for the
backend, as the earlier review-table tickets decided, and the `preview` tag the column shape already carries is
the one this build reads.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-column.discard-preview | changed | part-10-review-tables/legal-review-column/discard-preview.md | target text kept; the code must follow it; why: t.01, t.02, d.01, d.02 |
| legal-review-column.discard-preview.r.discard-removes-every-preview-column | changed | part-10-review-tables/legal-review-column/discard-preview.md | target text kept; the code must follow it; why: t.04, t.05, d.04 (built by LB-1884, e42df350c) |
| legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu | changed | part-10-review-tables/legal-review-column/discard-preview.md | target text kept; the code must follow it; why: t.01, t.02, t.03, t.05, d.01, d.02, d.03, d.04 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-column-discard-preview
why: the other two ways the book decides a preview column is discarded are built on the table screen; every row keeps its text and the code follows it
decisions: []
added: []
changed: [legal-review-column.discard-preview, legal-review-column.discard-preview.r.discard-removes-every-preview-column, legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu]
removed: []
```

### part-10-review-tables/legal-review-column/discard-preview.md, 2. Rules

#### legal-review-column.discard-preview.r.discard-removes-every-preview-column · Discard takes every preview column and its answers
**When** a person presses **Discard** in the toolbar's preview box, **the system shall** take every preview column of the table out with its answers, take the box away, and show legal-review-column.discard-preview.t.discarded, with no ask first and no Undo; **while** the 5 rows are still being read, Discard is off.

#### legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu · One preview column goes from its menu or its card
**When** a person presses **Delete column** on a preview column's menu, or × on the column card after a preview, **the system shall** take that preview column out with its answers, with no ask first and no Undo, leave every other preview column as it is, and show legal-review-column.discard-preview.t.removed-the-preview; **while** that column's 5 rows are still being read, × and Delete column are off, as Discard is.
