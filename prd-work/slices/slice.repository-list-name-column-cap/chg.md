---
slice: slice.repository-list-name-column-cap
title: LB-853: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-16.repository-list-name-column-cap
why: target text kept; the code must follow it (gap row rule-differs:legal-repository-document.r.the-list-loads-as-the-intake-list-does.name-column-balloons)
decisions: []
added: []
changed: [legal-repository-document.r.the-list-loads-as-the-intake-list-does]
removed: []
```

LB-853 (Hitansh Chandra, 16 Nov), point 4, sent back a third time: "the Name column is taking a
lot of space in the list view, and there is lot of column gap between Name and Type, please check
the design and accordingly have suitable column widths such that the list view does not look
weird." Reproduced on QA data: one document with a 230-character name set the whole table's Name
column to 400px (its own content only 150-170px wide), because `useFitColumns` measures every row
and sizes the column to the widest one it finds, with no cap of its own (only the *other* columns
have one, `shrinkTo`, once the table runs out of room). A 340px cap on the Name cell itself (read
by that same measurement) bounds what one outlier row can ask for.
