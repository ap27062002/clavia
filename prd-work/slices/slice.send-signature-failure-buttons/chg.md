---
id: chg.2026-11-13.send-signature-failure-buttons
kind: change
title: A failed send for signature shows Close and Try again at the bottom right
slice: slice.send-signature-failure-buttons
status: open
---

# A failed send for signature shows Close and Try again at the bottom right

## 1. Why
LB-631: when the handoff to DocuSign is refused (a picked version still has tracked changes), the working
card in the Send for signature dialog put Try again and Close at its bottom left; the reporter wants them at
the bottom right, where the dialog's own Cancel and Open in DocuSign sit. The ticket's first point, DocuSign
opening before the tracked changes are checked, is already fixed on main by LB-616 (#534): the tab opens
only once the draft exists, and a refused send opens nothing. The fix touches app/src only:
`fe:clavia/clavia.css` places the failure's buttons bottom right, Close then Try again, inside this dialog
alone, lined up with the dialog's footer (22px from the right, 16px from the bottom), the card 10px under the title as the form is, and the dialog's title in the app's standard dialog title like every other modal (it alone was overridden). No backend change, and no book row changes here; a row saying where a failed send's buttons sit,
and that tracked changes refuse the send, is owed as book work.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-send-hands-the-documents-to-docusign | n/a | part-4-requests/legal-request/00-about.md | kept as written; a refused handoff's buttons now sit with the dialog's own; why: rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.failure-buttons-left, t.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-13.send-signature-failure-buttons
why: a refused handoff's Try again and Close sat at the card's bottom left; the code places them bottom right in this dialog, the book is kept
decisions: []
added: []
changed: []
removed: []
```
