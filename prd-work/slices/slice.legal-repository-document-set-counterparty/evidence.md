# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b.

Book state: proof.repository-details-counterparty-typed-new-name-trimmed also proves this
slice's `every-saved-name-goes-to-the-name-list`, but is still `status: draft`; a pre-existing
book-wiring gap, not fixed here.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-counterparty-picked-already-stored | - | see prd/proofs.md | the row's own setup (the document "Acme MSA" with Acme Corp and Acme GmbH already stored in the counterparty list, and actor.lawyer Ana Silva picking Acme GmbH) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Counterparty → typed "Kestrel" → picked "Kestrel Freight Ltd". Seen: "Counterparty set to Kestrel Freight Ltd by sujal." | - | blocked | - |
| proof.repository-details-counterparty-dropdown-reads-25-at-a-time | - | see prd/proofs.md | the row's own setup (the stored counterparty list holding 300 names with "Zephyr Holdings" last A to Z, and a search for "zeph") is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): opened Counterparty: 25 names (+ the current one); scroll to the end of the box: 50; again: 65 (all); typed "acmecorp": "Acme Corp / Acme Corp Tec Solutions". Seen: network: names call offset 0 then offset 25 ({total 65, hasMore true}) | - | blocked | - |
| proof.repository-details-counterparty-typed-new-name-trimmed | http://localhost:5232/repository/e_6af82245bba6107ebbfa765b | see prd/proofs.md | typed "  QA Details RDTL Co  " + Enter; typed "    " (only spaces) + Enter. Seen: "Counterparty set to QA Details RDTL Co by sujal." (trimmed); only spaces: nothing saved, no message, value unchanged | none: the log records no network call for this row | pass | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the names dropdown's `merged`/`names` reset to empty on every `open()`; the first page read (offset 0, `merged` undefined) and the scrolled second page (offset 25, `merged` already the first answer) | opening Counterparty the first time (offset 0) | scrolling to the end of the box (offset 25) | names call offset 0 then offset 25 ({total 65, hasMore true}); 25 → 50 → 65 names shown | pass |
| selector | none: the dropdown reads one document's own Counterparty field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `CounterpartyField`'s read (`useRepositoryNames`), pick and commit, feeding `run('counterparty', v)` | proof.repository-details-counterparty-picked-already-stored |
| app/src/data/repository.ts | `useRepositoryNames`, `mergeNamesPage`, `withSelectedName`, `REPOSITORY_PAGE_SIZE` behind the paged names read | proof.repository-details-counterparty-dropdown-reads-25-at-a-time |
| app/src/clavia/shared/ScrollMore.tsx | the Counterparty dropdown's own scroll-for-more foot (`reach="0px"`) | proof.repository-details-counterparty-dropdown-reads-25-at-a-time |

siblings: mergeNamesPage\(
siblings: mode: 'names'
siblings: withSelectedName\(
siblings: reach === undefined

Every search finds only files this PR already changes (`repository.ts`, `repository.test.ts` and
`RepositoryDocumentPage.tsx` for the first three; `ScrollMore.tsx` itself for the last — it is the
`reach` prop's own default-fallback line), so no `| sibling | why no change |` row is needed.
`DocumentSwitcher`'s own `mergeRowsPage` is a separate, unrelated paged-merge for documents, not
names; `slice.legal-repository-details-switcher` covers it with its own search.
