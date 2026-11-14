---
slice: slice.legal-repository-list-count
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

# Today: the All N count on the Repository list clears only the filters

Read on branch feat/repository-list (uncommitted work). The toolbar's first control is All with the number the List call answers as the documents the person can see. A click empties the five chips through the same address write as every other control, so the search, the grouping and the sort stay.

## 1. The ask
> Gap row of this slice (scan-gaps): the Repository list's All N control is missing from the app.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.all | missing-screen-control | screen.repository-list.all | the app had no Repository list, so no All N control; on this branch the toolbar draws All with the List answer's count and a click clears only the filters |

Seeds given to find_touched.py: legal-repository-document.r.all-n-clears-filters-only, screen.repository-list.all (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.all-n-clears-filters-only | part-6-vault/legal-repository-document/00-about.md | changes | the rule the control names: N counts what the person can see, and a click clears only the filters; target text kept | t.01, t.02 |
| screen.repository-list.all | screens/part-6-vault.md | changes | the gap row's control: All N, first in the toolbar; clears every filter and keeps search, grouping and sort; target text kept | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The All button shows the List answer's `all`, the count of documents the person can see, read from the server's answer and never counted in the browser. | legal-repository-document.r.all-n-clears-filters-only | fe:clavia/repository/RepositoryListScreen.tsx "{answer?.all ?? 0}" · fe:data/repository.ts "all: num(out.all)," | yes |
| t.02 | A click on All empties the five chips and nothing else: the address is rewritten from what it holds now, with only the filters set to none, so the search, the grouping and the sort stay. | legal-repository-document.r.all-n-clears-filters-only | fe:clavia/repository/RepositoryListScreen.tsx "const clearFilters = () => setList({ filters: NO_FILTERS })" · fe:clavia/repository/RepositoryListScreen.tsx "const now = readRepositoryUrl(p)" | yes |
| t.03 | Before the first answer comes, the count is drawn as still being read, not as a real zero. | screen.repository-list.all | fe:clavia/repository/RepositoryListScreen.tsx "answer ? '' : ' is-reading'" | yes |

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
- On this branch: t.01 to t.03 do what screen.repository-list.all and the rule say. On main there was no Repository list at all (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | N itself (only documents the person can see, In process rows left out) is counted by Legal Repository \| List on orbit; that automation's export is not in backend/ on this branch, so the count is proved in the browser, not read from code here | no | t.01 |
