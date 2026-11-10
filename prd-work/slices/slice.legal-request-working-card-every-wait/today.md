---
slice: slice.legal-request-working-card-every-wait
kind: today
from: gaps
book: prd
as_built: same as book
inventory: prd-work/inventory.json
reader: today-reader-lb559b
made_at: 2026-11-11T02:30:00Z
status: draft
slice_kind: feature
---

# Today: every wait but Compare draws its own busy words, not the working card

Read on origin/main (f8cdcd4b, after PR #455). PR #455 built the shared working card
(`clavia/shared/WorkingCard.tsx`) and used it on Compare alone, with no Still working line, no Try
again and no counts. The PM's answers on LB-559 (2026-11-10, pm:answers.md lines 371 to 374) put it
on every wait. Before this slice the book had no rule for any of the other waits, so this is a
feature slice: the rows are written first (chg.md), and the code follows them.

## 1. The ask

| gap id | kind | book id | code does |
|---|---|---|---|
| rule-differs:legal-request.r.every-wait-shows-the-working-card | rule-differs | legal-request.r.every-wait-shows-the-working-card | only Compare used the working card |
| rule-differs:screen.request-page.compare-pending.fails-red-and-counts | rule-differs | screen.request-page.compare-pending | a failure took the card away with a toast; no Still working line; no clause or change count |
| rule-differs:legal-document.add.r.an-upload-shows-the-working-card | rule-differs | legal-document.add.r.an-upload-shows-the-working-card | Uploading… and Adding… on the controls, toasts on a failure |
| rule-differs:legal-request.r.a-send-shows-the-working-card | rule-differs | legal-request.r.a-send-shows-the-working-card | Sending… on the button, one footer line on a failure |
| rule-differs:legal-request.r.the-first-read-shows-the-working-card | rule-differs | legal-request.r.the-first-read-shows-the-working-card | no AI Summary block until the read answered, nothing on a failure |
| rule-differs:obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card | rule-differs | obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card | Submit went disabled; a failure was a toast |
| rule-differs:canvas.open-request.r.building-the-request-shows-the-working-card | rule-differs | canvas.open-request.r.building-the-request-shows-the-working-card | Your request takes shape here through the first answer |

## 2. Rows it touches
| id | page | role | why | claims |
|---|---|---|---|---|
| screen.request-page.compare-pending | screens/part-4-requests.md | changes | the Compare card's failure, slow line and counts | t.01 |
| legal-document.add | part-4-requests/legal-document/add.md | changes | a new rule for the upload's card | t.02, t.03 |
| legal-request.r.a-send-starts-two-places-on-any-open-request | part-4-requests/legal-request/00-about.md | reads | the send this card stands over; its rule is not changed | t.04 |
| legal-request.r.no-signing-order-and-all-signers-must-sign | part-4-requests/legal-request/00-about.md | reads | why the third step never says "first" | t.04 |
| legal-request.r.the-request-page-loads-the-request-first | part-4-requests/legal-request/00-about.md | reads | the page's own loaders, not changed | t.05 |
| obj-lb-request.lb-intake-create-request.r.the-conversation-submits-for-real | part-4-requests/obj-lb-request/lb-intake-create-request.md | reads | the Submit the card stands over | t.06 |
| canvas.open-request.r.an-empty-draft-says-the-request-takes-shape-here | part-1-chat/canvas/open-request.md | reads | the empty draft the build card stands in front of | t.07 |

## 3. Code read
| file | version read | highest on disk | read | what it does here |
|---|---|---|---|---|
| fe:clavia/shared/WorkingCard.tsx | n/a | n/a | yes | the card, and `usePacedStep` |
| fe:clavia/shared/workingSteps.ts | n/a | n/a | yes | step states, results and the paced step |
| fe:clavia/intake/CompareWork.tsx | n/a | n/a | yes | the Compare row and card |
| fe:clavia/intake/RequestPage.tsx | n/a | n/a | yes | runCompare, addTheirPaper, uploadVersion, the AI Summary block, the send dialog's caller |
| fe:clavia/intake/UploadVersionDialog.tsx | n/a | n/a | yes | the Upload v<n> dialog |
| fe:clavia/intake/SendForSignatureDialog.tsx | n/a | n/a | yes | the Send for signature dialog |
| fe:data/intakeActions.ts | n/a | n/a | yes | useRequestSummary, useCreateRequest, useIntakeUpload |
| fe:clavia/artifact/viewers/ChatRequestArtifact.tsx | n/a | n/a | yes | the card beside a Submit with AI chat |
| fe:clavia/assistant/assistantBridge.ts | n/a | n/a | yes | `busy` while the agent answers |
| proto:src/working-card.js | n/a | n/a | yes | runWorkingCard: hold, release, fail, Try again from the failed step |
| proto:src/modules-work.js | n/a | n/a | yes | the cards of Compare, upload, send, approvals and the first read |
| proto:src/intake-ai.js | n/a | n/a | yes | the cards of build, lookup, Submit and the standard NDA |

## 4. What the code does now
| id | claim | book id | source | agree |
|---|---|---|---|---|
| t.01 | Compare's card went the moment the call failed, with a toast; it had no slow line, and its last two steps carried no count. | screen.request-page.compare-pending | fe:clavia/intake/RequestPage.tsx "// done or failed: the pending row and the card never outlive the call" | no |
| t.02 | A new document's upload showed Uploading… then Adding… on the Upload a document control, and each failure was a toast. | legal-document.add.r.an-upload-shows-the-working-card | fe:clavia/intake/RequestPage.tsx "{upload.isUploading ? 'Uploading…' : addingDoc ? 'Adding…' : 'Upload a document'}" | no |
| t.03 | A new version's dialog said Uploading… on its button and stayed open on a failure, which was a toast. | legal-document.add.r.an-upload-shows-the-working-card | fe:clavia/intake/UploadVersionDialog.tsx "{busy ? 'Uploading…' : 'Upload'}" | no |
| t.04 | Send for signature said Sending… on its button, and a failure was one line in the footer. | legal-request.r.a-send-shows-the-working-card | fe:clavia/intake/SendForSignatureDialog.tsx "{sending ? 'Sending…' : sendLabel(picked.length)}" | no |
| t.05 | The AI Summary block was drawn only once the summary had an intro; a failed read showed nothing. | legal-request.r.the-first-read-shows-the-working-card | fe:clavia/intake/RequestPage.tsx "{summary?.intro && (" | no |
| t.06 | Submit on the chat's card went disabled while Create Request ran; a failure was a toast. | obj-lb-request.lb-intake-create-request.r.submit-with-ai-shows-the-working-card | fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "toast.error(failureMessage(e, 'The request was not submitted. Try again.'))" | no |
| t.07 | Before the first draft the chat's card said Your request takes shape here, whether or not Clavia was answering. | canvas.open-request.r.building-the-request-shows-the-working-card | fe:clavia/artifact/viewers/ChatRequestArtifact.tsx "if (!view || view.state === 'empty')" | no |
| t.08 | The app has no Ask for approval (only Restart the approval, LB-460), no counterparty lookup wait (the agent does it inside its reply) and no standard-NDA path. | legal-request.r.every-wait-shows-the-working-card | fe:clavia/intake/RequestPage.tsx "const answerRestart = async" | yes |

## 5. Hidden links

### Searched
| kind | how I searched | found |
|---|---|---|
| json | the card stores nothing; no call's input is changed | 0 |
| used-by | grep for WorkingCard, usePacedStep, CompareWorkCard, uploadThenClose, useRequestSummary in app/src | 3 |
| history | the card writes no history row | 0 |
| timer | usePacedStep's setTimeout; the dialogs' close | 2 |
| shared-code | WorkingCard, workingSteps; useRequestSummary's return | 2 |
| copy | nothing is copied | 0 |

### Found
| id | kind | from | to | stored at | what breaks | book id | source |
|---|---|---|---|---|---|---|---|
| h.01 | used-by | RequestPage | useRequestSummary | data/intakeActions.ts | a new `failed` and `refused` on the return; the only caller is the request page | legal-request.r.the-first-read-shows-the-working-card | fe:data/intakeActions.ts "export function useRequestSummary(id: string \| undefined): {" |
| h.02 | used-by | RequestPage | UploadVersionDialog's onUpload | UploadVersionDialog.tsx | the call now throws its reason instead of answering false, and says when the file is up | legal-document.add.r.an-upload-shows-the-working-card | fe:clavia/intake/UploadVersionDialog.tsx "export async function uploadThenClose(" |
| h.03 | timer | every card | the step on show | WorkingCard.tsx | a card's timers and the 0.4 s hold must stop with the screen | legal-request.r.every-wait-shows-the-working-card | fe:clavia/shared/WorkingCard.tsx "setTimeout(() => setNow(Date.now()), beatMs" |

## 6. Book and code disagree
| id | claim | book id | book says | code does | kind |
|---|---|---|---|---|---|
| d.01 | t.01 to t.07 | each rule of section 1 | the working card on the wait | the wait's own busy words | rule-differs |

## 7. Already true?
Answer: no
- Every wait but Compare draws its own busy words, and Compare's card has no failure state (t.01 to t.07).
- The three waits the app does not have are true already in the sense the book needs: nothing to draw (t.08).

## 8. Open points for decide-cases
| id | point | one-way door | claims |
|---|---|---|---|
| o.01 | The prototype's upload says Scanned PDFs take longer to read., and a request takes no PDF | no | t.02 |
| o.02 | A failure the card is not on screen for: red off screen, or the toast as before | no | t.01, t.02 |
