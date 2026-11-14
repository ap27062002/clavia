---
finder: code
slice: slice.legal-repository-details-switcher
status: done
---

# Hard parts found by reading: code

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| code.1 | The backend only clamps the switcher's page size to 1-100; it does not enforce "25 at a time". | The List automation's `mode: 'switcher'` branch clamps the caller's `limit` to the range 1-100, defaulting to 25 only when it is missing or out of range. The book says the switcher reads "25 at a time". Nothing in the automation stops the new hook from paging at, say, 50 or 100 and still passing today's check, so "25 at a time" is a contract the new frontend code must honour on its own, not one the backend holds for it. | be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "int lim = (int) (num(p.limit) ?: 25); if (lim < 1 \|\| lim > 100) lim = 25" |
| code.2 | A switcher row can still point at a document deleted or held since the switcher opened. | `RepositoryDocumentPage.tsx` already renders a graceful "This document was deleted." state when `useRepositoryDocument` answers `deleted: true` (the Get automation treats a deleted or held document as an answer, not a refusal). That path is already built and not part of this slice's code. What this slice adds — the switcher's own list of rows — has nothing yet that drops a row the moment its document is deleted elsewhere, so a Legal user can still see and pick a switcher row for a document that was deleted or put on legal hold since the switcher opened; the existing deleted-state page is what they land on, not a crash, but the switcher list itself can go stale while open. | fe:clavia/repository/RepositoryDocumentPage.tsx "This document was deleted." under `doc.data?.deleted`; fe:data/repository.ts "a deleted or held document is an answer, not a refusal" |
| code.3 | The switcher's search box has no debounce pattern to build from yet. | The Repository list's own search box waits 300ms after the last keystroke before it calls List (`SEARCH_PAUSE_MS`), explicitly "as Intake's does". The switcher has no UI yet, so this debounce has nothing to carry it over from; a switcher search box built without it would call the same List automation, and its full in-memory sort over every document, on every keystroke. | fe:clavia/repository/RepositoryListScreen.tsx "const SEARCH_PAUSE_MS = 300" and "How long the search box waits after the last keystroke before it reads, as Intake's does." |
