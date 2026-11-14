---
slice: slice.legal-repository-details-switcher
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: dev-loop-pick-LB-757
made_at: 2026-11-14T00:00:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: Legal users can switch to another document from its details page

**Full line** (`size_slice.py`: 4 confirmed gap rows, over the short-path max of 3). S1 only; no open question or door word found (§8).

## 1. The ask
| gap id | kind | book id |
|---|---|---|
| missing-screen-control:screen.repository-details.switcher-search | missing-screen-control | screen.repository-details.switcher-search |
| rule-differs:screen.repository-details.how-records-open | rule-differs | screen.repository-details.how-records-open |
| missing-screen-control:screen.repository-details.switcher | missing-screen-control | screen.repository-details.switcher |
| missing-screen-control:screen.repository-details.switcher-item | missing-screen-control | screen.repository-details.switcher-item |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.repository-details.scope.switcher | part-6-vault/feature-repository-details.md | changes | the feature row | t.01-t.03 |
| screen.repository-details.switcher-search / .switcher / .switcher-item | screens/part-6-vault.md | changes | the three held controls | t.01-t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| be:backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json (List) | v8 | v8 | yes | the same automation and `LEGAL_REPOSITORY_LIST` binding the Repository list already uses |
| fe:data/repository.ts | n/a | n/a | yes | `RepositorySwitcherParams` (`search`, `offset`, `limit`) already typed (line ~117); no `useRepositorySwitcher` hook built on it, unlike `useRepositoryList` |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | no switcher UI |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The List automation already answers a `mode: 'switcher'` request shape (`search`, `offset`, `limit`), the same automation the list table uses; no new backend work is needed to search documents from the details page. | screen.repository-details.switcher-search | fe:data/repository.ts "export interface RepositorySwitcherParams" | yes |
| t.02 | No hook calls `mode: 'switcher'` yet (`useLiveList` is wired only for `mode: 'list'`), so no switcher UI can exist. | screen.repository-details.switcher | fe:data/repository.ts "export const useRepositoryList: ... = REPOSITORY_LIST ? useLiveList : useNoList" (no switcher equivalent) | no — the ticket's own work: a `useRepositorySwitcher` hook following the `useLiveList` pattern |
| t.03 | Picking a document in the switcher is confirmed (`rule-differs:screen.repository-details.how-records-open`, status `confirmed`) to open it in place, reusing the same details page/route rather than a fresh navigation; there is nothing in the current page to open it any other way, since the switcher does not exist yet. | screen.repository-details.how-records-open | fe:clavia/repository/RepositoryDocumentPage.tsx (uses `useParams().documentId`, so a route param change alone re-fetches) | yes, by the route shape already in place — confirmed once the switcher calls `navigate`/`useParams` update rather than a full reload |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| used-by | grep -n "mode: 'switcher'\|RepositorySwitcherParams" app/src | type only, in `repository.ts`; no caller |
| shared-code | grep -n "useLiveList" app/src/data/repository.ts | the list's own hook, the pattern a `useRepositorySwitcher` should follow (25-at-a-time paging, same as `REPOSITORY_PAGE_SIZE`) |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
(none)

## 7. Already true?
Answer: part
- Backend (t.01): yes, already live. UI (t.02, t.03): no — build a `useRepositorySwitcher` hook on the existing typed params, and the switcher popover + its item rows.

## 8. Open points for decide-cases
(none; all four held rows are `status: confirmed` with no open PM question)
