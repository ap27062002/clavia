---
slice: slice.lb-900-intake-unassigned-empty-name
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

# Today: Unassigned leaves out a request whose assignee name is stored empty

The code was read on origin/main (app/src/data/intakeRecords.ts, app/src/clavia/intake/IntakeListScreen.tsx,
app/src/clavia/intake/common.tsx), the saved export of the gated read
(backend/entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114) and of Route Request
(backend/entities/WORKFLOW_DEFINITION/6ae3110f56c6807dc1e6dbdf). Counts were read on UAT through the
gated read with `count_only`, read only.

## 1. The ask
> Count Mismatch | Source and Open Total Count mismatch. Count Mismatch | Submitted By and Open Total Count Mismatch. The sum of all Assigned-to filter counts equals the Open view's total count exactly.

(Atlas LB-900, Aashima Chopra, QA follow-up after #718.)

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.f.assignee.unassigned-misses-empty-name | rule-differs | legal-request.f.assignee | Unassigned sends `assigneeName` MISSING; a request Route Request left with `assigneeName: ''` fits neither Unassigned nor any person |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-request.f.assignee | part-4-requests/legal-request/00-about.md | reads | empty means nobody has it | t.01 |
| obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer | part-4-requests/obj-lb-request/lb-intake-route-request.md | reads | no rule fitting leaves the request unassigned | t.02 |
| feat.intake-list.scope.views | part-4-requests/feature-intake-list.md | reads | the Unassigned view | t.03 |
| feat.intake-list.scope.option-counts | part-4-requests/feature-intake-list.md | reads | a count beside each option | t.04 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeRecords.ts | n/a | n/a | yes | `requestWhere` sent `properties.assigneeName` MISSING for the Unassigned view and the Unassigned choice |
| fe:clavia/intake/common.tsx | n/a | n/a | yes | the row says Unassigned when the name is absent or empty (`personName` trims it) |
| be:6ae3110f56c6807dc1e6dbdf (Route Request) | v16 export | v16 | yes | SETs `properties.assigneeName` to the routed name, '' when no rule fits |
| be:6ae72a5f6c50a7193ca4b114 (List Requests, gated) | v7 export | v7 | yes | its `OPS` list holds `NOT_REGEX`; leaves only AND |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The row reads an empty assignee name as nobody: Unassigned. | legal-request.f.assignee | fe:data/intakeRecords.ts "assignee_name: row.assigneeName?.trim() \|\| undefined" | yes |
| t.02 | Route Request stores an empty name when no rule fits. | obj-lb-request.lb-intake-route-request.r.no-rule-fits-waits-for-a-lawyer | be:6ae3110f56c6807dc1e6dbdf "String assigneeName = ownerUser == null ? '' : text(asMap(ownerUser).name)" | yes |
| t.03 | Unassigned sent `assigneeName` MISSING, which does not match ''. On UAT (2026-11-16) the open requests were 157: MISSING 20, EQUAL '' 93, NOT_REGEX '.+' 113. | feat.intake-list.scope.views | fe:data/intakeRecords.ts "export const NOBODY_HAS_IT" | no (fixed) |
| t.04 | Each count goes through the same `requestWhere` as the list. | feat.intake-list.scope.option-counts | fe:data/intakeRecords.ts "export function useRequestCount(" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `assigneeName` MISSING across app/src | 2 (the view and the choice, both in `requestWhere`) |
| shared-code | the count read and the list read share `requestWhere` | 1 |
| history | n/a: a filter writes nothing | 0 |

### Found
(none)

## 6. Book and code disagree
The book says empty means nobody has it; the code matched only a name never stored. Code error. The
step that should have caught it: check-today's read of the Unassigned leaf against every writer of
`assigneeName` (Route Request writes '', Update Field unsets).

Not fixed here, needs the PM (drafted as questions, not yet asked): Submitted by offers only the app's
users, and 73 of the 157 open requests on UAT were submitted by people who are not (builder
accounts and sample rows); Assigned to has 11 open requests held by a non-app user or by a name
with no user id. Source added up on UAT (Manual 147, Teams 1, Slack 2, Outlook 5, Gmail 1, Jira 1,
ServiceNow 0, Salesforce 0 = 157), with no open request missing a source or outside the list.

## 7. Already true?
Answer: no. t.03.

## 8. Open points for decide-cases
(none: a read only; no stored data, no message, no access change.)
