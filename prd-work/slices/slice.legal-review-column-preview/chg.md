---
id: chg.2026-12-04.legal-review-column-preview
kind: change
title: A new column is previewed on the first 5 documents before it is run on the rest
slice: slice.legal-review-column-preview
status: open
---

# A new column is previewed on the first 5 documents before it is run on the rest

## 1. Why
Atlas LB-1884 asks for the preview the book already decides (`legal-review-column.preview`, every rule
`status: decided`, decision dec.2026-10-27.pm-is-the-reference, sources
`pm:request-2026-11-30-review-tables.md`). The ticket says nothing of it is built (`ours: no-code-yet`), and
the worked examples the ticket asks for first (`x.grace-previews-cap-amount`, `x.three-columns-on-5`,
`x.a-table-of-3`, `x.the-chat-never-previews`) are already on the page, so no worked example is written here.

**No book row needs to change**: every row this slice builds already exists and is decided, so each one keeps
its text and the code follows it. Nothing is added and nothing is removed. The two numbers the feature
promises — 100 columns per table and 5 documents per preview — stay exactly as they are; this slice makes the
code reach them, not change them. No stored field, object, automation or agent is touched: the sample store in
`app/src/data/reviewTables.ts` stands in for the backend, as the earlier review-table tickets decided, and the
`preview` tag the column shape already carries is the one this build sets.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-review-column.preview | changed | part-10-review-tables/legal-review-column/preview.md | target text kept; the code must follow it; why: t.01, d.01, d.03 |
| legal-review-column.preview.r.preview-on-5-from-the-dialog | changed | part-10-review-tables/legal-review-column/preview.md | target text kept; the code must follow it; why: t.02, d.02 |
| legal-review-column.preview.r.other-rows-show-not-run-yet | changed | part-10-review-tables/legal-review-column/preview.md | target text kept; the code must follow it; why: t.04, d.04 |
| legal-review-column.preview.r.while-in-preview | changed | part-10-review-tables/legal-review-column/preview.md | target text kept; the code must follow it; why: t.05, d.05 |

## 3. New and changed rows in full

```change
id: chg.2026-12-04.legal-review-column-preview
why: the preview the book already decides is built on the table screen; every row keeps its text and the code follows it
decisions: []
added: []
changed: [legal-review-column.preview, legal-review-column.preview.r.preview-on-5-from-the-dialog, legal-review-column.preview.r.other-rows-show-not-run-yet, legal-review-column.preview.r.while-in-preview]
removed: []
```

### part-10-review-tables/legal-review-column/preview.md, 2. Rules

#### legal-review-column.preview.r.preview-on-5-from-the-dialog · Preview on 5 from the Add columns dialog
**When** a person presses **Preview on 5** in the Add columns dialog, **the system shall** add every column of its list as a preview column, move the table to them, close the dialog, read each for the same first 5 rows, and show legal-review-column.preview.t.n-columns-previewed.

#### legal-review-column.preview.r.other-rows-show-not-run-yet · The other rows show ··· until the preview runs
**While** a column is in preview, **the system shall** show "···" in its cells outside the first 5 rows, with the hover "Not run yet".

#### legal-review-column.preview.r.while-in-preview · The toolbar's one box while columns are in preview
**While** one or more columns of the table are in preview, **the system shall** show one box in the toolbar, "N columns in preview · Discard · Run all", which reads "Previewing N columns…" while the 5 are read, with Discard off until they are.