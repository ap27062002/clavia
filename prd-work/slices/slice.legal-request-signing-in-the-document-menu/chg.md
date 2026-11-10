---
id: chg.2026-11-10.signing-moves-to-the-document-row-and-menu
kind: change
title: The Signatures tab goes; a document's row and ⋯ menu carry its signing
slice: slice.legal-request-signing-in-the-document-menu
status: open
---

# The Signatures tab goes; a document's row and ⋯ menu carry its signing

## 1. Why
LB-540: pm:request-2026-11-10-lb-540-remove-signatures-tab.md "Remove signatures tab from the tab groups", and her answer on where its parts go, pm:answers.md "Each document's ⋯ menu, next to Remind signers:".

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| screen.request-page.tab-signatures | added (as gone) | screens/part-4-requests.md | the record of the tab that was; ?tab=sign opens Documents |
| screen.request-page.doc-menu-remind-signers | changed | screens/part-4-requests.md | no longer "the Signatures tab's Remind": the only Remind |
| screen.request-page.doc-menu-change-signer | added | screens/part-4-requests.md | Change signer…, picking the signer when more than one |
| screen.request-page.doc-menu-send-again | added | screens/part-4-requests.md | Send again, expired only |
| screen.request-page.doc-menu-download-certificate | added | screens/part-4-requests.md | Download certificate, signed only |
| screen.request-page.doc-menu-void-signature | added | screens/part-4-requests.md | Void signature request, with its reason |
| screen.request-page.doc-signing-chip | added | screens/part-4-requests.md | the row's chip and its signers on hover |
| screen.request-page.doc-signing-warning | added | screens/part-4-requests.md | the row's bounce, DocuSign-edit, decline and expiry lines |

## 3. New and changed rows in full

```change
id: chg.2026-11-10.signing-moves-to-the-document-row-and-menu
why: the PM's LB-540 request removes the Signatures tab and her answer puts its parts on the document row and menu
decisions: [dec.2026-11-10.signing-moves-to-the-document-row-and-menu]
added: [screen.request-page.tab-signatures, screen.request-page.doc-menu-change-signer, screen.request-page.doc-menu-send-again, screen.request-page.doc-menu-download-certificate, screen.request-page.doc-menu-void-signature, screen.request-page.doc-signing-chip, screen.request-page.doc-signing-warning]
changed: [screen.request-page.doc-menu-remind-signers]
removed: []
```
