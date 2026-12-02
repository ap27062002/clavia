---
id: dec.2026-12-02.columns-move-only-by-dragging
kind: decision
title: Columns move only by dragging their header
status: agreed
---

# Columns move only by dragging their header

## 1. Question
The column menu had Move left and Move right. The new design has none. Keep them?

## 2. Choice

```decision
id: dec.2026-12-02.columns-move-only-by-dragging
question: The column menu had Move left and Move right. The new design has none. Keep them?
options: [remove them; columns move by dragging their header | keep them]
chosen: remove them; columns move by dragging their header
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "Move left and Move right (columns move by dragging their header)".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-columns.scope.column-menu, feat.review-table-columns.scope.reorder, legal-review-column.move.r.move-left-and-right-from-the-menu, legal-review-column.move.k.numeric-range, legal-review-column.f.position, screen.review-column-menu.move-left, screen.review-column-menu.move-right]
may_change_if: keyboard users cannot move a column
```

## 3. Why
legal-review-column.move keeps its drag start. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
