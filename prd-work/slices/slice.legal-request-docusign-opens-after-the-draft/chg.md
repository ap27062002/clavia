---
id: chg.2026-11-12.docusign-opens-after-the-draft
kind: change
title: Open in DocuSign opens DocuSign only once the draft exists
slice: slice.legal-request-docusign-opens-after-the-draft
status: open
---

# Open in DocuSign opens DocuSign only once the draft exists

## 1. Why
QA of LB-616: a handoff that failed took the person to a blank tab and back before its error
showed. The person now stays on the request page with the working card while the draft is made;
DocuSign opens in a new tab only once the draft exists. A browser that refuses a tab opened that
late gets the toast with Open DocuSign, as before.
The fix touches `fe:clavia/intake/SendForSignatureDialog.tsx` and `fe:data/signing.ts`.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-send-hands-the-documents-to-docusign | changed | part-4-requests/legal-request/00-about.md | target text kept; the code follows it; why: rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.opens-a-tab-before-the-draft |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.docusign-opens-after-the-draft
why: a failed handoff took the person to a blank tab and back before its error showed
decisions: []
added: []
changed: [legal-request.r.the-send-hands-the-documents-to-docusign]
removed: []
```

The rule keeps its book text.
