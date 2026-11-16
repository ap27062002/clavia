---
slice: slice.lb-899-intake-search-words-apart
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-lb899
made_at: 2026-11-16T00:00:00Z
status: draft
slice_kind: bug
---

# Today: Intake search misses a request by two words that are not next to each other

The code was read on origin/main (app/src/data/intakeRecords.ts, app/src/lib/data.ts) and the
saved export of the gated read (backend/entities/WORKFLOW_DEFINITION/6ae72a5f6c50a7193ca4b114_5.json).

## 1. The ask
> Rows narrow as you type to matching names; the request is found by two words that are not next to each other.

(Atlas LB-899, QA: title "Master Services Agreement Acme", search "Master Acme" finds nothing.)

| gap id | kind | book id | code does |
|---|---|---|---|
| sibling-differs:feat.intake-list.scope.search.words-apart | sibling-differs | feat.intake-list.scope.search | the whole box goes as one search text, matched as one run of letters |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.intake-list.scope.search | part-4-requests/feature-intake-list.md | reads | "one search box over the request number and the title"; silent on how several words match | t.01, t.02 |
| feat.intake-list.step.search | part-4-requests/feature-intake-list.md | reads | "type a number or a word from the title"; it writes nothing | t.01 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:data/intakeRecords.ts | n/a | n/a | yes | `useRequestsPage` sent `{ fields: [title, number, detail], expression: query.trim() }` as `search` |
| fe:lib/data.ts | n/a | n/a | yes | `search`: "the backend ORs `ICONTAINS` across them, ANDed with `where`" |
| be:6ae72a5f6c50a7193ca4b114 (List Requests, gated) | v5 export | v5 | yes | passes `searchField = { fields, expression }` through unchanged; `where` takes only `{property, filter}` leaves, ANDed, with `ICONTAINS` among its operators and no OR group |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The whole typed text was one `ICONTAINS` over each field, so "Master Acme" had to sit in the title as that exact run of letters. | feat.intake-list.scope.search | fe:lib/data.ts "the backend ORs `ICONTAINS` across them" | silent |
| t.02 | The gated read can AND extra `ICONTAINS` leaves from the browser, but cannot OR them across fields. | feat.intake-list.scope.search | be:6ae72a5f6c50a7193ca4b114 "filters.push({ op: opName, field:" | yes |

## 5. Hidden links
### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep `useRequestsPage(` and `searchField` across app/src | 1 (IntakeListScreen) |
| shared-code | `ListPage` filters client-side only when `onQuery` is not set; Intake sets it | 0 |
| history | n/a: a search writes nothing | 0 |

### Found
(none)

## 6. Book and code disagree
The book is silent on word order. Two-way door decided in the PR: every word must match, in any
order, in the title or (for an `RQ-` word) the number. PM asked on LB-899.

## 7. Already true?
Answer: no. t.01 is the bug QA saw.

## 8. Open points for decide-cases
(none: a read only; no stored data, no message, no access change.)
