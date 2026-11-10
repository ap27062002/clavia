---
id: hard-parts.slice.legal-request-signing-in-the-document-menu
kind: hard-parts
slice: slice.legal-request-signing-in-the-document-menu
change: chg.2026-11-10.signing-moves-to-the-document-row-and-menu
status: done
---

# Hard parts: slice.legal-request-signing-in-the-document-menu

## 1. Finders
| finder | source read | rows |
|---|---|---|
| book | screens/part-4-requests.md, legal-request/00-about.md (signing rules and questions), legal-comment/00-about.md, CHANGES.md | 3 |
| code | RequestPage.tsx, SignaturesTab.tsx, envelopeCard.ts, sendSignature.ts, intakeUrl.ts, clavia.css on origin/main c4a76838 | 4 |

## 2. Hard parts
| id | found by | what | becomes | status |
|---|---|---|---|---|
| hp.nothing-lost | code.1 | the tab held actions with no other place (Change signer, plain Void, Send again, certificate, signer status); removing it alone would lose them | the PM's answer; the doc-menu and doc-signing rows | kept |
| hp.warnings-she-did-not-name | code.2 | her answer names the bounce; the tab also had the DocuSign-edit, decline and expiry lines | kept on the row the same way (screen.request-page.doc-signing-warning), said in the decision | kept |
| hp.newest-envelope | book.1 | the tab showed every envelope; a row can show one | the newest carrying the document; older ones are in Activity | kept |
| hp.old-links | code.3 | ?tab=sign would fall back to Overview | an alias to Documents in readRequestUrl, with a test | kept |
| hp.tips-name-the-tab | code.4 | two disabled-item tips sent people to the tab | reworded to the document's ⋯ menu | kept |
| hp.dead-code | code.1 | the card, its CSS and its props become dead | SignaturesTab.tsx renamed SigningDialogs.tsx with only the dialogs and the Remind hook; card CSS removed | kept |

## 3. Prompts
| prompt | answer |
|---|---|
| stored data | does not apply: nothing stored changes |
| people part way | cases.md section 4 |
| permissions | the same circle as the tab (legal-request.r.the-assignee-and-legal-admins-send-and-manage) |
| scale | one pure function per document row; no new read |
