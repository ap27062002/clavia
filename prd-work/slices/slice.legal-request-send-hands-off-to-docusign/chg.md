---
id: chg.2026-11-12.send-hands-off-to-docusign
kind: change
title: The Send dialog picks documents alone and hands them to DocuSign's prepare page
slice: slice.legal-request-send-hands-off-to-docusign
status: open
---

# The Send dialog picks documents alone and hands them to DocuSign's prepare page

## 1. Why
LB-616. The book already holds the PM's handoff (#525): the dialog picks documents and versions
and asks for nobody, and the send hands them to DocuSign, which makes a draft envelope and opens its
prepare page, where the person names the signers, places the fields and sends. The code asked for
signers and sent the envelope itself.
The fix touches `fe:clavia/intake/SendForSignatureDialog.tsx`, `fe:clavia/intake/sendSignature.ts`,
`fe:clavia/intake/RequestPage.tsx` and `fe:data/signing.ts`. The backend's op handoff is live on QA
(uacode #60928).

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.the-send-dialog-picks-documents-alone | changed | part-4-requests/legal-request/00-about.md | target text kept; the code follows it; why: rule-differs:legal-request.r.the-send-dialog-picks-documents-alone.collects-signers |
| legal-request.r.the-send-hands-the-documents-to-docusign | changed | part-4-requests/legal-request/00-about.md | target text kept; the code follows it; why: rule-differs:legal-request.r.the-send-hands-the-documents-to-docusign.sends-itself |

## 3. New and changed rows in full

```change
id: chg.2026-11-12.send-hands-off-to-docusign
why: the Send dialog asked for signers and sent the envelope itself
decisions: []
added: []
changed: [legal-request.r.the-send-dialog-picks-documents-alone, legal-request.r.the-send-hands-the-documents-to-docusign]
removed: []
```

Both rules keep their book text. The screen row screen.request-page.send-signature-send changes its
words to the built button, Open in DocuSign.
