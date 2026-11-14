---
slice: slice.legal-repository-list-table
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

# Today: the Repository list's table, its rows and their menu

Read on branch feat/repository-list. The table draws Name, Counterparty, Type, Status, End date and Source, and a ⋯ per row. A click anywhere on a row but its ⋯, or Enter on a focused row, or View details, opens /repository/<id> with the list's address carried along; the way back and Escape bring the list back as it was. The details page is a placeholder in this slice: it has the way back and Escape but not the × or the details themselves (feat.repository-details). The row menu draws Download and Delete turned off: they come with feat.repository-download-and-delete.

## 1. The ask
> Gap rows of this slice (scan-gaps): the Repository list's rows, their ⋯ menu and View details are missing, and no row opens a details page that gives the list back as it was.

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:screen.repository-list.how-records-open | rule-differs | screen.repository-list | on this branch a row opens /repository/<id> with the list's address carried; ← Repository and Escape bring the list back as it was, but the details page is a placeholder with no × |
| missing-screen-control:screen.repository-list.row-more | missing-screen-control | screen.repository-list.row-more | the app had no Repository list; on this branch each row draws its six cells and a ⋯ menu, and opens its details page |
| missing-screen-control:screen.repository-list.row-open | missing-screen-control | screen.repository-list.row-open | the app had no Repository list; on this branch each row draws its six cells and a ⋯ menu, and opens its details page |
| missing-screen-control:screen.repository-list.row-view-details | missing-screen-control | screen.repository-list.row-view-details | the app had no Repository list; on this branch each row draws its six cells and a ⋯ menu, and opens its details page |

Seeds given to find_touched.py: legal-repository-document.r.the-details-page-opens-in-place, legal-repository-document.r.cut-text-shows-in-full-on-hover, legal-repository-document.r.status-and-source-show-their-icon, screen.repository-list, screen.repository-list.row-more, screen.repository-list.row-open, screen.repository-list.row-view-details (the gap rows' own book ids, and the rules their controls name).

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| legal-repository-document | part-6-vault/legal-repository-document/00-about.md | reads | the thing of the seed rules; the list only reads its documents through Legal Repository \| List and stores nothing; its stored record is built by slice.legal-repository-document-add | n/a: the list reads, it changes no record |
| legal-repository-document.r.cut-text-shows-in-full-on-hover | part-6-vault/legal-repository-document/00-about.md | changes | the rule of a cut cell: … and the full text on hover; target text kept | t.02 |
| legal-repository-document.r.status-and-source-show-their-icon | part-6-vault/legal-repository-document/00-about.md | changes | the rule of the icons: Status and Source with their icon, a document icon before the name; target text kept | t.03 |
| legal-repository-document.r.the-details-page-opens-in-place | part-6-vault/legal-repository-document/00-about.md | changes | the rule of how a record opens and the list comes back as it was; target text kept | t.04, t.05 |
| screen.repository-list | screens/part-6-vault.md | changes | the gap row's screen: how a record opens (screen.repository-list.k.how-records-open); target text kept | t.04, t.05 |
| screen.repository-list.row-more | screens/part-6-vault.md | changes | a gap row's control: the ⋯, opening View details, Download, a divider, Delete; target text kept | t.06 |
| screen.repository-list.row-open | screens/part-6-vault.md | changes | a gap row's control: a row, its cells, opening the details page; an In process row opens nothing and says so; target text kept | t.01, t.02, t.03, t.04, t.08 |
| screen.repository-list.row-view-details | screens/part-6-vault.md | changes | a gap row's control: View details, opening the details page; target text kept | t.06 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:App.tsx | n/a | n/a | yes | added by reader: the routes: /repository, /repository/:documentId, and /vault/* sent to /repository |
| fe:clavia/repository/RepositoryDocumentPage.tsx | n/a | n/a | yes | added by reader: the details page placeholder at /repository/:documentId, with the way back to the list as it was |
| fe:clavia/repository/RepositoryListScreen.tsx | n/a | n/a | yes | added by reader: the Repository list screen: toolbar, chips and their menus, Group, search, table, rows, groups, the End date menu and its calendar |
| fe:clavia/repository/repositoryView.ts | n/a | n/a | yes | added by reader: what the list draws, without a component: columns, the next sort, which state shows in place of the rows, the range picks |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | The table has six columns, Name, Counterparty, Type, Status, End date and Source, and a last cell for the ⋯. | screen.repository-list.row-open | fe:clavia/repository/repositoryView.ts "export const COLUMNS: RepositoryColumn[] = [" · fe:clavia/repository/repositoryView.ts "export const gridOf = (cols: RepositoryColumn[])" | yes |
| t.02 | A cell's text that does not fit is cut with … and shows in full on hover; a blank cell shows —. | legal-repository-document.r.cut-text-shows-in-full-on-hover | fe:clavia/repository/RepositoryListScreen.tsx "<span className=\"rp-cut\" title={text}>" · fe:clavia/repository/RepositoryListScreen.tsx "<span className=\"rqv-none\">—</span>" | yes |
| t.03 | The name has a document icon before it; Status and Source show their icon beside the word. | legal-repository-document.r.status-and-source-show-their-icon | fe:clavia/repository/RepositoryListScreen.tsx "<Tile kind=\"file\" ext={r.fileFormat === 'docx'" · fe:clavia/repository/RepositoryListScreen.tsx "return <StatusCell status={r.status} label={r.statusLabel} />" | yes |
| t.04 | A click anywhere on a row but its ⋯, or Enter on a focused row, opens /repository/<id> and carries the list's address in the navigation, with the rail kept. | legal-repository-document.r.the-details-page-opens-in-place | fe:clavia/repository/RepositoryListScreen.tsx "navigate(`/repository/${encodeURIComponent(r.id)}`, { state: { from } })" · fe:clavia/repository/RepositoryListScreen.tsx "if (e.key === 'Enter' && e.target === e.currentTarget) onOpen(r)" · fe:clavia/repository/RepositoryListScreen.tsx "onClick={(e) => e.stopPropagation()}>" | yes |
| t.05 | The details page, a placeholder in this slice, has "← Repository" and takes Escape back to /repository with the list's address, so its filters, search, grouping and sort come back as they were; it has no × yet. | legal-repository-document.r.the-details-page-opens-in-place | fe:clavia/repository/RepositoryDocumentPage.tsx "const back = `/repository${from}`" · fe:clavia/repository/RepositoryDocumentPage.tsx "<BackLink to={back} label=\"Repository\" />" · fe:clavia/repository/RepositoryDocumentPage.tsx "if (e.key === 'Escape' && !e.defaultPrevented) navigate(back)" | yes |
| t.06 | The ⋯ opens the row menu: View details, which opens the details page, then Download, a divider and Delete, both drawn turned off until their slice. | screen.repository-list.row-more | fe:clavia/repository/RepositoryListScreen.tsx "{ label: 'View details', icon: 'files', run: () => onOpen(r) }," · fe:clavia/repository/RepositoryListScreen.tsx "{ label: 'Download', icon: 'download', disabled: true, why: NEXT, run: () => {} }," | yes |
| t.07 | Nothing is edited in the list: a row has no input, only its cells and its ⋯. | screen.repository-list.row-open | fe:clavia/repository/RepositoryListScreen.tsx "{cols.map((c, i) => (" | yes |
| t.08 | One of the person's own files still being checked shows as an In process row at the top; a click or Enter on it opens nothing and says the file is still being imported. | screen.repository-list.row-open | fe:clavia/repository/RepositoryListScreen.tsx "const say = () => toast(`${x.fileName} is still being imported.`)" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | touched.json names no JSON path; the list stores nothing, it only reads through Legal Repository \| List and keeps its view in the page address | 0 |
| used-by | grep in app/src for repository, RepositoryListScreen and data/repository: App.tsx routes, railNav, Shell and the details page placeholder only | 0 |
| history | the list writes nothing, so no history row; grep for activity or history in clavia/repository finds none | 0 |
| timer | the only timer is the 300 ms search pause in RepositoryListScreen.tsx, which reads and writes no record | 0 |
| shared-code | RepositoryListScreen draws the list only at /repository; it reuses the Intake list's shared parts (Menus FilterPop and Popover, ScrollMore, EmptyState, scrollBatches) without changing them; RowMore uses the chat's PopMenu, and the row's Download and Delete are drawn off (feat.repository-download-and-delete, another slice) | 0 |
| copy | the Vault list it replaces is deleted (VaultListScreen, VaultPage, vaults.ts, vaultStore.ts); no copy of the list lives elsewhere | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|

## 7. Already true?
Answer: part
- On this branch: t.01 to t.04 and t.06 to t.08 do what the row controls and the two cell rules say. t.05: the list comes back as it was by ← Repository and Escape, but the details page is a placeholder with no × (feat.repository-details, slice.legal-repository-details-layout). So rule-differs:screen.repository-list.how-records-open stays open.

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The × on the details page, and Escape first closing an open menu, editor, calendar or dialog there, come with the details page (slice.legal-repository-details-layout); until then rule-differs:screen.repository-list.how-records-open stays open | no | t.05 |
| o.02 | Download and Delete in the row menu are drawn turned off with "Not available yet." until feat.repository-download-and-delete; the book has no words for a menu item that is not built yet | no | t.06 |
