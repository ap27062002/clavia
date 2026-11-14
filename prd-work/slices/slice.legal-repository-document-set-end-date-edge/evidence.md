# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-end-date-change-reworks-the-clock | - | see prd/proofs.md | the row's own setup (the seeded document "Alpen Bank AG NDA" with End date 31 Dec 2016, Renewal Auto, and the day Renewal left Auto recorded as 13 Nov 2026, and actor.lawyer Lena setting a new End date) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): picked 2 Jan 2015 (past 7 years). Seen: dialog "Erase this document in 24 hours?" / "Long Scan RTWLVC ended more than 7 years ago. Saving this makes it due for the erase: it will be erased in 24 hours." / Cancel / Save; Cancel saved nothing (End date stayed 2 Jan 2020). The screen/confirm part passed; the stored 7-year-erase clock itself was not read in this run | - | blocked | - |
| proof.repository-details-end-date-today-link | - | see prd/proofs.md | the row's own setup (the seeded document "Orbit SOW" with End date 31 Mar 2025, Renewal None, and its End date calendar already open on March 2025) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): End date calendar → Today. Seen: End date "14 Nov 2026", Status Active | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the retention-erase confirm: `confirm` starts `null` until a save first answers `needsConfirm: true` | the page's first End date pick (no pending confirm) | the pick that crosses the 7-year line (`confirm` set, dialog shown) | "Erase this document in 24 hours?" shown only on the second pick, not the first | pass |
| selector | none: the End date control reads and writes one document's own field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `run()`'s `needsConfirm`/`ClaviaConfirm` handling and the Today link's `onPick` | proof.repository-details-end-date-change-reworks-the-clock |
| app/src/clavia/shared/DatePicker.tsx | the calendar's "Today" link | proof.repository-details-end-date-today-link |

siblings: needsConfirm
siblings: Erase this document

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx `CustomDateField`'s save | a custom field's save goes through the `field` op, which the Update automation's switch never flags `needsConfirm` for; no change needed there |
