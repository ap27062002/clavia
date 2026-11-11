---
slice: slice.legal-request-delete-dialog-words
kind: today
from: both
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb577
made_at: 2026-11-11T13:00:00Z
status: draft
slice_kind: bug
skill_version: git:none files:e3b0c442
---

# Today: the Delete Request dialog does not match the prototype

The code was read on origin/main 3839f4f5.

- `fe:clavia/intake/requestDelete.ts "This takes the request away permanently, with its whole thread"`: one
  sentence used by both places that open the dialog.
- `fe:clavia/intake/RequestPage.tsx`: the request page's ⋯ menu opens `ClaviaConfirm` titled "Delete Request",
  with that sentence plus " {n} documents will go." when the request has documents.
- `fe:clavia/intake/IntakeListScreen.tsx`: the list row's ⋯ menu opens the same dialog, titled
  "Delete Request", with the same sentence and no count.
- The prototype (`proto:src/modules-work.js "its documents and its history are deleted"`) titles it
  "Delete {key}?" and says "“{title}”, its documents and its history are deleted. {first name} is not told."
- `Legal Intake | Delete Request` (export v2) has no step that reaches the requester, so "is not told" is true.

## 1. The ask
> LB-577: the delete request modal, opened from every place in the intake module, is not the same as design.

The team asked for the UI to match the prototype exactly (2026-11-11).

## 2. Class
Book error: `legal-request.delete.t.menu-item` and `legal-request.delete.t.row-item` pinned the long sentence on
purpose; the team chose the prototype's words instead. The book rows and the code change together.
