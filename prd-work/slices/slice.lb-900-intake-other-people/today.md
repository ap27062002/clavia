---
slice: slice.lb-900-intake-other-people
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

# Today: the people filters offer only the app's users

The code was read on origin/main (app/src/data/intakeRecords.ts, app/src/clavia/intake/IntakeListScreen.tsx)
and the saved export of the gated read (backend/entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_7.json).

## 1. The ask
> Add "Other people" last, for people who are not app users, so counts add up — and should the requests held by people who are not app users go under "Other people" in Assigned to too? — "the PM answered add Other people to Assigned to and submitted"

(Atlas LB-900, question in comment e_6afaed01f370ac581dff3d63; the answer relayed by Vinay Khatri in chat, 2026-11-16, not written on the ticket.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.intake-list.scope.filters.other-people | rule-differs | feat.intake-list.scope.filters | Assigned to and Submitted by offer only the app's users; a request held or submitted by anyone else fits no choice, so the counts fall short of the view |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.intake-list.scope.filters | part-4-requests/feature-intake-list.md | changes | names Other people, last, in both people filters, and that their counts add up | t.01, t.02, t.03 |
| screen.intake-list.filter-assigned-to | screens/part-4-requests.md | changes | lists the Assigned to choices | t.01 |
| screen.intake-list.filter-submitted-by | screens/part-4-requests.md | changes | lists the Submitted by choices | t.01 |
| feat.intake-list.scope.option-counts | part-4-requests/feature-intake-list.md | reads | a count beside each choice; unchanged | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeRecords.ts | n/a | n/a | yes | `useAppUsers` reads the app's users (the USER lookup, one page of 200); `requestWhere` turns the picked people into `assignee IN` or `submitter.userId IN`, and Unassigned into `NOBODY_HAS_IT` |
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | the people menus list Unassigned (Assigned to only) and `people.users`; `narrow` keeps Unassigned on its own; each choice's count is `useRequestCount` with that choice |
| be:6ae72a5f6c50a7193ca4b114 (List Requests, gated) | v7 export | v7 | yes | the list and count reads; its `OPS` list holds `REGEX`, `NOT_REGEX`, `IN` and `NOT_IN`; `where` leaves are ANDed, with no OR group |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Assigned to offers Unassigned and the app's users; Submitted by offers the app's users. Nobody else. | feat.intake-list.scope.filters | fe:clavia/intake/IntakeListScreen.tsx "const choosable = key === 'assignees' \|\| key === 'submitters' ? people.users : []" | no (decided: Other people last) |
| t.02 | A request held by someone who is not an app user (an id outside the list, or a name with no id) fits neither Unassigned nor any person. UAT, Open view of 157: Unassigned 113 + people 34 = 147. | feat.intake-list.scope.filters | fe:data/intakeRecords.ts "where.push({ property: 'properties.assignee', filter: { operator: 'IN', value: filters.assignees } })" | no |
| t.03 | A request submitted by someone who is not an app user fits no Submitted by choice. UAT, Open view of 157: people 84. | feat.intake-list.scope.filters | fe:data/intakeRecords.ts "where.push({ property: 'properties.submitter.userId', filter: { operator: 'IN', value: filters.submitters } })" | no |
| t.04 | The gated read accepts `NOT_IN` and `REGEX`, and on UAT `NOT_IN` keeps a request whose field is missing (assignee MISSING 27, MISSING and NOT_IN the app users 27). | feat.intake-list.scope.option-counts | be:6ae72a5f6c50a7193ca4b114 "'REGEX','NOT_REGEX'" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `UNASSIGNED`, `people.users`, `assignees`, `submitters` across app/src/clavia/intake and app/src/data | 2 (intakeRecords.ts, IntakeListScreen.tsx) |
| shared-code | the count read and the list read share `requestWhere` | 1 |
| address | `readListUrl` / `writeListUrl` keep each filter's values as text, so `others` round-trips like an id | 1 |
| history | n/a: a filter writes nothing | 0 |

### Found
(none)

## 6. Book and code disagree
The book was silent on people who are not app users (a book miss). The PM decided:
dec.2026-11-16.intake-people-filters-end-with-other-people. check-today and the screen rows should
have asked who a closed list of the app's users leaves out.

## 7. Already true?
Answer: no. t.01, t.02 and t.03.

## 8. Open points for decide-cases
(none: a read only; no stored data, no message, no access change. One request on UAT, RQ-1391, holds
an app user's id with no stored name and was counted by Unassigned and by that person; a person's choice
now also needs a name, so it is Unassigned's alone (finding F-2026-11-16-9e65e2, resolved).)
