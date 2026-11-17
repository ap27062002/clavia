---
slice: slice.legal-repository-import-upload-progress
kind: questions
made_by: make-decisions
date: 2026-11-17
skill_version: git:746d10f0 files:882d9a07
---

# Questions for the person: slice.legal-repository-import-upload-progress

Three questions, all one-way. The first blocks how batches already running at release finish once each file is added as it passes; the second blocks how long the uploader's id is kept on their imports; the third blocks what Cancel does to a document someone used, which can happen only after that build. Today Cancel works and takes the batch back (today.md t.14). Until the PM answers, the backend tasks for these wait.

| batch | question | blocks | recommended | default if no answer |
|---|---|---|---|---|
| 1 | q.legal-repository-import-waiting-documents-at-release | legal-repository-import.check.k.waiting-documents-at-release | Keep the steps that finish a waiting batch in the build (show the batch's waiting documents together and set their imports Added when it ends, the stall check, and the waiting test in every list), so a batch running at release ends as before and no stored row is changed at release | wait |
| 1 | q.legal-repository-import-started-by-cleared-at-card-close | legal-repository-import.check.k.started-by-cleared-at-card-close | When the card closes, or a footer Retry moves the card, as the code does today; the id stays on the batch's imports for as long as the documents are kept unless the card is closed, and Close clears at most 1000 Added lines | wait |
| 1 | q.legal-repository-import-cancel-takes-back-a-used-document | legal-repository-document.delete.k.taken-back-by-cancel | Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back | wait |

## q.legal-repository-import-waiting-documents-at-release

```question
id: q.legal-repository-import-waiting-documents-at-release
slice: slice.legal-repository-import-upload-progress
cases: [legal-repository-import.check.k.waiting-documents-at-release, hp.waiting-documents-at-release]
ask: Today a file that passes is held: its document waits, on no list, until the whole batch has been checked, and then the batch's documents show together. Once each file is added as it passes, a batch still running at release is mixed: files checked before release hold waiting documents, files checked after are added at once. What happens to the waiting ones?
options: [Keep the steps that finish a waiting batch in the build (show the batch's waiting documents together and set their imports Added when it ends, the stall check, and the waiting test in every list), so a batch running at release ends as before and no stored row is changed at release | A one-off move at release clears waiting on every waiting document and sets its import Added, after the old-version check runs have finished, so they show at once | Release only when no batch is running, so no waiting document is left]
recommended: Keep the steps that finish a waiting batch in the build (show the batch's waiting documents together and set their imports Added when it ends, the stall check, and the waiting test in every list), so a batch running at release ends as before and no stored row is changed at release
default_if_no_answer: wait
reference: silent: what happens at release to documents an upload still holds as waiting
searched: [legal-repository-import.r.each-file-is-added-as-it-passes, waiting, release, pm:request-2026-11-17-repository-upload-one-by-one.md]
read:
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:request-2026-11-15-repository-upload-corner.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, the second option rewrites the waiting flag on stored documents in a one-off move
- people part way: yes, uploaders whose batch runs at release see its waiting files show at the end, or at once, depending on the pick; files checked after release show as they pass
- deletes data: no, nothing is removed
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: no, the same documents show to the same people
- permissions: no, who may see a document is unchanged
blocks: [legal-repository-import.check.k.waiting-documents-at-release]
who: PM (Hitansh Chandra)
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: the release that adds each file as it passes. Actors: uploaders whose batch is still running then. Result: what happens to the documents the old check wrote as waiting. Row: legal-repository-import.check.k.waiting-documents-at-release; hard part: hp.waiting-documents-at-release.

### 2. Who is hurt, and how many
Every uploader with a batch running at the release moment; a batch of 14 files runs several minutes, so a few uploads at most.

### 3. What the reference product does
The PM is the reference, and is silent: neither pm:request-2026-11-17-repository-upload-one-by-one.md nor pm:request-2026-11-15-repository-upload-corner.md names a release while a batch runs.

### 4. What our code does today
The one-file check writes a passed file's document as waiting (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true"), the list hides a waiting document for everyone (be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_12.json "if (isOn(d.waiting)) return true"), and when the batch ends the check shows its waiting documents together and sets their imports Added (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "Its batch's documents show together"); Import's stall branch does the same for a stuck batch. The book contradicts this today (prd-work/findings/part-6-vault.md F-2026-11-17-418302).

### 5. Options
- Keep the steps that finish a waiting batch: no stored row changes at release; the build must keep showing a batch's waiting documents together and setting their imports Added at its end, the stall branch, and the waiting test in every list. Constraint for S5. The stall branch is no full backstop: it shows waiting documents only when it also fails stuck files (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "reveal: !again && waits ? b : 'none'"), and the batch-end steps run with stepError CONTINUE, so a step that fails there leaves documents waiting.
- A one-off move at release: clears waiting and sets each import Added, after every old-version check run has finished, so nothing is half done; a stored change on every waiting row.
- Release only when no batch is running: nothing waits, but release timing depends on uploads.

### 6. Cost to people part way through
Under the first option, an uploader whose batch runs at release sees its documents at the end, as before; under the second, at once; under the third, nothing changes for them.

### 7. Data shape and undo
The second option rewrites stored rows and cannot be undone by a code change. One-way.

### 8. Law and privacy
n/a: no personal data moves; who may see a document is unchanged.

### 9. Pick and why
Recommended: keep the steps that finish a waiting batch; nothing stored changes at release. Pre-mortem: the build drops "Its batch's documents show together" (as the size check once planned), an old batch's passed imports stay In process, the card spins for good, and its documents never show.

### 10. Proof that it works
Given Priya uploads 3 signed files that all pass every check, and the first has passed (its document waiting) when the one-by-one build is released, while 2 are still checked
When the other 2 pass under the new build and the batch ends
Then before the batch ends the first document is in no one's list and its stored waiting field is unchanged by the release; the 2 later files show as they pass; when the batch ends all 3 show in her list and the card reads "All 3 files added"; under the one-off move instead, the first document would show at release, which fails this proof

## q.legal-repository-import-started-by-cleared-at-card-close

```question
id: q.legal-repository-import-started-by-cleared-at-card-close
slice: slice.legal-repository-import-upload-progress
cases: [legal-repository-import.check.k.started-by-cleared-at-card-close, hp.started-by-cleared-on-added]
ask: The card's owner check is startedBy, the uploader's id, which the book marks personal: every card action in the Import automation (the status read, a file's own retry, Cancel, Close, the footer's Retry and the one-upload-at-a-time gate) finds the caller's lines by it, and "newest card not yet closed" is stored only as startedBy. The book clears it the moment an import turns Added or Not added; the code clears it only when the card closes or a footer Retry moves the card. Once each file is added as it passes, when is startedBy cleared?
options: [When the card closes, or a footer Retry moves the card, as the code does today, the id stays on the batch's imports for as long as the documents are kept unless the card is closed, and Close clears at most 1000 Added lines; When the batch ends, and the finished card then finds its files by batch, this needs a new stored mark of a closed card and an owner check that is not startedBy, and without them the finished card is lost on reload, its retry and Close find no line, not-added lines stay for ever, and anyone with a batch id could read, retry or cancel it; The card reads a batch's lines by batch and startedBy is cleared the moment an import turns Added or Not added, as the book says, this needs the same new closed-card mark and owner check, and Cancel's lines would point at documents it already deleted; The moment the import turns Added, with the card still reading by startedBy, passed files leave the card mid-batch, every card action loses its owner check on those lines, and Cancel's lines point at deleted documents]
recommended: When the card closes, or a footer Retry moves the card, as the code does today, the id stays on the batch's imports for as long as the documents are kept unless the card is closed, and Close clears at most 1000 Added lines
default_if_no_answer: wait
reference: silent: how long an upload keeps the uploader's id on its imports
searched: [legal-repository-import.f.started-by, legal-repository-import.r.progress-is-one-card-per-batch, pm:request-2026-11-17-repository-upload-one-by-one.md]
read:
- pm:request-2026-11-17-repository-upload-one-by-one.md
- pm:request-2026-11-15-repository-upload-corner.md
reference_option: none
door: one-way
door_tests:
- stored data: yes, options 2 and 3 add a stored mark of a closed card
- people part way: yes, an uploader's open card keeps or loses its files depending on the pick
- deletes data: no, only a mark on the import is cleared
- sends to real people: no, nothing leaves the app
- money: no, nothing is charged
- law or privacy: yes, startedBy is personal; the recommended option keeps it as long as the batch's documents are kept unless the card is closed, the others shorten that
- permissions: yes, options 2 and 3 replace the owner check on every card action
blocks: [legal-repository-import.check.k.started-by-cleared-at-card-close]
who: PM (Hitansh Chandra)
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: a file of a batch passes and is added while the rest is checked. Actor: the uploader, whose card reads their lines by startedBy. Row: legal-repository-import.check.k.started-by-cleared-at-card-close; hard part: hp.started-by-cleared-on-added (review r1.07, r2.01).

### 2. Who is hurt, and how many
Every uploader: under the book's sentence their card loses each passed file mid-batch; under today's code an uploader who never closes a card keeps their id on its imports as long as the documents are kept (until a delete or the 7-year erase removes the import).

### 3. What the reference product does
The PM is the reference, and is silent on when the uploader's id is cleared.

### 4. What our code does today
startedBy is the owner check on every card action of the Import automation: the status read (n_bimp, be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "The batch's lines, the caller's own"), a file's own retry (n_rtImp), Cancel (n_cnImp), Close (n_ack, n_ackU), the footer's Retry (n_rtDrop, n_rtAck) and the one-upload gate (n_busy); "newest card not yet closed" is stored only as startedBy. Close clears it ("Who started its Added files is no longer kept", n_ackU) and so does the footer's Retry on the old card (n_rtAck), each for at most 1000 lines (page limit 1000), while the card reads up to 5000. A card not closed keeps the id until the import goes: a person's delete erases it (Delete v11), and the 7-year erase runs the same plan. The book's field rule says on Added (legal-repository-import.f.started-by), which is stale (prd-work/findings/part-6-vault.md F-2026-11-17-418303); and the book says a finished card does not come back after a reload, which is itself open (q.legal-repository-import-where-a-not-added-line-is-held).

### 5. Options
- Clear at card close (today's code): the card keeps every file until it closes; an unclosed card keeps the id as long as the documents are kept; Close clears at most 1000 Added lines, so a bigger batch's card comes back after a reload with the rest.
- Clear at batch end, card reads by batch afterwards: needs a new stored closed-card mark and an owner check that is not startedBy; without them the finished card is lost on reload, its retry and Close find no line, not-added lines stay for ever, and anyone with a batch id could read, retry or cancel it; and a retry after the end has no owner to check.
- Card reads by batch, clear on Added (the book's sentence): needs the same mark and owner check; Cancel's import lines then point at documents it already deleted.
- Clear on Added, card still reads by startedBy: passed files leave the card mid-batch, and Cancel's lines point at deleted documents.

### 6. Cost to people part way through
An uploader with a card open at release: under today's code nothing changes; under the batch options the card keeps its files through the batch field; under the last option their card loses passed files as they pass.

### 7. Data shape and undo
Options 2 and 3 add a stored closed-card mark and change the owner check on every card action; option 1 keeps today's shape. How long a personal mark is kept can be shortened later but not undone for marks already kept. One-way: stored data, permissions and privacy.

### 8. Law and privacy
GDPR, storage limitation (Art. 5(1)(e)): personal data is kept no longer than its purpose needs. startedBy is personal (legal-repository-import.f.started-by), and its purpose is finding the uploader's files for their card. The recommended option keeps it, on a card nobody closes, as long as the batch's documents are kept (until a delete or the 7-year erase); the batch options keep it only while the batch runs or a file is checked. The book has no duty id for imports (part-0-front/goals-duties-cost.md names none).

### 9. Pick and why
Recommended: today's code, as it keeps every card action's owner check and the card's count with no new stored mark; its cost is a personal id kept until the card is closed or the documents go, and Close clearing at most 1000 lines. Pre-mortem: a privacy review finds uploaders' ids on imports months old, from cards never closed; then add a closed-card mark and clear at batch end.

### 10. Proof that it works
Given the one-by-one build and the recommended option, Priya uploads 3 signed files
When the first passes and is added while 2 are still checked, and later all pass
Then her card counts 3 files throughout and reads "All 3 files added"; the imports still name Priya until she closes the card, and after she closes it none of the 3 names her (a batch of 1000 lines or fewer)

## q.legal-repository-import-cancel-takes-back-a-used-document

```question
id: q.legal-repository-import-cancel-takes-back-a-used-document
slice: slice.legal-repository-import-upload-progress
cases: [legal-repository-document.delete.k.taken-back-by-cancel, hp.cancel-takes-back-a-used-document, hp.cancel-finds-documents-by-batch]
ask: Today Cancel takes the batch back: it deletes the batch's files, documents and lines and says "Upload cancelled. Nothing was added.", and since those documents still wait on no list, nobody can have used one. Once each file is added as it passes, a document shows in the list, to its uploader and to every Legal Admin, before the batch ends; its owner or a Legal Admin may share it, correct a field on it or delete it before the uploader presses Cancel. What does Cancel then do with a document someone shared or corrected? And if a Legal Admin deleted one of the batch's documents and its "<name> deleted." message with Undo still shows when Cancel takes it back, may Undo bring it back?
options: [Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back; Take back only documents nobody shared or changed, keep the rest, and the card says "Upload cancelled. N documents were kept because they were shared or changed."; Keep every document already added, Cancel only stops the files not yet checked, and the card says "Upload cancelled. N files were added before it stopped."; Ask the uploader first: when a document of the batch was shared or changed, Cancel opens a dialog naming them, and the uploader chooses to take them back too or keep them; when kept, the card says "Upload cancelled. N shared or changed documents were kept."]
recommended: Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back
default_if_no_answer: wait
reference: pm:request-2026-11-17-repository-upload-one-by-one.md "Cancel also removes the documents this upload had already added."
reference_option: Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back
door: one-way
door_tests:
- stored data: no, the same document and import rows are used
- people part way: yes, a Viewer looking at the document, a person it was shared with, or a Legal Admin with Undo still showing, loses it when the uploader cancels
- deletes data: yes, the first option removes a document, any field a person corrected on it and any share
- sends to real people: no, nothing leaves the app; a downloaded copy stays on that person's computer
- money: no, nothing is charged
- law or privacy: no, the document leaves; nothing personal is copied
- permissions: yes, the uploader's Cancel removes a document that Legal Admin and its Viewers may see
blocks: [legal-repository-document.delete.k.taken-back-by-cancel]
who: PM (Hitansh Chandra)
batch: 1
status: open
answer: none
```

### 1. Restate the case
Trigger: the uploader presses Cancel while a batch runs. Actor: the uploader. Result: every document the batch already added is taken back (legal-repository-import.r.cancel-adds-nothing). Case row: legal-repository-document.delete.k.taken-back-by-cancel; hard part: hp.cancel-takes-back-a-used-document.

### 2. Who is hurt, and how many
Legal Admin and the document's Viewers (legal-repository-document.r.access-by-source-and-share), during the minutes a batch runs: one file took over 2 minutes in the LB-906 browser test, so a batch of 14 files is live for several minutes.

### 3. What the reference product does
The PM's brief, item 6, supports taking back every document the batch added: pm:request-2026-11-17-repository-upload-one-by-one.md "Cancel also removes the documents this upload had already added." It says nothing of a share, a corrected field, a history row or an Undo; those parts of the first option are ours, recommended, not the reference. 

### 4. What our code does today
Cancel finds a batch's documents by their batch field, which Check v14 sets only on a waiting document (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true"); the one-by-one build must keep setting it on every upload's document, or Cancel takes back nothing whatever the pick (hp.cancel-finds-documents-by-batch, a constraint for S5). A passed file's document waits, on no list, until its batch ends (be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true"), so nobody can use it before Cancel. Cancel works: the Import automation's cancel deletes the batch's files, documents and lines and answers "Upload cancelled. Nothing was added." (be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "{{ n_cnPlan.outputs.result.docIds }}"). A person's delete asks first and offers Undo while its message shows (legal-repository-document.delete.r.asks-first). The question applies once each file is added as it passes.

### 5. Options
- Take it back anyway: matches "Upload cancelled. Nothing was added."; a share, a corrected field or a deleted-with-Undo document is gone for good.
- Take back only untouched documents: nothing a person did is lost; the card reads "Upload cancelled. N documents were kept because they were shared or changed."
- Keep every added document: Cancel stops only the rest; the card reads "Upload cancelled. N files were added before it stopped."
- Ask the uploader first: like a person's delete, which asks first (legal-repository-document.delete.r.asks-first), and like the PM's answer for cancelling a request with live envelopes, pm:answers.md "ask first, then the cancel voids"; the uploader sees which documents were shared or changed and chooses; when they keep them the card reads "Upload cancelled. N shared or changed documents were kept."

### 6. Cost to people part way through
Three people may be part way through when the uploader cancels: Ben, a Legal Admin who shared the document or corrected a field; Lena, the person it was shared with, who has it open; and a Legal Admin whose "<name> deleted." message with Undo still shows.
- Take it back anyway: Ben's share and correction are gone; Lena's open document says "This document was deleted"; the Legal Admin's Undo brings nothing back.
- Take back only untouched documents: Ben's document stays with its share and correction; Lena keeps it; the Legal Admin's own delete goes on as theirs, and their Undo still works; the uploader's card says how many were kept.
- Keep every added document: all three keep what they have; the deleted one stays deleted unless Undo is pressed; the card says how many were added before it stopped.
- Ask the uploader first: the uploader sees a dialog naming the shared or changed documents; if they take them back, Ben, Lena and the Legal Admin get what the first option gives; if they keep them, what the third option gives for those documents, and the card says how many were kept.

### 7. Data shape and undo
No new field. The first option removes rows a person may have edited; that cannot be undone. One-way.

### 8. Law and privacy
n/a: no personal data is copied; a download already made stays with that person.

### 9. Pick and why
Recommended: take it back anyway, as #754's words "Nothing was added" say. Pre-mortem: a Legal Admin corrects the counterparty of a document mid-batch, the uploader cancels, and the correction is lost with no trace.

### 10. Proof that it works
Given Ana uploads 3 signed files and the first, "Orbit SOW", is added while 2 are still checked
When Ben, a Legal Admin and so an Editor, shares "Orbit SOW" with Lena and corrects its counterparty to "Orbit Ltd", and then Ana presses Cancel
Then under the recommended option the list shows no "Orbit SOW" for Ana, Ben or Lena, no further file of the batch is checked or added, and the card reads "Upload cancelled. Nothing was added."
