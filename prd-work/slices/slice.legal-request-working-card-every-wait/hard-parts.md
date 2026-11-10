---
id: hard-parts.slice.legal-request-working-card-every-wait
kind: hard-parts
slice: slice.legal-request-working-card-every-wait
change: chg.2026-11-11.legal-request-working-card-every-wait
status: done
---

# Hard parts: slice.legal-request-working-card-every-wait

## 1. Finders
| finder | source read | rows |
|---|---|---|
| book | legal-request/00-about.md, legal-document/add.md, lb-intake-create-request.md, canvas/open-request.md, screens/part-4-requests.md, pm:answers.md lines 371 to 374 | 3 |
| code | RequestPage.tsx, UploadVersionDialog.tsx, SendForSignatureDialog.tsx, ChatRequestArtifact.tsx, WorkingCard.tsx, workingSteps.ts, intakeActions.ts | 6 |
| prototype | src/working-card.js, src/modules-work.js, src/intake-ai.js | 2 |

## 2. Hard parts
| id | found by | what | becomes | status |
|---|---|---|---|---|
| hp.no-stuck-card | code.1 | a call that throws, or never reaches its last step, must not leave a step turning for ever | runWork never throws and always ends done or failed; tested in workingSteps.test.ts | kept |
| hp.card-outlives-its-screen | code.2 | the 0.4 s hold and the paced timers run after the screen can have gone | run state lives in the component; RequestPage's holds are cleared on unmount; RunCard clears its timers | kept |
| hp.retry-must-not-double-upload | code.3 | Try again after a refused Add must not upload the same file twice, or add a document already added | uploadVersion keeps the uploaded file for its retry and drops it when the dialog closes; addEach goes on from the file that failed | kept |
| hp.failure-off-screen | code.4 | Compare and a new document can run with the pane shut or on another version, where a red step would wait unseen | a failure not on show is the toast the wait had before: legal-request.k.working-card-off-screen | kept |
| hp.send-retry-is-a-message | book.1 | Try again on a send reaches real people; it must be the same send, and only after one that failed | Try again sends only what the card names, and nothing if the documents moved on; when DocuSign sent the envelope and Signing refused it, the card has no Try again (found by the decision review) | kept |
| hp.first-read-refused | code.5 | the summary may be refused, not failed: a person who may not read it must not get a red step | the card shows only while not refused; useRequestSummary answers refused apart from failed | kept |
| hp.build-has-no-failure | code.6 | the agent's reply says nothing of how far it got and has no failure of its own | paced steps, the last holds; no red step on this card: canvas.open-request.k.build-has-no-failure | kept |
| hp.upload-slow-line | prototype.1 | the prototype's line names scanned PDFs, and a request takes only .docx | the PM-approved line instead; said in the book and in questions.md | kept |
| hp.waits-not-built | prototype.2, book.2 | the prototype draws three waits the app does not have | ours: no-code-yet under legal-request.r.every-wait-shows-the-working-card; nothing built for them | kept |

## 3. Prompts
| prompt | answer |
|---|---|
| stored data | does not apply: the card stores nothing, and no call's input or output changes |
| people part way | cases.md section 4 |
| permissions | does not apply: each call keeps its own who_may, and the first read's refusal shows no card |
| scale | a pick of several files runs one at a time on one card, as the upload did before |
| messages to real people | Try again on a send: hp.send-retry-is-a-message |
