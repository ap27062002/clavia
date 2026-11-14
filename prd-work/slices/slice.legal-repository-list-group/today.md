---
slice: slice.legal-repository-list-group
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

# Today: the Repository list groups by Counterparty or Type

Read on branch feat/repository-list. Group, on the right of the toolbar, opens a menu with Counterparty and Type and an × beside the current one. Grouped, the column grouped by leaves the table, each group has a header with a chevron, its name, its count and a ⋯, and Collapse all or Expand all shows next to Group. The groups, their order and their counts come from the List answer; each group reads its own rows, in the current sort, once it comes within reach.

## 1. The ask
> Gap rows of this slice (scan-gaps): the Group button and menu, the group header, Remove grouping and Collapse all are missing.

| gap id | kind | book id | code does |
|---|---|---|---|
| missing-screen-control:screen.repository-list.group-counterparty | missing-screen-control | screen.repository-list.group-counterparty | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |
| missing-screen-control:screen.repository-list.group-type | missing-screen-control | screen.repository-list.group-type | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |
| missing-screen-control:screen.repository-list.collapse-all | missing-screen-control | screen.repository-list.collapse-all | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |
| missing-screen-control:screen.repository-list.group | missing-screen-control | screen.repository-list.group | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |
| missing-screen-control:screen.repository-list.group-header | missing-screen-control | screen.repository-list.group-header | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |
| missing-screen-control:screen.repository-list.group-remove | missing-screen-control | screen.repository-list.group-remove | the app had no Repository list; on this branch Group groups by Counterparty or Type, one level, with headers, counts and Collapse all |

Seeds given to find_touched.py: legal-repository-document.r.one-level-of-grouping, legal-repository-document.r.a-group-header-says-its-name-and-count, screen.repository-list.group-counterparty, screen.repository-list.group-type, screen.repository-list.collapse-all, screen.repository-list.group, screen.repository-list.group-header, screen.repository-list.group-remove (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.a-group-header-says-its-name-and-count | part-6-vault/legal-repository-document/00-about.md | changes | the rule of the header: chevron, name, count, ⋯, and the name and count in words for screen readers; target text kept | t.06 |
| legal-repository-document.r.one-level-of-grouping | part-6-vault/legal-repository-document/00-about.md | changes | the rule of grouping: one level, A to Z, the grouped column hidden, rows in the current sort, No counterparty; target text kept | t.02, t.03, t.05 |
| screen.repository-list.collapse-all | screens/part-6-vault.md | changes | a gap row's control: Collapse all or Expand all, next to Group while grouped; target text kept | t.07 |
| screen.repository-list.group | screens/part-6-vault.md | changes | a gap row's control: Group, Group: Counterparty or Group: Type, on the right of the toolbar; target text kept | t.01 |
| screen.repository-list.group-counterparty | screens/part-6-vault.md | changes | a gap row's control: Counterparty, the Group menu's first item; target text kept | t.02, t.03 |
| screen.repository-list.group-header | screens/part-6-vault.md | changes | a gap row's control: a group's header, its chevron, name and count, closing or opening it; target text kept | t.06, t.08 |
| screen.repository-list.group-remove | screens/part-6-vault.md | changes | a gap row's control: × beside the current choice, turning grouping off; target text kept | t.04 |
| screen.repository-list.group-type | screens/part-6-vault.md | changes | a gap row's control: Type, the Group menu's second item; target text kept | t.02, t.03 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: what the list draws, without a component: columns, the next sort, which state shows in place of the rows, the range picks |
| fe:data/repository.ts | n/a | n/a | yes | added by reader: the List and Get calls, the closed sets and labels, the address the list keeps, the answer readers |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Group sits on the right of the toolbar and reads Group, or Group: Counterparty or Group: Type while grouped. | screen.repository-list.group | fe:clavia/repository/RepositoryListScreen.tsx "{group ? `Group: ${GROUP_LABEL[group]}` : 'Group'}" | yes |
| t.02 | The Group menu offers Counterparty then Type; picking one groups the table by it, one level only, kept in the address as group. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/RepositoryListScreen.tsx "{(['counterparty', 'type'] as const).map((k) => {" · fe:clavia/repository/RepositoryListScreen.tsx "setList({ group: k })" · fe:data/repository.ts "set(PARAM.group, state.group" | yes |
| t.03 | Grouped, the column grouped by leaves the table. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/repositoryView.ts "return COLUMNS.filter((c) => c.key !== group)" | yes |
| t.04 | Beside the current choice the menu shows an × (Remove grouping) that turns grouping off. | screen.repository-list.group-remove | fe:clavia/repository/RepositoryListScreen.tsx "aria-label=\"Remove grouping\"" · fe:clavia/repository/RepositoryListScreen.tsx "setList({ group: '' })" | yes |
| t.05 | The groups and their counts come from the List answer; only a group's own read names its value (a blank value is the No counterparty group; the grouped main read names none), in the current sort and filters, and only once its header comes within reach; a group with no counterparty is named No counterparty. | legal-repository-document.r.one-level-of-grouping | fe:clavia/repository/RepositoryListScreen.tsx "const groups = group ? (answer?.groups ?? []) : []" · fe:data/repository.ts "state.group && page.group !== undefined ? { group: page.group }" · fe:clavia/repository/RepositoryListScreen.tsx "state.group === 'counterparty' ? 'No counterparty' : g.value" | yes |
| t.06 | Each group header shows a chevron, the group's name, its number of documents and a ⋯, and tells screen readers the name and the count in words (Birch Labs, 1 document). | legal-repository-document.r.a-group-header-says-its-name-and-count | fe:clavia/repository/RepositoryListScreen.tsx "aria-label={`${name}, ${documentsWord(g.count)}`}" · fe:clavia/repository/repositoryView.ts "`${n} ${n === 1 ? 'document' : 'documents'}`" | yes |
| t.07 | Collapse all or Expand all shows next to Group only while grouped; it closes every group, or opens them all when any is closed. | screen.repository-list.collapse-all | fe:clavia/repository/RepositoryListScreen.tsx "aria-label={anyShut ? 'Expand all' : 'Collapse all'}" · fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => setClosed(anyShut ? {} : Object.fromEntries(" | yes |
| t.08 | A click on a header closes or opens its group; from the keyboard Enter or Space toggles it, ← closes and → opens. | screen.repository-list.group-header | fe:clavia/repository/RepositoryListScreen.tsx "onClick={() => onToggle()}" · fe:clavia/repository/RepositoryListScreen.tsx "else if (e.key === 'ArrowLeft' && open) onToggle(false)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the list stores nothing, it only reads through Legal Repository \| List and keeps its view in the page address | 0 |
| used-by | grep in app/src for repository, RepositoryListScreen and data/repository: App.tsx routes, railNav, Shell and the details page placeholder only | 0 |
| history | the list writes nothing, so no history row; grep for activity or history in clavia/repository finds none | 0 |
| timer | the only timer is the 300 ms search pause in RepositoryListScreen.tsx, which reads and writes no record | 0 |
| shared-code | RepositoryListScreen draws the list only at /repository; it reuses the Intake list's shared parts (Menus FilterPop and Popover, ScrollMore, EmptyState, scrollBatches) without changing them; the group header's ⋯ draws Download ZIP turned off (feat.repository-download-and-delete, another slice) | 0 |
| copy | the Vault list it replaces is deleted (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts); no copy of the list lives elsewhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: yes
- On this branch: t.01 to t.08 do what the six controls and the two rules say. On main there was no Repository list (the gap rows).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | Groups A to Z, a group hidden when no document matches, and the counts are done by Legal Repository \| List on orbit; its export is not in backend/ on this branch, so they are proved in the browser | no | t.05 |
