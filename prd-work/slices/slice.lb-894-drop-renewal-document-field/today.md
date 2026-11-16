---
slice: slice.lb-894-drop-renewal-document-field
kind: today
from: ticket
book: prd
as_built: same as book
status: draft
slice_kind: feature
---

# Today: Renewal was always a Document Field row, picked from auto/manual/none

The code was read on branch fix/lb-894-drop-renewal-document-field, merge base origin/main 903e41d9.

## 1. The ask
> Atlas LB-894 ("Renewal Field Handling"): "We should remove Renewal Field from Document Fields
> (as not all document types would have it) - FE. If found in any document we should store it
> as custom field (… BE)."
> Backend dev Pranshu, on the ticket (backend already shipped on QA): "UI ask: remove Renewal
> from Document Fields. Nothing else is needed: Renewal arrives in fields like any other custom
> field."

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-repository-document.r.nine-document-fields-in-order.renewal-is-no-longer-a-document-field-row | rule-differs | legal-repository-document.f.renewal | Renewal was shown and edited as one of the nine Document Field rows (`RepositoryDocumentPage.tsx`'s `Row label="Renewal"`, a `FieldPicker` of auto/manual/none); `shownFields` (data/repository.ts) also treated a custom field literally named "Renewal" as a duplicate of that row and dropped it |

## 2. Code read
| file | what it does here |
|---|---|
| fe:clavia/repository/RepositoryDocumentPage.tsx | the Renewal `Row` sits between End date and Last renewal; read-only shows `d.renewalLabel`/`RENEWAL_OPTIONS`, editable is a `FieldPicker` saving op `'renewal'` |
| fe:data/repository.ts | `DOCUMENT_FIELD_NAMES` lists `'Renewal'` among the nine names `shownFields` excludes from Custom Fields; `RepositoryDocument.renewal`/`renewalLabel` and `RepositoryUpdateOp`'s `'renewal'` op are otherwise untouched — Status/Expired (`legal-repository-document.c.is-expired`) reads the stored value server-side, not through this row |

## 3. What the code does now
| id | claim | book id | agree |
|---|---|---|---|
| t.01 | the Renewal row is removed from Document Fields; the picker, its save (`op: 'renewal'`) and its toast wording are no longer reachable from this page | legal-repository-document.f.renewal | yes |
| t.02 | `DOCUMENT_FIELD_NAMES` no longer names "Renewal", so a custom field literally named "Renewal" shows in Custom Fields like any other | legal-repository-field.c.shown | yes |
| t.03 | Last renewal (read-only, unaffected by this ticket) still shows, in the same place | legal-repository-document.f.last-renewal | yes |
| t.04 | Status/Expired's own computation, and the stored `renewal`/`renewalLabel`/`RepositoryUpdateOp` 'renewal' values, are untouched — only the UI row is removed | legal-repository-document.c.is-expired | yes, unchanged on purpose |

## 4. Already true?
Answer: no — before this change, Renewal was always a Document Field row and always excluded a
same-named custom field.

## 5. Open points
An open PM question to Nishtha about whether Status/Expired should keep reading the (now
unreachable-from-the-UI) Renewal choice is still pending — this ticket decides nothing about
that computation, only removes the row and un-excludes the custom-field name. No other one-way
door is touched: no stored shape changes (the field and its automation op are left in place, per
Pranshu's "nothing else is needed"), no message to a real person, no permission change.
