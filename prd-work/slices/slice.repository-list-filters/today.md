---
slice: slice.repository-list-filters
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

# Today: the Repository list's filter chips

Read on branch feat/repository-list. Five chips sit in the toolbar: Counterparty, Type, Status, End date and Source. Each opens the Intake list's own filter menu under it, a box per value with its count and no search box. A tick applies at once. A chip names its first value and +N for more. Clear filters shows while anything is ticked. The values and counts come from the List answer; the browser adds only a ticked value no document has now, so it can be unticked.

## 1. The ask
> Gap rows of this slice (scan-gaps): the Repository list's five filter chips, their tick rows and Clear filters are missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.clear-filters | missing-screen-control | screen.repository-list.clear-filters | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |
| missing-screen-control:screen.repository-list.filter-counterparty | missing-screen-control | screen.repository-list.filter-counterparty | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |
| missing-screen-control:screen.repository-list.filter-option-tick | missing-screen-control | screen.repository-list.filter-option-tick | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |
| missing-screen-control:screen.repository-list.filter-source | missing-screen-control | screen.repository-list.filter-source | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |
| missing-screen-control:screen.repository-list.filter-status | missing-screen-control | screen.repository-list.filter-status | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |
| missing-screen-control:screen.repository-list.filter-type | missing-screen-control | screen.repository-list.filter-type | the app had no Repository list; on this branch the five chips open their menus of values in use with counts, a tick applies at once, and Clear filters empties them |

Seeds given to find_touched.py: legal-repository-document.r.chips-or-within-and-and-across, legal-repository-document.r.a-chip-offers-only-values-in-use, screen.repository-list.clear-filters, screen.repository-list.filter-counterparty, screen.repository-list.filter-option-tick, screen.repository-list.filter-source, screen.repository-list.filter-status, screen.repository-list.filter-type (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.a-chip-offers-only-values-in-use | part-6-vault/legal-repository-document/00-about.md | changes | the rule the menus follow: only values some document has, each with the server's count; target text kept | t.06, t.07 |
| legal-repository-document.r.chips-or-within-and-and-across | part-6-vault/legal-repository-document/00-about.md | changes | the rule the chips follow: a tick applies at once, OR in a chip, AND across, the chip's label, Clear filters, how a menu opens and closes; target text kept | t.02, t.03, t.04, t.05 |
| screen.repository-list.clear-filters | screens/part-6-vault.md | changes | a gap row's control: Clear filters, after the chips, only while anything is ticked; target text kept | t.05 |
| screen.repository-list.filter-counterparty | screens/part-6-vault.md | changes | a gap row's control: the Counterparty chip, first of five; target text kept | t.01, t.02 |
| screen.repository-list.filter-option-tick | screens/part-6-vault.md | changes | a gap row's control: a value and its count with a tick box, applied at once; target text kept | t.03, t.04 |
| screen.repository-list.filter-source | screens/part-6-vault.md | changes | a gap row's control: the Source chip, fifth, each value with its icon and count; target text kept | t.01, t.02, t.06 |
| screen.repository-list.filter-status | screens/part-6-vault.md | changes | a gap row's control: the Status chip, third, each value with its icon and count; target text kept | t.01, t.02, t.06 |
| screen.repository-list.filter-type | screens/part-6-vault.md | changes | a gap row's control: the Type chip, second; target text kept | t.01, t.02 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/shared/Menus.tsx | n/a | n/a | yes | added by reader: the shared menus: a menu closes on a press outside it or on Escape; FilterPop draws a box per option and no search box |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The toolbar draws five chips in this order: Counterparty, Type, Status, End date, Source. | screen.repository-list.filter-counterparty | fe:clavia/repository/RepositoryListScreen.tsx "{ key: 'counterparty', label: 'Counterparty' }," · fe:clavia/repository/RepositoryListScreen.tsx "{ key: 'source', label: 'Source' }," | yes |
| t.02 | A chip opens its menu under it; a second click on the same chip closes it and another chip opens in its place; a press outside or Escape closes it. | legal-repository-document.r.chips-or-within-and-and-across | fe:clavia/repository/RepositoryListScreen.tsx "setPop((p) => (p?.key === key ? null : { key, anchor: el }))" · fe:clavia/shared/Menus.tsx "if (!el.current?.contains(t) && !anchor.contains(t)) onClose()" | yes |
| t.03 | A tick applies at once: it adds or removes that value in the address, with no Apply button, and the menu has a box per value and no search box. | screen.repository-list.filter-option-tick | fe:clavia/repository/RepositoryListScreen.tsx "onToggle={(v) => setFilters((f) => ({ ...f, [key]: f[key].includes(v)" · fe:clavia/shared/Menus.tsx "<span className=\"mx-fpop-box\">{BOX_TICK}</span>" | yes |
| t.04 | A chip with ticks reads its name, a colon, the first value and " +N" for the rest; the ticks of every chip go to List together, which matches any value within a chip and every chip together. | legal-repository-document.r.chips-or-within-and-and-across | fe:data/repository.ts "return `${label}: ${values[0]}${values.length > 1 ? ` +${values.length - 1}` : ''}`" · fe:data/repository.ts "filters: state.filters," | yes |
| t.05 | Clear filters shows after the chips only while anything is ticked, and empties all five chips, keeping the search, grouping and sort. | screen.repository-list.clear-filters | fe:clavia/repository/RepositoryListScreen.tsx "{filtersOn && (" · fe:clavia/repository/RepositoryListScreen.tsx "const clearFilters = () => setList({ filters: NO_FILTERS })" | yes |
| t.06 | Each menu lists the values and counts the List answer gives for that chip; Status and Source values show their icon beside the word. | legal-repository-document.r.a-chip-offers-only-values-in-use | fe:clavia/repository/RepositoryListScreen.tsx "...(facets?.[key] ?? [])," · fe:clavia/repository/RepositoryListScreen.tsx "<StatusIcon status={v} />" | yes |
| t.07 | A value that is ticked (from the address or a shared link) but that no document has now still shows in the menu, with a count of 0, so it can be unticked; the book says a chip lists only values some document has. | legal-repository-document.r.a-chip-offers-only-values-in-use | fe:clavia/repository/RepositoryListScreen.tsx "...on.filter((v) => !facets?.[key].some((f) => f.value === v))" | not-in-book |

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
| d.01 | t.07 | legal-repository-document.r.a-chip-offers-only-values-in-use | a chip lists only the values at least one added document has | a ticked value no document has now (from an old address, or after the last such document went) also shows, with 0, so it can be unticked | missing-in-book |

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.06 do what the six controls and the two rules say; t.07 keeps a ticked value no document has, a case the book does not name (d.01). On main there was no Repository list (the gap rows).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | A ticked value no document has now (d.01): the code shows it with 0 so it can be unticked; the book says only values in use. A question for write-prd; the screen words only | no | t.07 |
| o.02 | Counting each value, Counterparty and Type A to Z, and OR within a chip and AND across are done by Legal Repository \| List on orbit; its export is not in backend/ on this branch, so they are proved in the browser | no | t.04, t.06 |
