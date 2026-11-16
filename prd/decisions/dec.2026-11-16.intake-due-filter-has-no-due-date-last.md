---
id: dec.2026-11-16.intake-due-filter-has-no-due-date-last
kind: decision
title: The Due filter has a No due date option, last
status: agreed
---

# The Due filter has a No due date option, last

## 1. Question
The open question `q.feat-intake-list-due-no-due-date` on slice `slice.lb-900-intake-due-no-due-date`.

## 2. Choice

```decision
id: dec.2026-11-16.intake-due-filter-has-no-due-date-last
question: Should the Due filter have a No due date option, so a request with no due date fits one option and the Due counts add up to the view? (Atlas LB-900)
options: [yes, last: Overdue, Today, This week, Next week, Later, No due date | yes, first: No due date, Overdue, Today, This week, Next week, Later | no: keep the five windows]
chosen: yes, last: Overdue, Today, This week, Next week, Later, No due date
reason: pm:answers.md "yes, last: Overdue, Today, This week, Next week, Later, No due date"
door: two-way
decided_by: person: Apoorva Ankit (PM), 2026-11-16, Atlas LB-900 reply e_6afadeb4f370ac581dfdcf8e; step: pm answer
date: 2026-11-16
answers: [q.feat-intake-list-due-no-due-date]
changes: [feat.intake-list.scope.filters, screen.intake-list.filter-due]
```

## 3. Why
Decided in Atlas on LB-900: Apoorva Ankit (PM) replied "1" (reply e_6afadeb4f370ac581dfdcf8e), the
recommended option. Before it, a request with no due date fitted none of the five windows, so the
Due counts fell short of the view's count. The five windows themselves do not change: they still
have no gaps and no overlaps between them, and No due date is the one more option that covers the
rest. It is a filter option over a read, so nothing stored changes and it can be undone in one
commit (two-way door). Copied by `skills/dev-loop/scripts/sync_atlas.py decision`; the door set to
two-way to match the question.
