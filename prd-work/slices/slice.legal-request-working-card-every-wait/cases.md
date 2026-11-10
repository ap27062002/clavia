---
id: cases.legal-request-working-card-every-wait
kind: cases
slice: slice.legal-request-working-card-every-wait
change: chg.2026-11-11.legal-request-working-card-every-wait
status: draft
---

# Cases: slice.legal-request-working-card-every-wait

## 1. What changes
Only what the screen shows while a call runs, and what it offers when the call fails. No call's
input, output or stored data changes; no history row is written; nobody is messaged. Try again runs
the same call the person already ran, with the same input.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-document.add | legal-document | create | the upload's card (their paper, a new document, a new version) | yes |
| legal-document.legal-intake-signing | legal-document | domain | the send's card; its rules are on legal-request/00-about.md | yes |
| obj-lb-request.lb-intake-create-request | obj-lb-request | create | Submit with AI's card | yes |
| canvas.open-request | canvas | domain | the build card in front of the empty draft | yes |

Compare (screen.request-page.compare-pending) and the summary's first read (legal-request.r.the-first-read-shows-the-working-card) have no action page; their rows are on the screens index and the thing page.

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-document.add~legal-document.l.request | ripple | legal-document.l.request | keep | keep | the card shows the same Add; Try again after a refused Add sends the same file once more, which the action already takes | none | two-way | fe:clavia/intake/RequestPage.tsx "const added = await addDocument({ requestId: r.id, file: toLegalFile(f), whose: 'theirs' })" |
| legal-document.add~legal-activity.l.request | ripple | legal-activity.l.request | keep | keep | one Version line per version that goes in, as before; a failure writes none | none | two-way | fe:clavia/intake/RequestPage.tsx "added = await addDocument({ documentId: d.id, file: toLegalFile(f), whose, name: v.name \|\| undefined })" |

## 4. Part-way rows
None: a card lives only on the screen of the person who started the call. Someone part way through
a wait when this ships sees the old words until their call ends.

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
None: the card writes no history row, and every call it stands over writes what it wrote before.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-request.k.working-card-call-fails | other | every wait | red step with Try again | keep | the running step turns red with the reason; Try again runs the same call from that step | none | two-way | pm:answers.md "2> a red step with Try again" |
| legal-request.k.working-card-off-screen | other | Compare, a new document's upload | none | keep | a failure the card is not on screen for (pane shut, another version) is the toast the wait had before, so no failure is unseen and no red card waits off screen | none | two-way | fe:clavia/intake/RequestPage.tsx "if (compareShown.current && work) {" |
| legal-request.k.working-card-leaves-with-the-screen | other | every wait | none | keep | the card is state of the screen it stands on; leaving the page or the dialog takes it away, and the 0.4 s hold is a timer cleared on unmount | none | two-way | fe:clavia/intake/RequestPage.tsx "return () => live.forEach(clearTimeout)" |
| legal-document.add.k.many-files-one-fails | other | legal-document.add | none | keep | in a pick of several files a failure stops the run at that file; Try again goes on from it; Close ends the run, the files after it are not added, and a toast says how many | none | two-way | fe:clavia/intake/RequestPage.tsx "const addEach = async (results: UploadedFile[], from = 0, after?: WorkRun): Promise<void> => {" |
| legal-document.add.k.retry-reuses-the-upload | other | legal-document.add | none | keep | Try again after a refused Add adds the file already uploaded, not a second upload | none | two-way | fe:clavia/intake/RequestPage.tsx "let f = versionUploaded.current?.file === file ? versionUploaded.current.up : null" |
| legal-document.add.k.upload-slow-line | other | legal-document.add | none | keep | the prototype's line names scanned PDFs, which a request never takes; the upload says Compare's line, which the PM said yes to | none | two-way | proto:src/modules-work.js "slow: 'Scanned PDFs take longer to read.'," |
| legal-request.k.send-tried-again | other | legal-document.legal-intake-signing | none | keep | Try again sends the same documents to the same signers, or nothing if they moved on; the dialog cannot close mid-send | none | two-way | fe:clavia/intake/SendForSignatureDialog.tsx "if (block \|\| !samePicks(sentPicks.current, picked)) {" |
| legal-request.k.send-already-with-the-provider | other | legal-document.legal-intake-signing | none | block | DocuSign sent the envelope and Signing refused it: no Try again, as it would reach real people twice. Safest reading until the PM decides | f.working-card-send-already-with-the-provider | one-way | fe:data/signing.ts "export class EnvelopeAlreadyOut extends Error {}" |
| screen.request-page.compare-pending.k.dummy-counts | other | screen.request-page.compare-pending | dummy counts | keep | the clause and change counts are dummies, the same for the same two versions; the PM chose them over no counts | none | two-way | pm:answers.md "3> dummy for all" |
| canvas.open-request.k.build-has-no-failure | other | canvas.open-request | none | keep | the agent's reply gives the app no failure of its own; the chat shows its error, and the canvas goes back to the empty draft | none | two-way | fe:clavia/assistant/assistantBridge.ts "/** true while the agent is answering */" |
| legal-request.k.waits-not-built | other | ask for approval, counterparty lookup, standard NDA | ours: no-code-yet | n/a | the app has none of the three waits, so there is no card to draw; each gets its card when it is built | none | two-way | fe:clavia/intake/RequestPage.tsx "const answerRestart = async" |
