---
slice: slice.lb-894-drop-renewal-document-field
kind: finders
finder: code
---

# Code touched by this slice

| file | why |
|---|---|
| app/src/clavia/repository/RepositoryDocumentPage.tsx | the Renewal `Row` (between End date and Last renewal) is removed; `RENEWAL_OPTIONS`, `FieldPicker` and `orBlank` stay (still used by `fieldUpdateMessage`'s `'renewal'` case and the Type row) |
| app/src/data/repository.ts | `DOCUMENT_FIELD_NAMES` drops `'Renewal'` (eight names now), so `shownFields` no longer swallows a custom field literally named "Renewal" |
| app/src/clavia/repository/RepositoryDocumentPage.fields.dom.test.ts | the Document Fields order test's expected array drops `'Renewal'` |
| app/src/data/repository.test.ts | `shownFields` comment and test updated to "eight Document Fields"; new case proving a custom field named "Renewal" shows normally |

No backend, automation or object change: the backend already answers `renewal`/`renewalLabel`
and any custom field the same way on QA (Pranshu). No `prd/` change: the proposed book update
(dropping Renewal from `legal-repository-document.r.nine-document-fields-in-order`'s list) is
staged in this slice's `chg.md`, not written into `prd/` by this PR. Status/Expired's own
computation (`legal-repository-document.c.is-expired`) is untouched.
