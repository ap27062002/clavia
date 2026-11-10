---
id: tasks.legal-request-working-card-every-wait
kind: tasks
slice: slice.legal-request-working-card-every-wait
change: chg.2026-11-11.legal-request-working-card-every-wait
planned_by: lb-559 dev agent
status: draft
---

# Tasks: slice.legal-request-working-card-every-wait

## 1. Size
| measure | value | source |
|---|---|---|
| rows to cover | 7 | chg.md section 2 |
| build items | 7 | section 2 |
| layers | 1 | page (frontend only) |
| data moves | 0 | nothing stored changes |
| proofs | 0 | the book's examples and vitest are the check; the tester's steps in the PR cover the screens |

## 2. Tasks
| id | what | rows | side | entity | order |
|---|---|---|---|---|---|
| t.01 | Book: PM answers, one rule per wait, the Compare row | every row of chg.md section 2 | book | prd/, prd-work/pm/answers.md | 0 |
| t.02 | Shared run logic: step reached, fail, retry, slow line, dummy counts, runWork; RunCard | legal-request.r.every-wait-shows-the-working-card | frontend | app/src/clavia/shared/workingSteps.ts, WorkingCard.tsx, waitCards.ts | 1 |
| t.03 | Compare: red step with Try again, Still working, dummy counts | screen.request-page.compare-pending | frontend | app/src/clavia/intake/RequestPage.tsx, CompareWork.tsx, compareRun.ts | 2 |
| t.04 | Upload: their paper and a new document in the pane, a new version in its dialog | legal-document.add.r.an-upload-shows-the-working-card | frontend | RequestPage.tsx, UploadVersionDialog.tsx | 2 |
| t.05 | Send for signature, in its dialog | legal-request.r.a-send-shows-the-working-card | frontend | SendForSignatureDialog.tsx | 2 |
| t.06 | The first read, in the AI Summary block | legal-request.r.the-first-read-shows-the-working-card | frontend | ReadingCard.tsx, intakeActions.ts | 2 |
| t.07 | Build and Submit, on the card beside the chat | canvas.open-request.r.building-the-request-shows-the-working-card, obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card | frontend | ChatRequestArtifact.tsx | 2 |
| t.08 | Vitest for the step logic and each wait's step order | legal-request.r.every-wait-shows-the-working-card | test | workingSteps.test.ts, waitCards.test.ts, compareRun.test.ts, uploadVersion.test.ts | 3 |
| t.09 | Browser check on http://localhost:5202 (lead): each wait, a forced failure, the 8 s line | every row of chg.md section 2 | test | n/a | 4 |

## 3. Backend
None: no object, automation or agent changes, so nothing is linked to the solution.

## 4. Rows that need no build
| row | why |
|---|---|
| ask for an approval, counterparty lookup, standard NDA | ours: no-code-yet: the app has none of these waits |
