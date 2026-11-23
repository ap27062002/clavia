---
id: dec.2026-11-19.upload-off-while-the-card-is-hidden
kind: decision
title: While the card is hidden, Upload stays off and its tooltip says the upload still runs and a notice will say when it ends
status: agreed
skill_version: git:746d10f06 files:882d9a07
---

# While the card is hidden, Upload stays off and its tooltip says the upload still runs and a notice will say when it ends

## 1. Question
While a batch is processing, Upload is off for its uploader and its tooltip reads "Wait until your upload finishes, or cancel it." Once the card is hidden with its ×, Cancel is out of reach until the batch ends, and nothing on the list says a batch still runs. What does the off Upload say, and is there a way back to the card?

## 2. Choice

```decision
id: dec.2026-11-19.upload-off-while-the-card-is-hidden
slice: slice.legal-repository-import-upload-card-hides-and-notifies
question: While the card is hidden with its ×, what does the off Upload say, and is there a way back to the card?
options: [Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card | Upload stays off with today's tooltip | pressing the off Upload brings the hidden card back, with Cancel]
chosen: Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card
reason: the PM ruled that a hidden card stays hidden until the batch ends, which rules out bringing it back from Upload; today's tooltip tells the uploader to cancel, which they cannot do while the card is hidden, so the words must match what the × promised ("We'll notify once completed")
door: two-way
decided_by: make-decisions agent; step: recommended
date: 2026-11-19
answers: [q.legal-repository-import-upload-while-the-card-is-hidden]
cases: [legal-repository-import.add-from-device.k.upload-while-hidden, hp.upload-off-while-hidden]
changes: [legal-repository-import.add-from-device.r.a-second-upload-while-one-runs]
row_answer: keep
rule_text:
- legal-repository-import.add-from-device.r.a-second-upload-while-one-runs: **While** a batch is processing, **the system shall** turn Upload off for its uploader, for Upload Files, SharePoint and Google Drive alike, until the batch ends, so a second upload cannot start; Upload turns on again when the card reads "Processing completed" or Cancel stops the batch. While the card is hidden with its × (legal-repository-import.r.hiding-the-card), Upload's tooltip says an upload is still running and a notice will say when it ends, and Upload gives no way back to the card.
reference: pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends"
reference_option: Upload stays off and its tooltip says an upload is still running and a notice will say when it ends, with no way back to the card
door_tests:
- stored data: no, the pick changes the words of a tooltip; nothing is stored and no stored shape changes
- people part way: no, an uploader whose batch runs at release sees new tooltip words on the same off Upload; their batch, card and notice behave as the book says today
- deletes data: no, nothing is removed
- sends to real people: no, the tooltip is on the page; the notice it names is the in-app notice the book already has, and nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the tooltip names no file and no person
- permissions: no, Upload is off for the same person for the same time as the book says today; no new limit
may_change_if: uploaders ask to cancel a hidden batch before it ends; then a way back to the card (the third option) is reopened with the PM
```

## 3. Why

### 1. Restate the case
Trigger: Priya hides the card of her 14-file upload with its ×, then points at the off Upload on the Repository list. Actor: Priya, the uploader. Result: the tooltip she reads, and whether Upload brings the card back. Row: legal-repository-import.add-from-device.k.upload-while-hidden. Hard part: hp.upload-off-while-hidden.

### 2. Who is hurt, and how many
Every uploader who hides a running card and then looks at Upload: 1 person per batch, the uploader only. A batch of N files runs about 15 s a file (fe:data/repositoryImport.ts "export const SECONDS_PER_FILE = 15"), so a 240-file batch keeps Upload off for about 1 hour. Today's words tell them to cancel, which they cannot reach.

### 3. What the reference product does
The PM is the reference. pm:request-2026-11-18-repository-upload-together-and-notice.md "the card stays hidden until the batch ends", confirmed in the same file "Yes, I prefer this." for leaving and coming back. pm:request-2026-11-15-repository-upload-corner.md "Upload is off until the current one finishes." So Upload stays off, and nothing brings the hidden card back before the end: the third option goes against the PM's words. The PM gives no tooltip words for this case; the × tooltip the PM chose, "Close. We'll notify once completed", already promises a notice, and the first option repeats that promise. The PM's 18 Nov section 2 first said coming back "shows the card again, with Cancel", but the PM's answer the same day replaced it with "stays hidden until the batch ends".

### 4. What our code does today
Upload is off while a batch runs, with one tooltip whatever the card shows. On 19 Nov it read "Wait until your upload finishes, or cancel it."; Atlas LB-996 has since changed the shown card's words to fe:data/repositoryImport.ts "Another upload is in progress. Try again once it's done.". The book rule legal-repository-import.add-from-device.r.a-second-upload-while-one-runs (decided) keeps Upload off and names no tooltip. The × is not built yet (legal-repository-import.r.hiding-the-card).

### 5. Options
- Upload stays off, tooltip says an upload is still running and a notice will say when it ends, no way back: the words match what the × promised; Cancel stays out of reach until the end, as the PM accepted.
- Upload stays off with today's tooltip: tells the uploader to cancel, which they cannot reach; misleading.
- Pressing the off Upload brings the card back with Cancel: gives a way to cancel, but goes against "stays hidden until the batch ends", and makes an off button do something.

### 6. Cost to people part way through
An uploader whose batch runs when this ships: under the first option, the tooltip words change on their next hover; nothing else. Under the second, nothing changes. Under the third, a press on Upload would show their hidden card. No batch, file or notice changes under any option.

### 7. Data shape and undo
Nothing is stored under any option; it is the text of a tooltip and, for the third, a click handler. Going back is a code change with no loss. Two-way.

### 8. Law and privacy
n/a: a tooltip on the uploader's own page that names no file and no person.

### 9. Pick and why
The first option: it keeps the PM's "stays hidden until the batch ends" and stops telling the uploader to do what they cannot. Pre-mortem: it is 3 months later and uploaders still do not see the words, because a disabled button shows no tooltip in some browsers and cannot take keyboard focus. Guard: S5 builds the tooltip so it shows on hover over the off Upload and is announced to a screen reader (for example on a wrapper, or with aria-disabled), and the proof hovers it.

### 10. Proof that it works
Given Priya's upload of 14 files is processing and she has hidden its card with its ×, on the Repository list
When she points at the off Upload, then presses it
Then the tooltip says an upload is still running and a notice will say when it ends, it does not say to cancel, no upload menu opens, and the card stays hidden
