---
slice: slice.repository-list-keep-rows-while-loading
kind: today
from: gaps
book: prd
as_built: differs from book
inventory: prd-work/inventory.json
reader: lb-850-repo-list-data
made_at: 2026-11-15T09:00:00Z
status: draft
slice_kind: bug
book_change: none
---

# Today: the grouped Repository list blanks on every change, and "All N" wobbles (Atlas LB-850)

Read on branch repo-list-data, off main (commit 250263ae). QA (Atlas LB-850, batch LB-843):
"each page load, filter, sort or search clears the table to a spinner for about 2–8 seconds",
"the All count shows 0 while it loads", and "All shows 12 grouped by Counterparty and 11 grouped
by Type, at the same moment".

## 1. The ask
> Gap row confirmed by hand from the Atlas ticket: the book already says the list loads, and shows
> its loading state, as the Intake list does, and that All N is the number of documents the person
> can see. The code differs from both.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:feat.repository-list.scope.same-as-intake | rule-differs | feat.repository-list.scope.same-as-intake | grouped, every filter, search or sort hides the table behind the page spinner until the new groups and the first 12 groups' first batches are back; the plain list (and Intake's) keeps its rows on screen, faded |
| rule-differs:legal-repository-document.r.all-n-clears-filters-only | rule-differs | legal-repository-document.r.all-n-clears-filters-only | "All N" reads the answer on screen: a hard 0 before any answer, and an older answer the query cache holds for 30 s shows an older N (11) beside a fresh one (12) |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| feat.repository-list.scope.same-as-intake | part-6-vault/feature-repository-list.md | reads | the loading state is Intake's: rows kept, faded, while a new read is out | t.01, t.03 |
| feat.repository-list.scope.count | part-6-vault/feature-repository-list.md | reads | All N is the number of documents the person can see | t.02, t.04 |
| legal-repository-document.r.all-n-clears-filters-only | part-6-vault/legal-repository-document/00-about.md | reads | N does not depend on filters, search, sort or grouping | t.02, t.04 |

No book row is added, changed or removed (`chg.md` is empty).

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | this PR | this PR | yes | `held` keeps plain rows; grouped, `groupsLoading(...)` puts `body` on 'loading', which hides the table; the All chip prints `answer?.all ?? 0` |
| fe:clavia/repository/repositoryView.ts | this PR | this PR | yes | `groupsLoading`, `firstScreenReady`, `listBody` |
| fe:data/repository.ts | this PR | this PR | yes | `useLiveList` calls `useExecuteWorkflowNode` with the SDK's default query options (staleTime 30 s) |
| be:Legal Repository \| List v8 (backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json) | v8 export | v8 | yes | `all: rows.size()` — every visible document, the same for every groupBy; it reads every document each call (Atlas LB-775, backend, not this slice) |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Grouped, a new filter, search or sort shows the page spinner until the new groups and every first-screen group's first batch are back. | feat.repository-list.scope.same-as-intake | fe:clavia/repository/RepositoryListScreen.tsx "loading: group ? groupsLoading(group, !!first?.answer, list.loading, firstScreenReady(firstKeys, firstBatch))" | no |
| t.02 | The All chip shows 0 before the first answer, and whatever answer is on screen after. | legal-repository-document.r.all-n-clears-filters-only | fe:clavia/repository/RepositoryListScreen.tsx "{answer?.all ?? 0}" | no |
| t.03 | On this branch, grouped, the groups last shown (with the rows their groups had read) stay on screen, faded and taking no clicks, while a read under the same grouping is out; a new grouping, a failure or a refusal still shows its own state. | feat.repository-list.scope.same-as-intake | fe:clavia/repository/repositoryView.ts "export function keepHeldGroups" | yes |
| t.04 | On this branch, All N is the newest answer's (by the time it was read from the server), kept while a read is out and when the page is opened again; the list's query is always asked again (staleTime 0), so a cached answer shows at once but never stays. | legal-repository-document.r.all-n-clears-filters-only | fe:clavia/repository/repositoryView.ts "export function newestCount" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the change stores nothing; it only chooses what the screen draws | 0 |
| used-by | grep `useRepositoryList`, `useLiveList`: RepositoryListScreen.tsx only (the switcher and the details page have their own hooks, untouched) | 0 |
| history | no history row is written | 0 |
| timer | no timer added | 0 |
| shared-code | `groupsLoading`, `firstScreenReady` keep their meaning; `keepHeldGroups` and `newestCount` are new and used here only | 0 |
| copy | n/a: the prototype has no server reads | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
Yes, t.01 and t.02 (code error: the book is right). The 2–8 s itself is the List automation
reading every document on each call (Atlas LB-775, backend, owned there); this slice makes the
screen keep what it shows while that read is out, and shows a cached answer at once.

## 7. Already true?
Answer: no for the grouped list and the All count; yes for the plain list, which already kept
its rows faded.

## 8. Open points for decide-cases
None: 2 confirmed gap rows, normal severity, no open PM question, the change note (empty) hits
no door word and names no field or thing, and no automation changes.

## Why the book let it through
Code error. The rows are right; no proof row checks the loading state of the grouped list or
that All N stays steady, so `write-proofs` (proofs step) let it through: the grouped "appears at
once" follow-up (PR 646/648) was checked only on first show.
