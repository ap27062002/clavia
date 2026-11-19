---
finder: code
slice: slice.lb-927-repo-group-icons
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The new tile is 19px wide with a 3px side margin, so its slot is 25px, not 24px, and the drawn tile starts 3px into it: every Repository row's file tile moves 3px right and its name 1px right, grouped or not | the ask says the row indent stays exactly as it is, and the 46px indent and the divider between two documents of one group (58px = the 12px row padding + 46px) were set to start where the tile starts. Now the divider starts 3px left of the tile's edge, and in an ungrouped list the tile no longer starts under the Name column title's left edge | fe:clavia/repository/repository.css ".rp-card .mx-tile--file { width: 19px; height: 23px; margin: 1px 3px;" · fe:clavia/repository/repository.css ".pb-row.is-in-grp + .pb-row.is-in-grp::before { left: 58px; }" · fe:clavia/repository/repository.css "line starts where they do, 46px in" · fe:clavia/clavia.css ".pb-td-name { gap: 12px; }" |
| code.2 | The same document's file tile is drawn two ways: 19 x 23 with a #CAC3B7 border on the Repository list, but the shared 24 x 29 tile with the lighter var(--line) border on its own Repository document page, in the details switcher's button | the new look is scoped to `.rp-card`, which only the list draws; the document page's switcher draws the same `Tile kind="file"` outside it, so opening a row shows a bigger, paler tile for the file just clicked. The ticket names only the list, so this is either meant or a miss for the person to say | fe:clavia/repository/RepositoryDocumentPage.tsx "<Tile kind=\"file\" ext={current.fileFormat === 'docx'" · fe:clavia/repository/RepositoryListScreen.tsx "<div className={`pb-card has-filters rp-card" · fe:clavia/clavia.css "width: 24px; height: 29px; border-radius: 4px;" |

Checked and no row: `.rp-card` holds no other tile (the not-connected EmptyState draws none; the Upload details dialog and the upload card draw no `Tile`); the held view (LB-850) draws its rows with the same RowLine inside the same `.rp-card`, so held and live rows match. Specificity holds: `.rp-card .mx-tile--file` (0,2,0) and `.rp-card .pb-row:hover .mx-tile--file` (0,4,0) beat the later-loaded `.mx-tile` and `.pb-row:hover .mx-tile` of clavia.css; the shared 1px hover lift still applies. The sticky header and the wide table rules touch only `.rp-grp`'s position, not the picture. The app has no dark-mode or print styles (no `prefers-color-scheme`, `data-theme` or `@media print` in clavia.css or repository.css), so the hard-coded #CAC3B7, #D4CEC4 and #8D877D meet no theme.
