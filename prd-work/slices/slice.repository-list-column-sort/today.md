---
slice: slice.repository-list-column-sort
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

# Today: every Repository list heading sorts

Read on branch feat/repository-list. Each of the six headings is a button. A new column sorts A to Z, a second click turns it round, and nothing turns sorting off. The default, newest first by Created on, is left out of the address. The order itself, blanks last both ways, is the List call's: the browser only sends the field and the direction.

## 1. The ask
> Gap row of this slice (scan-gaps): the Repository list's column headings do not sort.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.column-sort | missing-screen-control | screen.repository-list.column-sort | the app had no Repository list; on this branch every heading sorts, ascending first, then descending, never off |

Seeds given to find_touched.py: legal-repository-document.r.every-heading-sorts-and-blanks-go-last, screen.repository-list.column-sort (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.every-heading-sorts-and-blanks-go-last | part-6-vault/legal-repository-document/00-about.md | changes | the rule the control follows: ascending then descending, never off, newest first by default, blanks last; target text kept | t.02, t.04, t.05 |
| screen.repository-list.column-sort | screens/part-6-vault.md | changes | the gap row's control: each heading sorts its column; target text kept | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: what the list draws, without a component: columns, the next sort, which state shows in place of the rows, the range picks |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Every one of the six column headings (Name, Counterparty, Type, Status, End date, Source) is a button that sorts the list by its column. | screen.repository-list.column-sort | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setList({ sort: nextSort(sort, c.sort) })}" · fe:clavia/repository/repositoryView.ts "{ key: 'name', label: 'Name', sort: 'name'," | yes |
| t.02 | A new column sorts ascending first; a click on the same column turns it round; no click goes back to unsorted. | legal-repository-document.r.every-heading-sorts-and-blanks-go-last | fe:clavia/repository/repositoryView.ts "now.dir === 'asc' ? 'desc' : 'asc'" | yes |
| t.03 | The sorted heading shows an arrow for the direction and tells screen readers ascending or descending. | screen.repository-list.column-sort | fe:clavia/repository/RepositoryListScreen.tsx "sort.dir === 'asc' ? 1 : -1" · fe:clavia/repository/RepositoryListScreen.tsx "aria-sort={on ? (sort.dir === 'asc'" | yes |
| t.04 | The list starts newest first by Created on, and that default is left out of the page address. | legal-repository-document.r.every-heading-sorts-and-blanks-go-last | fe:data/repository.ts "DEFAULT_SORT: RepositorySort = { field: 'createdOn', dir: 'desc' }" · fe:data/repository.ts "set(PARAM.sort, isDefault ? undefined : state.sort.field)" | yes |
| t.05 | The browser sends the field and the direction to List; the ordering, blanks last both ways, is done by the server. | legal-repository-document.r.every-heading-sorts-and-blanks-go-last | fe:data/repository.ts "sort: state.sort," | yes |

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

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.04 hold in the browser code; t.05 hands the order to the server. On main there was no Repository list (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Blanks last in both directions is done by Legal Repository \| List on orbit; its export is not in backend/ on this branch, so it is proved in the browser with a document that has no End date | no | t.05 |
