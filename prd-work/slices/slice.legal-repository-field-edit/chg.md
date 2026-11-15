---
slice: slice.legal-repository-field-edit
title: LB-745, LB-746: the code follows the book
written_by: write_short_slice.py
---

```change
id: chg.2026-11-14.legal-repository-field-edit
why: target text kept; the code must follow it (gap rows missing-action:legal-repository-field.edit, missing-action:legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, missing-action:legal-repository-field.edit.r.picking-the-same-day, missing-action:legal-repository-field.edit.r.spaces-around-a-value, missing-action:legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does, missing-screen-control:screen.repository-details.custom-date, missing-screen-control:screen.repository-details.custom-date-next-month, missing-screen-control:screen.repository-details.custom-date-prev-month, missing-screen-control:screen.repository-details.custom-text, missing-screen-control:screen.repository-details.custom-text-cancel)
decisions: []
added: []
changed: [legal-repository-field.edit, legal-repository-field.edit.r.a-save-on-a-document-that-is-gone, legal-repository-field.edit.r.picking-the-same-day, legal-repository-field.edit.r.spaces-around-a-value, legal-repository-field.edit.r.the-today-link-saves-today-as-intake-does, screen.repository-details.custom-date, screen.repository-details.custom-date-next-month, screen.repository-details.custom-date-prev-month, screen.repository-details.custom-text, screen.repository-details.custom-text-cancel]
removed: []
```

## Addendum: LB-877, an End date before the Signed date is refused (2026-11-16)

```change
id: chg.2026-11-16.legal-repository-field-edit-lb-877
why: LB-877 (Atlas LB-877, Hitansh Chandra, 15 Nov 2026, "Expected: an End date before the Signed date is not allowed. Show an error right there in the date picker ... and don't save. The server refuses it too."): on a document signed 1 Dec 2026, picking End date 15 Nov 2026 saved with no check; it must now be refused in the picker and at the server
decisions: []
added: []
changed: [legal-repository-document.set-end-date]
removed: []
```

No book rule named this case before now (`legal-repository-document/set-end-date.md` lists no
row comparing End date to Signed date). LB-877 is the PM's own decision; its text is not hand-
copied into `prd/` here, per this app's CLAUDE.md ("a separate book PR carries the PM's words
in"). The planned rule id for that follow-up book PR, already used as a comment anchor in the
code this PR adds, is `legal-repository-document.set-end-date.r.refuses-a-day-before-the-signed-date`.

Browser half (this PR, frontend only): `fe:clavia/shared/DatePicker.tsx` grows an opt-in
`validate` prop — given the day just picked (or "Today"), it can return an error that keeps the
calendar open and the pick dropped, instead of calling `onPick`/`onClose`; every existing caller
(Intake's `useDatePicker`) passes none, so its picker is byte-for-byte unchanged. `fe:clavia/
repository/RepositoryDocumentPage.tsx`'s `DateField` (wrapping it for the YYYY-MM-DD strings the
page already uses) and the End date row wire `validate` to the document's own `signedDate`, read
from the same `Get` answer the page already holds — never a second read, never a typed-in date.
Nothing is sent to `Legal Repository | Update` when the check refuses.

Server half: not built in this PR (frontend-only branch; `backend/` is Nebula-owned, see this
app's CLAUDE.md). The exact refusal `Legal Repository | Update`'s `endDate` op needs is written
up in the PR body's "Backend needed" section, naming the file and the block to change
(`legal_repository.py`'s `UPDATE_PLAN`, `case 'endDate':`), so the backend change and the
eventual book PR have something concrete to build from rather than a guess.
