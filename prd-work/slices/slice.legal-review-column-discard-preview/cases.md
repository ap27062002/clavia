---
id: cases.legal-review-column-discard-preview
kind: cases
slice: slice.legal-review-column-discard-preview
change: chg.2026-12-04.legal-review-column-discard-preview
status: draft
---

# Cases: slice.legal-review-column-discard-preview

## 1. What changes
The other two ways the book decides a preview column is discarded are built on the Review Tables table screen:
× on the column card after a preview and **Delete column** on a preview column's menu each take that one preview
column out with its answers, with no ask and no Undo, leave every other preview column as it is, say "Removed
the preview of <name>", and are off while that column's 5 rows are still being read. Every book row keeps its
text and the code follows it; the toolbar's **Discard** (LB-1884, e42df350c) is already built and is reused.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-review-column.discard-preview | legal-review-column | delete | chg names legal-review-column.discard-preview | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-review-column.discard-preview~legal-review-answer.l.column | ripple | legal-review-answer.l.column | cascade | cascade | the 5 answers of a discarded preview column go with it, with their history and comments, exactly as the toolbar's Discard already does | none | two-way | see legal-review-column.discard-preview~legal-review-answer.l.column |
| legal-review-column.discard-preview~legal-review-reading.l.columns | ripple | legal-review-reading.l.columns | clear | clear | while the preview's own reading still has the column's 5 rows to read, Discard, × and Delete column are all off (the busy state this slice builds); any other reading that still has the column to read drops its cells and goes on | none | two-way | see legal-review-column.discard-preview.r.one-preview-column-removed-from-its-menu |
| legal-review-column.discard-preview~legal-review-column.l.mentions | ripple | legal-review-column.l.mentions | clear | clear | a column whose prompt mentions the discarded preview column keeps the words of the mention as plain text, as a remove leaves it | none | two-way | see legal-review-column.remove.r.a-mention-becomes-plain-text |
| legal-review-column.discard-preview~legal-review-view.l.width-columns | ripple | legal-review-view.l.width-columns | clear | clear | a width a person kept for the discarded preview column goes, as a remove takes it | none | two-way | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.hidden-columns | ripple | legal-review-view.l.hidden-columns | clear | clear | a person who hid the discarded preview column is not left holding a hidden gone column | none | two-way | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.sort-column | ripple | legal-review-view.l.sort-column | clear | clear | a person sorted by the discarded preview column loses that sort, as a remove clears it | none | two-way | see legal-review-view.r.a-removed-column-leaves-every-view |
| legal-review-column.discard-preview~legal-review-view.l.filter-columns | ripple | legal-review-view.l.filter-columns | clear | clear | a person's filter rule on the discarded preview column is cleared, as a remove clears it | none | two-way | see legal-review-view.r.a-removed-column-leaves-every-view |

## 4. Part-way rows
None: a column holds nobody part way through anything, and a reading that waits or runs holds no person
(legal-review-column section 5). What the discard does to a reading that still has the column to read is the
ripple row on legal-review-reading.l.columns above.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the action declares `writes_history: []`, and the book's page 6 writes no history row for a discard.

## 7. Other rows
None: no other row. The hard-part judge adds them.

## 8. Questions
None: no one-way door and no open question blocks this slice. Both rules it builds are `decided`
(dec.2026-10-27.pm-is-the-reference); the two questions the page names are answered
(q.legal-review-column-a-discard-asks-first, "no ask and no Undo", and
q.legal-review-column-discard-while-the-5-are-read, "every way to discard a preview is off until its 5 rows are
read", both Hitansh Chandra, 2026-11-30); and today.md's o.01 and o.02 are two-way: the sample store stands in
for the backend, and a discard writes the table's history line and no history row of its own.
