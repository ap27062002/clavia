---
slice: slice.repository-list-search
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

# Today: the Repository list's search box

Read on branch feat/repository-list. "Search documents" sits at the right of the toolbar. What is typed is sent after a 300 ms pause, the same pause as the Intake list's, and kept in the page address as q. Escape clears it. All N and Clear filters keep it. The match itself, name, counterparty and type in any case, is the List call's.

## 1. The ask
> Gap row of this slice (scan-gaps): the Repository list's Search documents box is missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.search | missing-screen-control | screen.repository-list.search | the app had no Repository list; on this branch Search documents sends the text after a 300 ms pause, keeps it in the address, and Escape clears it |

Seeds given to find_touched.py: legal-repository-document.r.search-matches-name-counterparty-and-type, screen.repository-list.search (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.search-matches-name-counterparty-and-type | part-6-vault/legal-repository-document/00-about.md | changes | the rule the control follows: name, counterparty and type, any case, AND the filters, kept by All N and Clear filters, Escape clears; target text kept | t.03, t.04, t.05 |
| screen.repository-list.search | screens/part-6-vault.md | changes | the gap row's control: Search documents, at the right of the toolbar, searching after a pause in typing; target text kept | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/intake/IntakeListScreen.tsx | n/a | n/a | yes | added by reader: the Intake list, read to compare the search pause and the scroll foot |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The search box has the placeholder "Search documents" and sits at the right end of the toolbar. | screen.repository-list.search | fe:clavia/repository/RepositoryListScreen.tsx "aria-label=\"Search documents\"" · fe:clavia/repository/RepositoryListScreen.tsx "<div className=\"pb-find pb-list-find\">" | yes |
| t.02 | What is typed is sent 300 ms after the last keystroke, the same pause the Intake list uses. | screen.repository-list.search | fe:clavia/repository/RepositoryListScreen.tsx "const SEARCH_PAUSE_MS = 300" · fe:clavia/repository/RepositoryListScreen.tsx "setList({ q: typed }, true)" · fe:clavia/intake/IntakeListScreen.tsx "const SEARCH_PAUSE_MS = 300" | yes |
| t.03 | The text goes to the List call as `search`, trimmed, together with the filters, so the server matches it with the filters (AND); the match on name, counterparty and type in any case is the server's. | legal-repository-document.r.search-matches-name-counterparty-and-type | fe:data/repository.ts "search: state.q.trim()," | yes |
| t.04 | Escape in the box clears the search at once. | legal-repository-document.r.search-matches-name-counterparty-and-type | fe:clavia/repository/RepositoryListScreen.tsx "if (e.key === 'Escape' && typed) {" | yes |
| t.05 | The search is kept in the page address as q, and All N and Clear filters change only the filters, so the search stays. | legal-repository-document.r.search-matches-name-counterparty-and-type | fe:data/repository.ts "set(PARAM.q, state.q.trim()" · fe:clavia/repository/RepositoryListScreen.tsx "const clearFilters = () => setList({ filters: NO_FILTERS })" | yes |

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
- On this branch: t.01, t.02, t.04 and t.05 hold in the browser code; t.03 hands the match to the server. On main there was no Repository list (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Matching name, counterparty and type in any case is done by Legal Repository \| List on orbit; its export is not in backend/ on this branch, so it is proved in the browser (the branch was checked on orbit with ?q=) | no | t.03 |
