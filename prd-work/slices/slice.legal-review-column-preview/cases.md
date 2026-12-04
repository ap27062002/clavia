---
id: cases.legal-review-column-preview
kind: cases
slice: slice.legal-review-column-preview
change: chg.2026-12-04.legal-review-column-preview
status: draft
---

# Cases: slice.legal-review-column-preview

## 1. What changes
The preview the book decides is built on the Review Tables table screen: the column card's Preview and the Add
columns dialog's Preview on 5 add their columns tagged Preview, move the table to them and read only the first
5 rows of the table's current order; cells outside those 5 show "···" with the hover "Not run yet"; and the
toolbar shows one "N columns in preview · Discard · Run all" box. Every book row keeps its text and the code
follows it.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-column.preview | legal-review-column | create | the column card's Preview and the Add columns dialog's Preview on 5 call it: the column is added tagged Preview, the table moves to it and only the first 5 rows are read | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-column.preview~legal-review-column.l.mentions | ripple | legal-review-column.l.mentions | keep | keep | the columns a preview prompt mentions are not changed; the preview column is read after them on its 5 rows (legal-review-column.r.column-read-after-columns-mentions-column) | none | two-way | see legal-review-column.preview~legal-review-column.l.mentions |
| legal-review-column.preview~legal-review-view.l.sort-column | ripple | legal-review-view.l.sort-column | keep | keep | no sort names the column before it is added; the person's sort decides which 5 rows are read (legal-review-table.r.preview-reads-the-first-5-in-the-current-order) | none | two-way | see legal-review-column.preview~legal-review-view.l.sort-column |
| legal-review-column.preview~legal-review-view.l.filter-columns | ripple | legal-review-view.l.filter-columns | keep | keep | no filter names the column before it is added, so every view's filters stay as they were (legal-review-view.r.settings-kept-per-person-per-table) | none | two-way | see legal-review-column.preview~legal-review-view.l.filter-columns |
| legal-review-column.preview~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | keep | keep | a reading that waits or runs goes on; the reading this action starts for the column waits its turn (legal-review-reading.start.r.one-reading-at-a-time-per-table); the sample store records a reading without running it | none | two-way | see legal-review-column.preview~legal-review-reading.l.columns |

## 4. Part-way rows
None: a column holds nobody part way through anything, and a reading that waits or runs holds no person
(legal-review-column section 5). What the preview does to a reading that waits or runs is the ripple row on
legal-review-reading.l.columns above.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the action declares `writes_history: []`, and the book's page 6 writes no history row for a preview.

## 7. Other rows
None: no other row. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. Every rule it builds is `decided`
(dec.2026-10-27.pm-is-the-reference), the small-table question the page names is answered
(q.legal-review-column-a-preview-of-a-small-table, Hitansh Chandra, 2026-11-30), the stored shape this action
writes into is already decided (dec.2026-12-03.review-tables-are-stored-as-their-own-objects), and today.md's
o.01 and o.02 are two-way: the sample store stands in for the backend, and the sample store keeps no per-person
sort.