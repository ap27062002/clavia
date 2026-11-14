# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b (End date 2 May 2027, Renewal None
before the run; every change was put back afterwards).

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-end-date-picked-day-reworks-status | - | see prd/proofs.md | the row's own setup (the seeded documents "Kestrel DPA", no End date, Renewal None, and "Orbit MSA", End date 31 Mar 2018 and due for the retention erase, and actors Raj Mehta and Meera picking End dates on each) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): End date with Renewal None: picked 2 Jan 2020. Seen: "End date set to 2 Jan 2020 by sujal."; Status "Expired" | - | blocked | - |
| proof.repository-details-end-date-change-reworks-the-clock | - | see prd/proofs.md | the row's own setup (the seeded document "Alpen Bank AG NDA" with End date 31 Dec 2016, Renewal Auto, and the day Renewal left Auto recorded as 13 Nov 2026, and actor.lawyer Lena setting a new End date) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): picked 2 Jan 2015 (past 7 years). Seen: dialog "Erase this document in 24 hours?" / "Long Scan RTWLVC ended more than 7 years ago. Saving this makes it due for the erase: it will be erased in 24 hours." / Cancel / Save; Cancel saved nothing (End date stayed 2 Jan 2020). The screen/confirm part passed; the stored 7-year-erase clock itself was not read in this run | - | blocked | - |
| proof.repository-details-end-date-today-link | - | see prd/proofs.md | the row's own setup (the seeded document "Orbit SOW" with End date 31 Mar 2025, Renewal None, and its End date calendar already open on March 2025) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): End date calendar → Today. Seen: End date "14 Nov 2026", Status Active | - | blocked | - |
| proof.repository-details-end-date-cleared | - | see prd/proofs.md | the row's own setup (the seeded document "Acme notice of non-renewal" with an End date set by mistake) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): End date calendar → Clear. Seen: End date "Set" (empty), Status "Active" | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | the retention-erase confirm: `confirm` state is `null` until a save first answers `needsConfirm: true`, so the first End date pick on the page runs with no pending confirm and a later one (past 7 years) opens it | the first End date pick of the session (2 Jan 2020 — no confirm needed, `confirm` stays null) | a later pick on the same page (2 Jan 2015 — `needsConfirm` true, `confirm` now set, the dialog shown) | "End date set to 2 Jan 2020..." with no dialog, then the "Erase this document in 24 hours?" dialog on the next pick | pass |
| selector | none: the End date control reads and writes one document's own field; nothing on the page switches what it shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `DateField`/`run()`'s `needsConfirm`/`ClaviaConfirm` handling behind the End date calendar | proof.repository-details-end-date-picked-day-reworks-status |
| app/src/clavia/shared/DatePicker.tsx | the calendar's Today/Clear links the End date control opens | proof.repository-details-end-date-today-link |
| app/src/clavia/clavia.css | the calendar's own `.cv-cal-foot` row (Today/Clear) | proof.repository-details-end-date-today-link |

siblings: needsConfirm
siblings: cv-cal-foot

| sibling | why no change |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx `CustomDateField`/`DateField` for a custom date field | shares the same `DateField`/`DatePicker` control, but a custom field's save never carries `needsConfirm` (only the document's own `endDate` op does, per the Update automation's switch); no change was needed there |
| backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | the Update automation's own already-existing `needsConfirm` answer key, which this branch does not touch (the backend was changed on QA by another session; its export into `backend/` is not refreshed in this PR) |
