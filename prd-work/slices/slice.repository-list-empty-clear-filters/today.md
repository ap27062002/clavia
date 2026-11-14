---
slice: slice.repository-list-empty-clear-filters
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-repo-list
made_at: 2026-11-14T03:30:00Z
status: draft
slice_kind: feature
book_change: chg.2026-11-12.repository-part
---

# Today: the Repository list says why it is empty, with Clear filters

Read on branch feat/repository-list. When the answer holds no row, one state shows in place of the rows. Filters that leave nothing show "No documents match these filters" with a Clear filters button. A search that finds nothing shows "Nothing matches" with the text. When both are on, the search state shows and Clear filters is offered beside it. A Repository with no document at all says "No documents yet.", words the book does not have.

## 1. The ask
> Gap row of this slice (scan-gaps): the Clear filters button under "No documents match these filters" is missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.empty-clear-filters | missing-screen-control | screen.repository-list.empty-clear-filters | the app had no Repository list; on this branch filters that leave nothing show "No documents match these filters" with Clear filters, which empties the five chips |

Seeds given to find_touched.py: legal-repository-document.r.nothing-matches-says-why, screen.repository-list.empty-clear-filters (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.nothing-matches-says-why | part-6-vault/legal-repository-document/00-about.md | changes | the rule the control follows: filters and search each say why the list is empty; target text kept | t.01, t.02, t.03, t.04 |
| screen.repository-list.empty-clear-filters | screens/part-6-vault.md | changes | the gap row's control: Clear filters under "No documents match these filters"; target text kept | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: what the list draws, without a component: columns, the next sort, which state shows in place of the rows, the range picks |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Filters that leave no document show "No documents match these filters" and a Clear filters button that empties the five chips and keeps the search, grouping and sort. | screen.repository-list.empty-clear-filters | fe:clavia/repository/RepositoryListScreen.tsx "No documents match these filters" · fe:clavia/repository/RepositoryListScreen.tsx "actions={[{ label: 'Clear filters', onClick: clearFilters }]}" | yes |
| t.02 | The filters state shows only when the answer holds nothing, no search text is typed, and some filter is on. | legal-repository-document.r.nothing-matches-says-why | fe:clavia/repository/repositoryView.ts "if (s.filtersOn) return 'no-match-filters'" | yes |
| t.03 | A search that finds nothing shows "Nothing matches" with the text and a hint to clear the search; when filters are on too, it is still the search state, with Clear filters offered beside it. | legal-repository-document.r.nothing-matches-says-why | fe:clavia/repository/repositoryView.ts "if (s.query.trim()) return 'no-match-search'" · fe:clavia/repository/RepositoryListScreen.tsx "actions={filtersOn ? [{ label: 'Clear filters', onClick: clearFilters }] : undefined}" | yes |
| t.04 | A Repository with no document the person can see, and no filter or search on, says "No documents yet."; no book row gives this state or its words. | legal-repository-document.r.nothing-matches-says-why | fe:clavia/repository/repositoryView.ts "return 'none-yet'" · fe:clavia/repository/RepositoryListScreen.tsx "title=\"No documents yet.\"" | not-in-book |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the list stores nothing, it only reads through Legal Repository \| List and keeps its view in the page address | 0 |
| used-by | grep in app/src for repository, RepositoryListScreen and data/repository: App.tsx routes, railNav, Shell and the details page placeholder only | 0 |
| history | the list writes nothing, so no history row; grep for activity or history in clavia/repository finds none | 0 |
| timer | the only timer is the 300 ms search pause in RepositoryListScreen.tsx, which reads and writes no record | 0 |
| shared-code | RepositoryListScreen draws the list only at /repository; it reuses the Intake list's shared parts (Menus FilterPop and Popover, ScrollMore, EmptyState, scrollBatches) without changing them | 0 |
| copy | the Vault list it replaces is deleted (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts); no copy of the list lives elsewhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.04 | legal-repository-document.r.nothing-matches-says-why | only the two nothing-matches states, one for filters and one for a search | a third state for a Repository with no document at all: "No documents yet." | missing-in-book |

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.03 do what the control and the rule say. t.04 adds a state the book does not name (d.01). On main there was no Repository list (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The book has no words for a Repository with no document at all; the code says "No documents yet." (d.01). A write-prd question for the PM, screen words only | no | t.04 |
| o.02 | With filters and a search both on and nothing found, the book's two clauses both apply; the code shows the search state and offers Clear filters beside it | no | t.03 |
