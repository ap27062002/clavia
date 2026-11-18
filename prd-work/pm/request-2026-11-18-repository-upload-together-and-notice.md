---
who: Hitansh Chandra
date: 2026-11-18
---

Hitansh Chandra's brief in chat, 18 Nov 2026, word for word (pasted, with "For this^, can you check what all is different from what's there currently in the PRD? And then we'll update accordingly. Als we have the latest designs here: https://claude.ai/artifact/GfeqU2oHL3dD9dk2T2Jesz#play-15dd8cd198dd"):

We're keeping files appearing all together at the end: each file is checked in the background, and the passed files show in the list together once the whole upload is done, as today. This replaces 'files are added one by one' from the 17 Nov brief."
- Hitansh Chandra's design review, 18 Nov (recorded in the LB-906 comment of 18 Nov and the design canvas v25): corner × with tooltip, shorter time-left line, Upload details layout, reason marks, top-right upload notice.

## 1. Change r.progress-is-one-card-per-batch
- Time left: replace "Less than a minute left · We'll notify you when it's done" / "About N min left · We'll notify you when it's done" with "Less than a minute left" / "About N min left".
- Add: while the batch runs, a round × on the card's top-right corner; its tooltip reads "Close. We'll notify once completed".
- Replace the note "'We'll notify you' is the card itself turning to 'Processing completed'; no other message is sent." with: "'We'll notify you' means the upload notice (r.the-upload-notice), or the card turning to 'Processing completed' when it is open on the list."

## 2. New rule r.hiding-the-card
When the uploader presses × on the card while the batch is processing, the system shall hide the card and carry on processing; the card stays hidden until the batch ends. Leaving the Repository and coming back while it still runs shows the card again, with Cancel.
Example: Priya uploads 14 files, presses × → the card goes, processing continues; Cancel is not pressed, nothing is cancelled.

## 3. Change r.the-card-shows-on-the-list-only
Add: unless the uploader hid it with × (r.hiding-the-card); then it stays hidden until the batch ends, when r.the-upload-notice applies.

## 4. New rule r.the-upload-notice
When a batch ends while the uploader is (a) on any page other than the Repository list, or (b) on the Repository list with the card hidden, the system shall show once, in the top-right corner, a notice with an upload mark reading "Upload process completed · Check status", where "status" is a link, plus ×.
- It stays until × or the link (no timer); once per batch.
- "status" opens the Repository list with the finished card (r.the-finished-card) showing; the notice closes.
- On the Repository list with the card open: no notice; the card itself turns to "Processing completed".
Examples:
- Priya starts an upload, goes to Intake; it ends → notice on Intake; "status" → Repository list with "Processing completed · 11 of 14 files added · 3 failed".
- Priya hides the card on the list; it ends → notice on the list; "status" → the finished card appears.
- Priya keeps the card open on the list; it ends → no notice.

## 5. Change r.the-failed-files-summary-words (Upload details)
- The dialog keeps one fixed height whatever its content; content that fits sits vertically centred; more content scrolls inside the dialog while the title and footer stay in place.
- While the batch runs, failure reasons come first, then the files still being checked under the label "Uploading · N files" (the label shows only when a failure reason sits above it).
- The files in process show the first five, then "View all N files", which opens the full list in place; "Show fewer" goes back to five. The choice holds until the dialog is closed.
- Subtitle while running: "N files upload in process", plus " · M failed" once any file has failed.
- Each reason heading carries a mark: "Not signed by all parties" → the Terminated mark (red); "Could not be read" → a warning mark (amber). Reasons stay folded by default, as today.
- Everything else stays (headings "<Reason> · n document(s) failed", retry icon only on Could not be read, footer Retry with the signing hint).

## 6. Reverse r.each-file-is-added-as-it-passes
Replace with (new id e.g. r.passed-files-are-added-together-at-the-end): each file is checked in the background; the files that pass are added to the list together when the batch ends; files added on retry follow the same rule.
- Update example x.fourteen-files-in-the-corner: "each file that passes joins the list as it does, a few at a time" → "the files that passed join the list together when the batch ends".
- Update every rule that points at r.each-file-is-added-as-it-passes (e.g. rule 1's examples list).

## 7. Change r.cancel-adds-nothing
Remove "take back every document the batch had already added (each file is added as it passes…)". Since nothing is added before the batch ends, Cancel stops the batch, closes the card and Upload details, checks no more files, keeps nothing, and shows "Upload cancelled. Nothing was added."

## 8. Decisions
- dec.2026-11-18.files-appear-together-at-the-end: supersedes dec.2026-11-17.upload-adds-files-one-by-one. Close Vinay's 3 open questions on LB-906 as no longer needed (files on hold at release: n/a; uploader id cleared: when the card closes or a footer Retry moves it, as today; Cancel on a used document: n/a).
- dec.2026-11-18.upload-card-hides-and-notifies: the corner ×, r.hiding-the-card, r.the-upload-notice and the new meaning of "We'll notify you".

## No change
r.the-finished-card (the empty ring on QA is a build bug against "with a tick"), r.upload-details-closes-only-by-close-or-retry, and the In process row rules.

## Answers in chat, 18 Nov 2026, word for word

Sections 2 and 3 disagreed on a card hidden with × when the uploader leaves and comes back while the batch runs. The question offered "Section 3 (change to "card shows on the list only"): a card hidden with × "stays hidden until the batch ends", and then the top-right notice appears." Answer:

Yes, I prefer this. If Priya went to intake without clicking x and then comes back, then it would have been remaining open. Also this is not just true for going to intake, going to any other page / tab on platform should show similar behaviour.

On when uploaded files show in the list ("Point 6"). Answer:

Yes correct, basically one at a time addition would happen in the backend in the similar way, but in the list view they would only be shown once whole processing is ending. While the process is on, you can see the in process up,oading ones in the show progress open modal, as designed.. I hope this is what even you have understood.

On "Retried files: they work the same way. They're added as they pass and show when their retry run ends." Answer:

They would be treated as a separate batch, the first processing should the add the ones already done.

On point 8: "also no need to merge anything around point 8". So Vinay's three questions on LB-906 are not written into the book.

The understanding confirmed with "Yes please go ahead", as it was put to him:
- Cancel still takes back the documents already added behind the scenes; the uploader sees "Upload cancelled. Nothing was added." and nothing ever shows in the list.
- A cancelled upload raises no notice. A footer Retry run gets the same corner card and ×, so the same notice rule applies.
- The first upload's passed files show in the list when it ends, never waiting for retries. A retry is a separate batch: its passed files show when that retry ends; a single file retried from its icon, as soon as it passes. Cancelling a retry takes back only the retried files.

## Repository owner when a Clavia document has no usable assignee, 17 Nov 2026, word for word

Asked: "No assignee, a name-only assignee, or a Non-legal assignee: the document gets no owner. Only Legal Admins are its Editors until a Legal Admin sets an owner." Answer:

Correct

## Where a Legal Admin sets an owner, 18 Nov 2026, word for word

Asked: "One open question: where a Legal Admin sets an owner on a document that has none. I recommended a "Make owner" item in the Share dialog, offering Legal team members only. Until it's answered, Legal Admins remain the only Editors of such a document." Answer:

Not needed
