---
id: dec.2026-12-02.a-cell-can-be-not-run
kind: decision
title: A cell can be Not run
status: agreed
---

# A cell can be Not run

## 1. Question
The new design shows a cell state Not run. Is it a cell status?

## 2. Choice

```decision
id: dec.2026-12-02.a-cell-can-be-not-run
question: The new design shows a cell state Not run. Is it a cell status?
options: [yes: Not run is a cell Clavia has not read for that column | no]
chosen: yes: Not run is a cell Clavia has not read for that column
reason: Hitansh Chandra, for the PM team, in chat, 2026-12-02, deciding item by item how the book meets the new design: pm:request-2026-12-02-review-tables-new-design.md "A cell can be **Not run**: Clavia has not read that document for that column".
door: two-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: []
changes: [feat.review-table-review.scope.review-states]
may_change_if: column conditions are added
```

## 3. Why
The request's example, a column whose condition is not met, needed a column condition the book does not have; round 2 settled that there is none (dec.2026-12-02.no-column-conditions-in-this-version). The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
