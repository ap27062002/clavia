# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT. Started from "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b. Every cell below is copied from the
log, word for word; names in the book's own screen: wording (Meera, "Alpen Bank AG") are its own
sample, not this run's.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-switcher-opens-another-document-in-place | - | see prd/proofs.md | the row's own setup (the 3 seeded documents "Alpen Bank AG MSA", "Alpen Bank AG DPA" and "Birch Labs NDA", each a one-page signed letter naming only itself, and a search for "dpa" then "zzqx") is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): opened the switcher (the document name above the file), typed "Kestrel", picked "Kestrel NDA RELVNA". Seen: "Search documents"; items "Kestrel NDA RELVNA / Kestrel Freight Ltd · Other"; title became "Kestrel NDA RELVNA" | - | blocked | - |
| proof.repository-details-switcher-reads-25-at-a-time | - | see prd/proofs.md | the row's own setup (52 seeded documents "Switch Doc 01" to "Switch Doc 51" and "Zephyr Doc", plus 2 In process imports "Switch Import A"/"Switch Import B", with the network calls watched and a search for "zephyr") is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): open: 25 rows; scroll to the end: 50 rows, the 25 new ones none repeating the first 25; search "Kestrel" narrowed on the server. Seen: 25 → 50 rows, 0 repeats | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the switcher's merged-rows page: `merged` starts `undefined` so the first answer is always folded in, never skipped as a repeat | opening the switcher the first time (offset 0, `merged` undefined) | scrolling to the end a second time (offset 25, `merged` now the first page's answer) | 25 → 50 rows, the 25 new ones none repeating the first 25 | pass |
| selector | none: the switcher's own search box is the only thing that changes what it reads, and that is the row itself, not a separate workspace/account/filter control | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | the switcher button above the file, its search box and its row list, opening another document in place | proof.repository-details-switcher-opens-another-document-in-place |
| app/src/data/repository.ts | `useRepositorySwitcher`, `mergeRowsPage`, `REPOSITORY_PAGE_SIZE` behind the switcher's paged read | proof.repository-details-switcher-reads-25-at-a-time |
| app/src/clavia/shared/ScrollMore.tsx | the switcher list's own scroll-for-more foot, asking for the next 25 | proof.repository-details-switcher-reads-25-at-a-time |
| app/src/clavia/shared/Menus.tsx | the switcher's `Popover` (open/close/outside-press/Escape) the button opens | proof.repository-details-switcher-opens-another-document-in-place |

siblings: mergeRowsPage\(
siblings: rp-switcher

Both searches find only files this PR already changes (`repository.ts`, `repository.test.ts` and
`RepositoryDocumentPage.tsx` for the first; `repository.css` and `RepositoryDocumentPage.tsx` for
the second), so no `| sibling | why no change |` row is needed. `slice.legal-counterparty-name-add`'s
own `mergeNamesPage\(` search covers the Counterparty box's sibling paged-merge.
