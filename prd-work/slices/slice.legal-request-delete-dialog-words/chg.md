---
id: chg.2026-11-11.legal-request-delete-dialog-words
kind: change
title: The Delete Request dialog uses the prototype's words
slice: slice.legal-request-delete-dialog-words
status: open
skill_version: git:none files:e3b0c442
---

# The Delete Request dialog uses the prototype's words

## 1. Why
LB-577: the dialog from the request page and from the Intake list row did not match the design. The team chose
the prototype's title and sentence. The fix touches app/src only: `fe:clavia/intake/requestDelete.ts`,
`fe:clavia/intake/RequestPage.tsx` and `fe:clavia/intake/IntakeListScreen.tsx`. No backend change.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.delete.t.menu-item | changed | part-4-requests/legal-request/delete.md | dialog title "Delete {key}?" and the prototype's sentence; why: rule-differs:legal-request.delete.t.menu-item.dialog-words |
| legal-request.delete.t.row-item | changed | part-4-requests/legal-request/delete.md | the same dialog and words from a list row, no count |
| screen.request-page.more-delete | changed | screens/part-4-requests.md | the dialog's title and words |
| screen.intake-list.row-delete | changed | screens/part-4-requests.md | the dialog's title |

## 3. New and changed rows in full

```change
id: chg.2026-11-11.legal-request-delete-dialog-words
why: the Delete Request dialog did not match the prototype's title and sentence
decisions: []
added: []
changed: [legal-request.delete.t.menu-item, legal-request.delete.t.row-item, screen.request-page.more-delete, screen.intake-list.row-delete]
removed: []
```

The rows' new text is in this PR's diff of `prd/part-4-requests/legal-request/delete.md` and
`prd/screens/part-4-requests.md`.
