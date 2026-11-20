---
id: dec.2026-11-19.an-error-while-the-card-is-hidden
kind: decision
title: While the card is hidden, a refused part brings it back with its reason, and a failed status read stays silent while the page keeps reading
status: agreed
skill_version: git:746d10f06 files:882d9a07
---

# While the card is hidden, a refused part brings it back with its reason, and a failed status read stays silent while the page keeps reading

## 1. Question
The card is the only place a failed status read or a refused later part of an upload shows its reason. Once the uploader hides the card with its ×, where do these show?

## 2. Choice

```decision
id: dec.2026-11-19.an-error-while-the-card-is-hidden
slice: slice.legal-repository-import-upload-card-hides-and-notifies
question: Once the uploader hides the card with its ×, where do a failed status read and a refused later part of the upload show?
options: [a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading | a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading, until reads have failed for 1 minute in a row, when the card comes back with the read error | both bring the hidden card back with the reason | neither shows until the batch ends and the notice comes]
chosen: a refused part brings the hidden card back with its reason, and a failed read stays silent while the page keeps reading, until reads have failed for 1 minute in a row, when the card comes back with the read error
reason: a part is one file of the choice, sent to the server by its own add-files call (the first accepted call starts the batch, later ones join it), and it is refused when that call answers with an error or fails (today's code, kept); a refused part means files the uploader chose were not taken, and the refusal may switch the card to another running upload so Cancel is one press away (Atlas LB-864); the uploader must see that now; a failed read changes nothing on the server and the page reads again every 3 seconds, so showing it would undo the × for a blip; but reads that keep failing (the server down, the sign-in expired) would leave the uploader with no card and no notice for good, so after 1 minute of failed reads in a row (20 reads) the card comes back with the read error (decisions-review rv1.01)
door: two-way
decided_by: make-decisions agent; step: recommended
date: 2026-11-19
answers: [q.legal-repository-import-an-error-while-the-card-is-hidden]
cases: [legal-repository-import.check.k.read-fails-while-hidden, hp.hidden-card-hides-read-errors]
changes: [legal-repository-import.r.hiding-the-card]
row_answer: keep
rule_text:
- legal-repository-import.r.hiding-the-card: **When** the uploader presses the × on the card while the batch is processing, **the system shall** hide the card and carry on processing, cancelling nothing; the card stays hidden until the batch ends, on the Repository list and after leaving it and coming back, and when the batch ends the upload notice shows (legal-repository-import.r.the-upload-notice) in place of the card. A choice of files is sent one file at a time, each file one part, and each part goes to the server in its own add-files call, made once that file is sent and the call before it has answered; the first call the server accepts starts the batch, and every later call joins it. A part is refused when its add-files call answers with an error or fails: that part's file is then Not added, with the reason "Could not be read". If a part, the first or a later one, is refused while the card is hidden, the card comes back showing the error words of that answer (the server's, or the platform's when the call fails), or "The files could not be added." when there are none; when the refusal names another upload of the uploader's that is running, the card switches to that upload. A status read that fails while the card is hidden shows nothing and the page keeps reading, until reads have failed for 1 minute in a row, when the card comes back showing the error words of that answer, or "The upload could not be read." when there are none.
reference: silent: what a hidden upload card does when a status read fails or a later part is refused
searched: [hidden card error, refused part, failed status read, legal-repository-import.r.hiding-the-card, could not be read]
read:
- pm:request-2026-11-18-repository-upload-together-and-notice.md
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:request-2026-11-15-repository-upload-corner.md
- pm:answers.md
reference_option: none
door_tests:
- stored data: no, the card's hidden state is page state; the pick changes when the page shows it, and nothing new is stored
- people part way: no, an uploader whose card is hidden at release gets the card back only if a later part is refused, which today would show on the card had it been open; their batch is not touched
- deletes data: no, nothing is removed; a refused part's files still show as not added in the finished card
- sends to real people: no, the card shows in the uploader's own page; nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the reason shown is the uploader's own refusal message, on their own card
- permissions: no, the same uploader sees the same card; no new limit
may_change_if: the PM reads "stays hidden until the batch ends" as covering errors too; then the third option holds and a refused part waits for the finished card
```

## 3. Why

### 1. Restate the case
Trigger: Priya hides the card of her 40-file upload, sent in parts; then either a later part is refused by the server, or one status read fails. Actor: Priya, the uploader. Result: where the reason shows. Row: legal-repository-import.check.k.read-fails-while-hidden. Hard part: hp.hidden-card-hides-read-errors.

### 2. Who is hurt, and how many
Only an uploader whose card is hidden when the error comes: 1 person per batch. A refused part loses up to its share of the chosen files (each part is SEND_PART = 1 file, fe:data/repositoryImport.ts "export const SEND_PART = 1"). A failed read touches no file; the next read 3 seconds later usually clears it. Count of refusals: unknown: count on the tenant.

### 3. What the reference product does
The PM is silent. I opened the three upload briefs and answers.md: pm:request-2026-11-18-repository-upload-together-and-notice.md says "the card stays hidden until the batch ends" and speaks of a batch that runs and ends, not of an error while hidden; pm:request-2026-11-17-repository-upload-one-by-one.md and pm:request-2026-11-15-repository-upload-corner.md describe the card's errors only while it shows; answers.md has no row on a hidden card. So no page covers an error while the card is hidden. The rule's "stays hidden until the batch ends" is read as the normal run; this pick adds one error case to it, and may_change_if says how to undo that if the PM reads it more widely.

### 4. What our code does today
A refused part is kept on the card: fe:clavia/repository/RepositoryUploads.tsx "if (!answer.busyBatch) return { ...b, error: answer.error }", and a busyBatch refusal switches the card to the other upload "so Cancel is one press away". A failed read: fe:clavia/repository/RepositoryUploads.tsx "a failed read stops nothing: the card says why". Both show only on the card: fe:clavia/repository/UploadCornerCard.tsx "const errors = [b.error, b.readError]". What a part is, today: a choice goes one file at a time, fe:data/repositoryImport.ts "export const SEND_PART = 1"; each add-files call waits for the one before, fe:data/repositoryImport.ts "adding = adding.then("; the first call the server accepts gives the batch, fe:data/repositoryImport.ts "if (answer.ok && answer.batch && !batch)", so a refused first part leaves the next part to start it. What refuses one: the add-files call answers with an error, or the call fails, fe:data/repositoryImport.ts "parseAddFiles, 'The files could not be added.'" and fe:data/repositoryImport.ts "error: failureMessage(failure, fallback)"; the reason shown is the error words of the answer (the server's, or the platform's from failureMessage when the call fails), else that fallback, fe:data/repository.ts "error: str(out.error).trim() || fallback". The refused part's file becomes Not added, fe:data/repositoryImport.ts "call makes every sent file of the part Not added", with fe:data/repositoryImport.ts "export const SEND_FAILED = 'Could not be read'". A failed read shows the server's words, else fe:data/repositoryImport.ts "parseStatus, 'The upload could not be read.'". The × is not built yet (legal-repository-import.r.hiding-the-card).

### 5. Options
- A refused part brings the card back with its reason; a failed read stays silent while the page keeps reading: the uploader learns at once that files were not taken; a passing network blip does not undo the ×.
- The same, until reads have failed for 1 minute in a row, when the card comes back with the read error: a blip stays silent, and a server that stays down still reaches the uploader.
- Both bring the card back: every failed read, even one that clears 3 seconds later, undoes the ×.
- Neither shows until the end: the PM's words read most literally; the refused part's files still show as not added in the finished card, but its reason and a busyBatch switch are never seen while it matters.

### 6. Cost to people part way through
An uploader whose card is hidden when this ships: under the first option, the card comes back only on a refused part; under the second, also after 1 minute of failed reads in a row; under the second, also on any failed read; under the third, nothing shows until the notice. No batch, import or file changes under any option.

### 7. Data shape and undo
Nothing is stored: the hidden state and the error are page state. Going back is a code change with no loss. Two-way.

### 8. Law and privacy
n/a: the uploader's own card in their own page shows their own refusal reason; no personal data moves.

### 9. Pick and why
The second option: S2's recommended option, plus a way out when reads keep failing. A refusal needs the uploader now, a passing read failure does not, and a read failure that lasts does. The first option alone failed the review (rv1.01): with the server down for an hour, no card and no notice would ever come. Pre-mortem: it is 3 months later and the card keeps popping back on a slow network. Guard: only failures in a row count, and any read that succeeds resets the count; 1 minute is 20 reads at the 3-second tick. The Upload tooltip still says the upload runs (dec.2026-11-19.upload-off-while-the-card-is-hidden).

### 10. Proof that it works
Given Priya's upload of 3 files is processing with its card hidden on the Repository list, and the test tenant refuses the add of the second part
When the refusal comes back
Then the card shows again with the refusal's error words, or "The files could not be added." when the server gives none, and the refused file is listed as Not added, Could not be read; and Given Priya's upload of 2 files with its card hidden while the first file is still being sent, and the test tenant refuses the first part's add-files, When the refusal comes back, Then the card shows again with the refusal's error words, the first file is listed as Not added, Could not be read, and the second file starts the batch; and Given a fresh hidden upload whose next status read fails once, When that read fails and the following read succeeds, Then the card stays hidden and the notice still shows when the batch ends; and Given a fresh hidden upload whose status reads all fail, When they have failed for 1 minute in a row, Then the card shows again with the read error
