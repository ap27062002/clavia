# Evidence: browser runs on orbit UAT (lead, 14 Nov 2026)

Source: /private/tmp/claude-501/-Users-sujal-aggarwal-Desktop-legal-brain/fb7a9180-6e9f-40ba-8af1-f178f5505975/scratchpad/details-runs.md.
Branch feat/repository-details at http://localhost:5232, signed in as sujal (Legal), against
orbit UAT, document "Long Scan RTWLVC" at
http://localhost:5232/repository/e_6af82245bba6107ebbfa765b. Every cell below is copied from the
log, word for word.

| row | address | expected | seen | backend call | result | attachment |
|---|---|---|---|---|---|---|
| proof.repository-details-custom-text-saves-on-enter-and-trims | - | see prd/proofs.md | the row's own setup (the seeded document "Alpen Bank AG MSA" with the custom field "Notice period" seeded as "30 days" and Last updated 1 Nov 2026, actor.lawyer Ana Silva's typed sequence, and a direct server call sending only spaces) is not on UAT; the same behaviour was seen on our test document Long Scan RTWLVC (/repository/e_6af82245bba6107ebbfa765b): Term: "   " keeps Save off and Enter saves nothing (spaces-around-a-value); "  three (3) years from the date above  " + Enter saved trimmed. Seen: "Term updated."; value shows trimmed; Last updated 14 Nov 2026 | - | blocked | - |
| proof.repository-details-custom-date-picked-same-day-and-today | - | see prd/proofs.md | cannot start: no custom field on UAT has kind date: the extractor stored "Effective Date" ("2 May 2025") as text, so it opens a text box (finding for Pranshu) — this is the only field this edge slice's `picking-the-same-day` and `the-today-link-saves-today-as-intake-does` rules could have run against | - | blocked | - |
| proof.repository-details-custom-field-save-while-deleted | - | see prd/proofs.md | cannot start (browser): needs a second Legal user deleting the same document; the server half was run on QA: Update run 6af84d9e6201ab116d82faed refused a save on a held document with "This document was deleted.", row unchanged; 6af84b78866a433e11636f59 saved on a document not held | - | blocked | - |

| state | what | first | second | seen | result |
|---|---|---|---|---|---|
| first use | none: this slice's own edge rules (the deleted-document guard, picking the same day, spaces around a value, the Today link) touch no id that starts empty; they are all reached on every save alike | | | | |
| selector | none: the details page edits one document's own fields; nothing on it switches what a field read or save shows | | | | |

| changed file | goes through | run |
|---|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | `CustomTextField`'s delegation to `FieldText`, and `run()`'s deleted/stale handling | proof.repository-details-custom-text-saves-on-enter-and-trims |
| app/src/data/repository.ts | `parseUpdateAnswer`'s `deleted` branch the Update answer carries | proof.repository-details-custom-text-saves-on-enter-and-trims |

No new siblings search for this slice: it changes no shared function on its own (it reuses `FieldText`'s existing trim and the `deleted` branch `legal-repository-field-edit` already covers); `slice.legal-repository-field-edit`'s own `siblings:` lines cover the same two files.
