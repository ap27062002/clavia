---
id: chg.2026-11-16.lb-900-intake-due-no-due-date
kind: change
title: The Intake list's Due filter ends with No due date
slice: slice.lb-900-intake-due-no-due-date
status: open
---

# The Intake list's Due filter ends with No due date

## 1. Why
LB-900: a request with no due date fitted none of the five Due windows, so the Due counts did not
add up to the view's count. The PM chose a No due date option, last
(pm:answers.md "yes, last: Overdue, Today, This week, Next week, Later, No due date").
`fe:data/intakeRecords.ts` `dueWhere` sends `properties.due MISSING` for it, an operator the gated
read already accepts. No automation change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| feat.intake-list.scope.filters | changed | part-4-requests/feature-intake-list.md | names the six Due options, No due date last, and that the Due counts add up to the view; why: dec.2026-11-16.intake-due-filter-has-no-due-date-last |
| screen.intake-list.filter-due | changed | screens/part-4-requests.md | the six options, No due date last; why: dec.2026-11-16.intake-due-filter-has-no-due-date-last |
| q.feat-intake-list-due-no-due-date | added | part-4-requests/feature-intake-list.md | the question, answered from the ticket; why: request |
| proof.intake-due-no-due-date-counts-add-up | added | proofs.md | the order, the No due date list and the counts adding up; why: t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-16.lb-900-intake-due-no-due-date
why: The Due filter had no option for a request with no due date, so its counts did not add up to the view
decisions: [dec.2026-11-16.intake-due-filter-has-no-due-date-last]
added: [q.feat-intake-list-due-no-due-date, proof.intake-due-no-due-date-counts-add-up]
changed: [feat.intake-list.scope.filters, screen.intake-list.filter-due]
removed: []
```

The rows read as they are now written on their pages.
