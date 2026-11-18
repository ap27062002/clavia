---
slice: slice.lb-894-drop-last-renewal
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | the Last renewal `Row`, `RENEWAL_OPTIONS` and `fieldUpdateMessage`'s `'renewal'` case are removed |
| app/src/data/repository.ts | `RepositoryDocument` drops `renewal`, `renewalLabel`, `lastRenewal`; `RepositoryUpdateOp` drops `'renewal'`; `DOCUMENT_FIELD_NAMES` drops `'Last renewal'` (seven names) |
| app/src/clavia/repository/*.test.ts | fixtures drop the three fields; the Document Fields order test drops Last renewal; the Renewal message test goes |
| app/src/data/repository.test.ts | new: a custom field named "Last renewal" shows; Renewal and Last renewal a server still sends are not kept |

No backend change: Pranshu's uacode #63296 already stopped sending them and refuses the Renewal edit on QA.
