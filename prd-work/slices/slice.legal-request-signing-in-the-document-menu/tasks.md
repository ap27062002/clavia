---
id: tasks.legal-request-signing-in-the-document-menu
kind: tasks
slice: slice.legal-request-signing-in-the-document-menu
change: chg.2026-11-10.signing-moves-to-the-document-row-and-menu
planned_by: lb-540 dev agent
status: draft
---

# Tasks: slice.legal-request-signing-in-the-document-menu

## 1. Size
| measure | value | source |
|---|---|---|
| rows to cover | 8 | chg.md |
| build items | 4 | section 2 |
| layers | 1 | page (frontend only) |
| data moves | 0 | nothing stored changes |
| proofs | 0 | the book has no proofs.md rows for these screens; vitest covers the pure rules, the tester's steps in the PR are the check |

## 2. Tasks
| id | what | rows | side | entity | order |
|---|---|---|---|---|---|
| t.01 | Book: request file, answer row, answered question, decision, screen rows, legal-comment tab list, signing-surface note, CHANGES.md | all of chg.md | book | prd/, prd-work/pm/ | 0 |
| t.02 | Pure rules: `envelopeForDoc`, `docSigning` (chip, signers, warnings), `docSigningMenu` (who-may per state); `readRequestUrl` aliases; vitest | screen.request-page.doc-signing-chip, screen.request-page.doc-signing-warning, the doc-menu rows, screen.request-page.tab-signatures | frontend | envelopeCard.ts, intakeUrl.ts | 1 |
| t.03 | RequestPage: remove the tab, ?tab=sign → Documents, chip and warnings on DocRow, the four menu items, Void and Change signer dialogs; SignaturesTab.tsx → SigningDialogs.tsx (dialogs + Remind hook, Change signer picks the signer); drop the card CSS; reword the two tips | same | frontend | RequestPage.tsx, SigningDialogs.tsx, Tip.tsx, clavia.css, sendSignature.ts | 2 |
| t.04 | Browser check on http://localhost:5201 (lead): out, signed, expired, bounced, no envelope, not allowed, ?tab=sign | all | test | n/a | 3 |

## 3. Backend
None: the same automations are called the same way; nothing is linked to the solution.

## 4. Rows that need no build
| row | why |
|---|---|
| screen.request-page.doc-menu-remind-signers | built by LB-521; only its words change |
