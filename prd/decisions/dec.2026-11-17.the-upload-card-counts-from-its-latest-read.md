---
id: dec.2026-11-17.the-upload-card-counts-from-its-latest-read
kind: decision
title: The upload card counts from its latest status read, so a file whose document was deleted drops out at the next read
status: agreed
skill_version: git:746d10f0 files:882d9a07
---

# The upload card counts from its latest status read, so a file whose document was deleted drops out at the next read

## 1. Question
Once each file is added as it passes, a document of a running batch can be deleted, and the delete erases its import a few seconds after the "<name> deleted." message goes. The card reads status while the batch runs, on open, after a reload and while a retry is unanswered. How do the card and Upload details count that file?

## 2. Choice

```decision
id: dec.2026-11-17.the-upload-card-counts-from-its-latest-read
slice: slice.legal-repository-import-upload-progress
question: How do the upload card and Upload details count a batch file whose document was deleted?
options: [Show the count from the latest status read, the file counts until its import is erased and drops out of N at the next read, and Undo before the erase keeps it | Keep the count read when the batch ended, whatever a later read finds | Count a deleted file as added, always]
chosen: Show the count from the latest status read, the file counts until its import is erased and drops out of N at the next read, and Undo before the erase keeps it
reason: it is what the code does, and a delete after the batch ends happens today: the card takes N from each status read, and the status counts the batch's import rows, which a made delete erases; one rule covers a delete before the end, a delete still held at the end, a reload and a retry
door: two-way
decided_by: make-decisions agent
date: 2026-11-17
answers: [q.legal-repository-import-a-deleted-file-in-the-count]
cases: [legal-repository-document.delete.k.deleted-batch-file-in-the-count, hp.a-batch-document-deleted-mid-run]
changes: []
keeps_today: the card reads status while the batch runs, on open, after a reload (fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload") and while a retry is unanswered, and takes N from each read; the status counts the batch's lines (Import v13 "List lines = mineAll.findAll { str(it.batch) == want }") and answers the person's newest card not yet closed ("else their newest card not yet closed"); a made delete erases the import (legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file). A delete after the batch ends happens today: the check shows the batch's documents at its end, the finished card stays until closed, and the delete erases the import with the document (Delete v11 importDel); a delete before the batch ends is reachable only once each file is added as it passes (Check v14 holds documents until the end)
row_answer: keep
reference: silent: how an upload card counts a file whose document was deleted
searched: [legal-repository-import.r.the-failed-files-summary-words, legal-repository-document.delete.r.when-the-delete-is-made, legal-repository-import.retry.r.the-summary-follows-the-retries]
read:
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:request-2026-11-15-repository-upload-corner.md
- pm:request-2026-11-13-repository-failed-files.md
reference_option: none
door_tests:
- stored data: no, nothing new is stored; the card reads the batch's import rows as today
- people part way: no, an uploader's card shows what the batch's rows say at each read; no file is added, lost or sent differently
- deletes data: no, the delete is a person's own; this pick only says what the card shows
- sends to real people: no, the card is on the uploader's screen; nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the count holds no personal data
- permissions: no, the same people may delete, undo, retry and upload
may_change_if: uploaders find N changing after a reload or a retry confusing; then keep the count read when the batch ended
```

## 3. Why

### 1. Restate the case
Trigger: a person deletes a document of a batch, and the uploader's card reads status again (while the batch runs, on open, after a reload, or while a file's own retry is unanswered). Result: the card's N and Upload details' counts. Row: legal-repository-document.delete.k.deleted-batch-file-in-the-count; hard part: hp.a-batch-document-deleted-mid-run. It takes the place of three draft decisions of this slice, never merged, that each covered one read and missed the others (review findings r1.05, r1.06, rv1.01).

### 2. Who is hurt, and how many
Only an uploader whose batch had a document deleted: their N drops by one at the next read after the erase.

### 3. What the reference product does
The PM is the reference, and is silent: none of pm:request-2026-11-17-repository-upload-one-by-one.md, pm:request-2026-11-15-repository-upload-corner.md and pm:request-2026-11-13-repository-failed-files.md names a delete of a batch's document.

### 4. What our code does today
A delete after the batch ends is reachable today: the check shows the batch's documents together at its end, the finished card stays until it is closed, and a person's delete erases the import with the document (be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json "importDel: (!clavia && imp.id) ? imp.id : 'none',"). Only a delete before the batch ends waits on the one-by-one build: today a batch's documents wait on no list until it ends (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true") (q.legal-repository-import-a-deleted-file-reachable-today). The card reads status while the batch runs, on open and after a reload (fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload"), and while a retry is unanswered (fe:clavia/repository/RepositoryUploads.tsx "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0 || b.pending.length > 0)"); the server answers the person's newest card (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "else their newest card not yet closed") and counts the batch's lines (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "List lines = mineAll.findAll { str(it.batch) == want }"). The delete erases the import on a schedule just after the Undo time (be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_11.json "at: now + (secs + 2) * 1000L"). When every file of a batch is deleted and erased, the server has 0 lines for it and answers done false (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "boolean done = n > 0 && !open"); after a reload it picks the person's newest batch that still has lines, so that card is skipped and an older unclosed card shows instead; on a live card the browser falls back to the number of files chosen (fe:data/repositoryImport.ts "const total = (status?.total ?? 0) + lost.length || n"; fe:clavia/repository/UploadCornerCard.tsx "cardTitle(b.status?.total || b.n"). The book says a finished card does not show again after a reload, which the code contradicts; that is open as q.legal-repository-import-where-a-not-added-line-is-held, and proofs 1, 2 and 5 rest on the code's reload return. The live UAT finished card reads the book's shape, "0 of 2 files added · 2 failed" (LB-906 browser tests, 2026-11-17).

### 5. Options
- Count from the latest read (today's code): the card agrees with the list at every read.
- Keep the count from the end: the card must remember N apart from what it reads.
- Count a deleted file as added: N never drops, but needs a record of an erased import.

### 6. Cost to people part way through
An uploader with a card open, or who reloads, sees N drop by one at the first read after the erase. The person who deleted keeps their message and Undo; Undo before the erase keeps the file in N.

### 7. Data shape and undo
Nothing is stored. Two-way.

### 8. Law and privacy
n/a: a count of files, no personal data.

### 9. Pick and why
Count from the latest read: it is today's code and one rule for every read. When every file of the batch was deleted and erased, the card keeps today's code: after a reload that card is skipped and the person's older unclosed card, if any, shows; a live card keeps the number of files chosen. Not counted as a separate case: the gap of about 2 seconds between the message going and the erase; a read in that gap still counts the file, and the next read drops it. A delete that stops part way (the import erased, the document coming back after its retries, pm:answers.md "the document comes back on the list") leaves the file out of N while its document is listed; that is the delete's own part-way rule and stays as it is. Pre-mortem: an uploader sees "All 5 files added" turn into "All 4 files added" after a reload and asks why; then keep the count read when the batch ended.

### 10. Proof that it works
Pass means the card reads exactly the words in Then; anything else fails. Proofs 1 to 3 run on today's code; proofs 4 and 5 need the build that adds each file as it passes.

Proof 1 (today), a delete after the end, then a reload:
Given Priya uploads 5 signed files and the batch ends with her card reading "All 5 files added"
When Lena, a Legal Admin, deletes one of the 5, her "<name> deleted." message goes with no Undo, 10 seconds pass, and Priya reloads the page
Then Priya's card, back after the reload, reads "All 4 files added"

Proof 2 (today), Undo before the erase:
Given the same finished upload, "All 5 files added"
When Lena deletes one of the 5, presses Undo before her message goes, and Priya reloads the page
Then the document is back in the list and Priya's card reads "All 5 files added"

Proof 3 (today), a file's own retry:
Given Priya's batch of 5 ended with "4 of 5 files added · 1 failed" (1 Could not be read), and Lena's delete of one of the 4 was erased after the end
When Priya opens Upload details, opens Could not be read, and clicks the retry icon on that file's own row (screen.repository-upload-details.retry-file, not the footer's Retry), and it passes
Then Priya's card reads "All 4 files added"

Proof 4 (needs the one-by-one build), a delete erased before the batch ends:
Given Priya uploads 5 signed files and 2 are added while 3 are still checked
When Lena deletes one of the 2, her message goes with no Undo, 10 seconds pass, and only then do the other 3 pass and the batch end
Then Priya's card reads "All 4 files added"

Proof 5 (needs the one-by-one build), a delete still held when the batch ends:
Given the same upload, and 4 are added while 1 is still checked
When Lena deletes one of the 4 and the 5th passes while her message still shows
Then Priya's card reads "All 5 files added" until its next read after the erase, and "All 4 files added" after Priya reloads 10 seconds after the message goes

Proof 6 (today), every file deleted:
Given Priya uploads 2 signed files and the batch ends with her card reading "All 2 files added", and she has no other unclosed card
When Lena deletes both, both messages go with no Undo, 10 seconds pass, and Priya reloads the page
Then no upload card shows in Priya's corner; if Priya had an older unclosed card, that card shows instead

Proofs 1, 2, 5 and 6 rest on the finished card coming back after a reload, which is open as q.legal-repository-import-where-a-not-added-line-is-held; if it is answered the book's way, those proofs change.
