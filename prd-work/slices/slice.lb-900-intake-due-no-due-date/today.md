---
slice: slice.lb-900-intake-due-no-due-date
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb900
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
---

# Today: the Due filter has no option for a request with no due date

The code was read on origin/main (app/src/data/intakeRecords.ts, app/src/clavia/intake/IntakeListScreen.tsx)
and the saved export of the gated read (backend/entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json).

## 1. The ask
> Should the Due filter have a 'No due date' option? — "1": Yes, last: Overdue, Today, This week, Next week, Later, No due date. Counts add up; the order people know stays.

(Atlas LB-900; Apoorva Ankit, reply e_6afadeb4f370ac581dfdcf8e, 2026-11-16.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.intake-list.scope.filters.due-no-due-date | rule-differs | feat.intake-list.scope.filters | five windows only; a request with no due date fits none, so the Due counts fall short of the view |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.intake-list.scope.filters | part-4-requests/feature-intake-list.md | changes | names the Due options, now with No due date last, and that the counts add up | t.01, t.02 |
| screen.intake-list.filter-due | screens/part-4-requests.md | changes | lists the Due options | t.01 |
| feat.intake-list.scope.option-counts | part-4-requests/feature-intake-list.md | reads | a count beside each option; unchanged | t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeRecords.ts | n/a | n/a | yes | `DUE_WINDOWS` holds five windows; `requestWhere` turns the picked one into a `GTE`/`LT` range on `properties.due` |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | the Due menu lists `DUE_WINDOWS`; `narrow` keeps one Due option ticked; each option's count is `useRequestCount` with that option |
| be:6ae72a5f6c50a7193ca4b114 (List Requests, gated) | v5 export | v5 | yes | the list read and the count read (`count_only`) both go through it; its `OPS` list holds `EXISTS` and `MISSING`; `where` leaves are ANDed, with no OR group |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The Due menu offers Overdue, Today, This week, Next week and Later only. | feat.intake-list.scope.filters | fe:data/intakeRecords.ts "export const DUE_WINDOWS = ['overdue', 'today', 'week', 'next', 'later'] as const" | no (decided: No due date last) |
| t.02 | A request with no `due` matches no window's range, so the five counts add up to less than the view's count. | feat.intake-list.scope.filters | fe:data/intakeRecords.ts "export function dueWindowRange(" | no |
| t.03 | The gated read accepts `MISSING`, and the Unassigned view already sends it on `assigneeName`, for both the list and the count. | feat.intake-list.scope.option-counts | be:6ae72a5f6c50a7193ca4b114 "'EXISTS','MISSING'" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `DueWindow`, `DUE_WINDOWS`, `dueWindowRange` across app/src | 2 (intakeRecords.ts, IntakeListScreen.tsx) |
| shared-code | the count read and the list read share `requestWhere` | 1 |
| history | n/a: a filter writes nothing | 0 |

### Found
(none)

## 6. Book and code disagree
The book was silent on a request with no due date. The PM decided on LB-900:
dec.2026-11-16.intake-due-filter-has-no-due-date-last.

## 7. Already true?
Answer: no. t.01 and t.02.

## 8. Open points for decide-cases
(none: a read only; no stored data, no message, no access change.)
