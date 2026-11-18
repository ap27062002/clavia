---
slice: slice.lb-894-drop-last-renewal
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: bug
---

# Today: the details page still shows Last renewal and keeps the Renewal edit

The code was read on branch fix/lb-894-drop-last-renewal, merge base origin/main 50c0b2fd.

## 1. The ask
> Atlas LB-894, backend dev Pranshu (backend live on QA, 18 Nov): "UI ask: remove the Last
> renewal row (now always blank) and the Renewal edit (now refused)".

The book already says it: dec.2026-11-18.renewal-is-only-a-custom-field removed
legal-repository-document.f.last-renewal and legal-repository-document.set-renewal, and
legal-repository-document.r.nine-document-fields-in-order lists seven Document Fields with no
Last renewal. Class: code error. The book is right and the code is behind it (book PR #784 landed
before this UI change).

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | a `Row label="Last renewal"` shows `d.lastRenewal`; `fieldUpdateMessage` keeps a `'renewal'` case with `RENEWAL_OPTIONS` |
| fe:data/repository.ts | `RepositoryDocument` carries `renewal`, `renewalLabel`, `lastRenewal`; `RepositoryUpdateOp` keeps `'renewal'`; `DOCUMENT_FIELD_NAMES` still holds `'Last renewal'`, so a custom field of that name is hidden |

## 3. What the code does
- Last renewal shows as a Document Field row, now always blank since Get stopped sending it.
- A custom field named "Last renewal" is dropped from Custom Fields as a duplicate.
