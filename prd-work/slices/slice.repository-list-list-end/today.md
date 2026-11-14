---
slice: slice.repository-list-list-end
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

# Today: the Repository list reads the next batch as you scroll

Read on branch feat/repository-list. The list reads 25 documents a batch, as the Intake list does, and asks for the next one only when the last says there is one. The table's foot is the Intake list's own ScrollMore: the end coming near reads the next batch, and a failed batch waits for Retry. A new sort, filter or search keeps the old rows on screen, faded, until its first batch answers. Everything the list shows is kept in the page address.

## 1. The ask
> Gap row of this slice (scan-gaps): the end of the Repository list's rows does not read the next batch.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.list-end | missing-screen-control | screen.repository-list.list-end | the app had no Repository list; on this branch the table's foot reads the next batch of 25 as it comes near, as the Intake list's does |

Seeds given to find_touched.py: legal-repository-document.r.the-list-loads-as-the-intake-list-does, screen.repository-list.list-end (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.the-list-loads-as-the-intake-list-does | part-6-vault/legal-repository-document/00-about.md | changes | the rule the control follows: loads, scrolls, keeps its address and fails as the Intake list does; target text kept | t.01, t.04, t.05, t.06 |
| screen.repository-list.list-end | screens/part-6-vault.md | changes | the gap row's control: the end of the rows read so far reads the next batch; target text kept | t.01, t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/shared/ScrollMore.tsx | n/a | n/a | yes | added by reader: the shared scroll foot: reads the next batch as the end of the rows comes near, Retry on a failed batch |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The list reads 25 documents a batch, the Intake list's size. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:data/repository.ts "export const REPOSITORY_PAGE_SIZE = 25" · fe:data/repository.ts "offset: page.offset," | yes |
| t.02 | The table's foot is the shared ScrollMore the Intake list uses: as the end comes within reach it reads the next batch, and only while the last batch says there is more. | screen.repository-list.list-end | fe:clavia/repository/RepositoryListScreen.tsx "<ScrollMore hasMore={list.hasMore} loadingMore={list.loadingMore}" · fe:clavia/shared/ScrollMore.tsx "const ready = hasMore && !loadingMore && !failed" | yes |
| t.03 | A batch that fails is not asked for again on scroll; it waits for Retry. | screen.repository-list.list-end | fe:clavia/repository/RepositoryListScreen.tsx "failed={list.moreFailed} onMore={loadMore} onRetry={list.retry}" | yes |
| t.04 | A new sort, filter or search keeps the rows on screen, drawn faded, until its first batch answers. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "const stale = list.loading && !!held.current.answer" | yes |
| t.05 | The filters, search, sort and grouping live in the page address, each value its own parameter, so a reload, Back or a shared link opens the same list. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:data/repository.ts "setAll(PARAM.counterparty, f.counterparty)" · fe:clavia/repository/RepositoryListScreen.tsx "const state = useMemo(() => readRepositoryUrl(params), [params])" | yes |
| t.06 | A first read that fails shows "The Repository could not be loaded" with the reason and Retry; the first read shows a spinner. | legal-repository-document.r.the-list-loads-as-the-intake-list-does | fe:clavia/repository/RepositoryListScreen.tsx "title=\"The Repository could not be loaded\"" · fe:clavia/repository/RepositoryListScreen.tsx "<div className=\"pb-loading\" role=\"status\" aria-label=\"Loading\">" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the list stores nothing, it only reads through Legal Repository \| List and keeps its view in the page address | 0 |
| used-by | grep in app/src for repository, RepositoryListScreen and data/repository: App.tsx routes, railNav, Shell and the details page placeholder only | 0 |
| history | the list writes nothing, so no history row; grep for activity or history in clavia/repository finds none | 0 |
| timer | the only timer is the 300 ms search pause in RepositoryListScreen.tsx, which reads and writes no record | 0 |
| shared-code | RepositoryListScreen draws the list only at /repository; it reuses the Intake list's shared parts (Menus FilterPop and Popover, ScrollMore, EmptyState, scrollBatches) without changing them; grouped, each group reads its own rows in batches of 25 with its own ScrollMore | 0 |
| copy | the Vault list it replaces is deleted (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts); no copy of the list lives elsewhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.06 load, scroll, keep the address and fail as the Intake list does. On main there was no Repository list (the gap row).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
