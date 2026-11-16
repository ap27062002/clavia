---
id: chg.2026-11-14.docusign-send-page-returns
kind: change
title: The request page reads DocuSign when its send page returns, and only then
slice: slice.legal-request-docusign-send-page-returns
status: open
---

# The request page reads DocuSign when its send page returns, and only then

## 1. Why
LB-620. The handoff now opens DocuSign's send page, which returns its tab to the request page with
`event`. The page reads DocuSign once for a send, takes the three values out of the address,
opens DocuSign in a new tab opened at the click, before the handoff is awaited, so no browser blocks it
(the book leaves the tab to developers; Harshal Kotti chose the new tab on 2026-11-15, after a same-tab
round on #610), and re-reads our records every 45 seconds while an envelope is a draft or out.
LB-839: the page also re-reads our records when the backend's `legal_request_changed_<requestId>`
realtime message comes (once the messages have been quiet for 1.5 seconds); the 45-second read stays as
the fallback.
The fix touches `fe:clavia/intake/RequestPage.tsx`, `fe:clavia/intake/SendForSignatureDialog.tsx`
and `fe:clavia/intake/sendSignature.ts`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-send-hands-the-documents-to-docusign | changed | part-4-requests/legal-request/00-about.md | target text kept; the code follows it; why: rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.send-shows-late |

## 3. New and changed rows in full

```change
id: chg.2026-11-14.docusign-send-page-returns
why: a send from DocuSign showed late on the request page
decisions: []
added: []
changed: [legal-request.r.the-send-hands-the-documents-to-docusign]
removed: []
```

The rule keeps its book text.
