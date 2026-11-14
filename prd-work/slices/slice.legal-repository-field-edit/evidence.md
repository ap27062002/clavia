# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b (custom fields Effective Date, Term,
Supplier obligation). Every cell below is copied from the log, word for word.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-custom-field-fast-typed-value | - | see prd/proofs.md | the row's own setup (a document with the custom field "Notice period" seeded as "30 days", and actor.lawyer Ravi's 101-character typed value) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): typed 64 characters into Supplier obligation one at a time with no pause, Enter, reload. Seen: "Supplier obligation updated."; after reload the row shows all 64 characters; then put back | - | blocked | - |
| proof.repository-details-custom-text-saves-on-enter-and-trims | - | see prd/proofs.md | the row's own setup (the seeded document "Alpen Bank AG MSA" with the custom field "Notice period" seeded as "30 days" and Last updated 1 Nov 2026, actor.lawyer Ana Silva's typed sequence, and a direct server call sending only spaces) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Term: Save off when unchanged; "   " keeps Save off and Enter saves nothing; "  three (3) years from the date above  " + Enter. Seen: "Term updated."; value shows trimmed; Last updated 14 Nov 2026. The browser part passed; the row's own direct-API-call part (sending only spaces straight to the server, bypassing the box) was not run and is blocked: cannot start: no API tool was driven in this run, only the browser | - | blocked | - |
| proof.repository-details-custom-text-edit-dropped | - | see prd/proofs.md | the row's own setup (a document with the custom field "Payment terms" seeded as "Net 30" with "Net 45" typed but not saved, and actor.lawyer Ravi) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): typed "drop me" then Escape; again then Cancel; again then a click outside (on the title). Seen: value unchanged each time, no message, box closed, page stayed | - | blocked | - |
| proof.repository-details-custom-date-picked-same-day-and-today | - | see prd/proofs.md | cannot start: no custom field on UAT has kind date: the extractor stored "Effective Date" ("2 May 2025") as text, so it opens a text box (finding for Pranshu) | - | blocked | - |
| proof.repository-details-custom-field-write-fails-together | - | see prd/proofs.md | cannot start: needs a failed write on purpose | - | blocked | - |
| proof.repository-details-custom-field-save-while-deleted | - | see prd/proofs.md | cannot start (browser): needs a second Legal user deleting the same document; the server half was run on QA: Update run 6af84d9e6201ab116d82faed refused a save on a held document with "This document was deleted.", row unchanged; 6af84b78866a433e11636f59 saved on a document not held | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | `expectedLastUpdated`: undefined on the page's first save of a session (no prior read to compare against), present on every later save | the first save of the session (Supplier obligation's 64-character type-in; `expected` not yet set from a prior save) | a later save on the same page (Term's trim-and-save, after a save had already set `expected`) | both saves went through with no stale refusal; "Supplier obligation updated." then "Term updated." | pass |
| selector | none: the details page edits one document's own fields; nothing on it switches what a field read or save shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `CustomTextField`/`CustomDateField`/`run()` behind every custom-field edit on /repository/:id | proof.repository-details-custom-field-fast-typed-value |
| app/src/data/repository.ts | `useRepositoryUpdate`, `parseUpdateAnswer`, the `stale`/`deleted`/`needsConfirm` branches every field save reads | proof.repository-details-custom-text-saves-on-enter-and-trims |
| app/src/clavia/repository/repository.css | the custom-field row/editor layout (`.rp-cf`) the text and date editors render into | proof.repository-details-custom-text-saves-on-enter-and-trims |

siblings: expectedLastUpdated

| sibling | why no change |
|---|---|
| app/src/data/callables.ts | the typed callable wrapper that forwards whatever params a caller gives it (including `expectedLastUpdated`, in its `overridable` list); it is a pass-through, not a second copy of the stale-save guard |
| backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json | the Update automation's own already-existing input named `expectedLastUpdated`, which this branch does not touch (the backend was changed on QA by another session, and its export into `backend/` is not refreshed in this PR) |
