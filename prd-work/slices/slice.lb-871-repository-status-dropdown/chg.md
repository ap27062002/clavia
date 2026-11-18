---
id: chg.2026-11-16.lb-871-repository-status-dropdown
kind: change
title: A Repository document's Status can be set to Active or Expired by hand, from one dropdown with no Undo link
slice: slice.lb-871-repository-status-dropdown
status: open
skill_version: git:c887d863 files:882d9a07
---

# A Repository document's Status can be set to Active or Expired by hand, from one dropdown with no Undo link

## 1. Why
LB-871: the Status field of a Repository document should list Active, Expired and Terminated, with
no inline Undo. The book on main already says the undo is a pick of the other choice in the Status
field (legal-repository-document.set-terminated.r.undo-clears-the-date, example
legal-repository-document.set-terminated.x.ana-undoes-it-next-day). The code showed a separate Undo
link and no dropdown on a terminated document (t.01, d.01). That part is a code error; the book is kept.

LB-871 also asks that Active and Expired can be picked by hand whatever the dates say. That was open
with the PM (q.legal-repository-document-hand-set-status-storage). The PM (Hitansh Chandra) answered
it on Atlas LB-871 on 17 Nov 2026:

1. "Yes manual update always wins (can be done only by legal admin / owner of the file)"
2. "Becomes Expired on the date after End Date, if again set to active manually, it stays Active (not automatically changed back to expire)"
3. "On doing any change - show warning, that can affect other related fields, mention which fields can get affected. (drop the hand picked status after warning, so that user can act accordingly)"
4. (Does a hand-picked Expired start the 7-year keep clock?) "No"

The book PR #758 (`book/lb-871-hand-set-status`) writes these answers into the book: rules
legal-repository-document.set-terminated.r.the-dropdown-has-three-choices,
r.hand-set-active-or-expired-storage, r.only-the-owner-or-a-legal-admin-sets-it,
r.a-hand-set-active-before-the-end-date-expires-after-it,
legal-repository-document.r.an-end-date-or-renewal-edit-drops-a-hand-set-status, the field
legal-repository-document.f.status-by-hand, and the screen screen.repository-status-warning. This
slice is the app side only. The backend that stores the hand-set status is built separately on QA
from `prd-work/notes/lb-871-backend-prompt.md`.

What the app does now (t.05 to t.09): every choice in the Status dropdown is pickable by an Editor.
Terminated sends the `terminated` op as before. Active or Expired sends the new `status` op, on a
terminated document too (the server ends the termination). The server keeps the pick only when it
differs from what the dates say; picking the dates' own status stores nothing and clears an earlier
hand-pick, so that is the way back, and there is no separate "back to the dates" choice. A hand-set
status shows a small "<Status> set by hand · <day>" note. When an End date save would clear a
hand-set status, the server holds it back (`needsConfirm`, `confirmFor: ['status']`) and the page
asks first (screen.repository-status-warning), with the server's warning as its words; the erase
warning is unchanged, and both together are one dialog. The message is "Status set to <Label>."
(the LB-874 pattern).

What this slice does not do: the 7-year erase clock and the retention timer are backend only. There
is no Renewal row on the document page today, so the Renewal side of PM answer 3 has no screen here.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-repository-document.set-terminated.r.undo-clears-the-date | changed | part-6-vault/legal-repository-document/set-terminated.md | the undo is a pick in the Status field, no Undo link; the book PR #758 carries its new text; why: rule-differs:legal-repository-document.set-terminated.r.undo-clears-the-date.undo-link-not-the-status-field, d.01, t.02 |
| legal-repository-document.set-terminated | changed | part-6-vault/legal-repository-document/set-terminated.md | three choices, all pickable; Active or Expired kept as a status set by hand when it differs from the dates (PM answer 1); text from the book PR #758; why: d.02 |
| legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage | changed | part-6-vault/legal-repository-document/set-terminated.md | decided by PM answers 1 to 4, in the book PR #758; why: d.02 |
| legal-repository-document.f.status-by-hand | added | part-6-vault/legal-repository-document/00-about.md | stored: the hand-picked status, `active` or `expired`; in the book PR #758; why: d.03 |

```change
id: chg.2026-11-16.lb-871-repository-status-dropdown
why: a terminated Repository document was set back with an Undo link; the code now follows the book's Status field pick. The PM answered how a hand-picked Active or Expired is kept (Atlas LB-871, 17 Nov 2026; book PR #758); the app now sends it, and the backend stores it.
decisions: []
added: [legal-repository-document.f.status-by-hand]
changed: [legal-repository-document.set-terminated.r.undo-clears-the-date, legal-repository-document.set-terminated, legal-repository-document.set-terminated.r.hand-set-active-or-expired-storage]
removed: []
```
