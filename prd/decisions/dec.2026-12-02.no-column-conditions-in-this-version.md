---
id: dec.2026-12-02.no-column-conditions-in-this-version
kind: decision
title: Columns have no conditions in this version
status: agreed
---

# Columns have no conditions in this version

## 1. Question
The request's example of a Not run cell is a column whose condition is not met. Does a column carry a condition?

## 2. Choice

```decision
id: dec.2026-12-02.no-column-conditions-in-this-version
question: The request's example of a Not run cell is a column whose condition is not met. Does a column carry a condition?
options: [no column conditions in this version (@ mentions only); a cell is Not run only where Clavia has not read it yet | add a condition to a column]
chosen: no column conditions in this version (@ mentions only); a cell is Not run only where Clavia has not read it yet
reason: Hitansh Chandra, for the PM team, on a question card, 2026-12-02 (round 2 of the request): pm:request-2026-12-02-review-tables-new-design.md "no column conditions in this version (@ mentions only). A cell is Not run only where Clavia has not read it yet, for example a stopped reading or the rows outside a preview.".
door: one-way
decided_by: Hitansh Chandra
date: 2026-12-02
answers: [q.legal-review-answer-not-run-for-a-column-condition]
changes: [kind.legal-review-cell-status.not-run, legal-review-answer.r.a-cell-clavia-has-not-read-is-not-run, legal-review-answer.c.is-counted]
may_change_if: people need a column read only for some documents
```

## 3. Why
A condition would be a new stored part of a column, so a person decides it. The request says it wins over the 30 Nov request and over the design where they disagree (chg.2026-12-02.review-tables-new-design).
