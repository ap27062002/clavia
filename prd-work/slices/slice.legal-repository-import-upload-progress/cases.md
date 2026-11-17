---
id: cases.legal-repository-import-upload-progress
kind: cases
slice: slice.legal-repository-import-upload-progress
change: chg.2026-11-17.legal-repository-import-upload-progress
status: draft
skill_version: git:746d10f0 files:882d9a07
---

# Cases: slice.legal-repository-import-upload-progress

## 1. What changes
build the rows chg.2026-11-17.repository-upload-one-by-one put in the book; t.13 and t.14 are not built yet

Fresh case review: rounds 1 to 3 ran (review-cases-round-1.md, review-cases-round-2.md, review-cases.md). The slice came back from the size check (tasks-review.md, goes_to decide-cases): cases were re-read against Import v13, Check v14, List v12 and Delete v11. Fresh review rounds 1 to 3 followed after the send-back (review-cases-round-1.md, review-cases-round-2.md, review-cases.md); round 3 was the last, and its open blocking findings are questions now: r3.01 is q.legal-repository-import-started-by-cleared-at-card-close, r2.02 is q.legal-repository-import-a-deleted-file-reachable-today.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| legal-repository-document.delete | legal-repository-document | delete | its page points at legal-repository-import.r.a-file-in-process-shows-in-no-row | yes |
| legal-repository-import.retry | legal-repository-import | domain | chg names legal-repository-import.retry.r.retry-all | yes |
| legal-repository-import.check | legal-repository-import | domain | added by the decider: adding each file as it passes changes what the check writes (today a waiting document, legal-repository-import.r.each-file-is-added-as-it-passes), so batches running at release reach it (size check f.5) | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-import.l.document | ripple | legal-repository-import.l.document | cascade | cascade | the cascade itself is unchanged: a person's delete takes the document's import with it when the delete is made, a few seconds after the "<name> deleted." message goes (legal-repository-document.delete.r.when-the-delete-is-made). Once each file is added as it passes, a document of a running batch can be deleted, and how the upload card counts it is legal-repository-document.delete.k.deleted-batch-file-in-the-count; the take-back by Cancel is legal-repository-document.delete.k.taken-back-by-cancel | none | two-way | see legal-repository-document.delete~legal-repository-import.l.document |
| legal-repository-import.retry~legal-repository-import.l.started-by | ripple | legal-repository-import.l.started-by | keep | keep | the footer's Retry still sends the uploader's own files, named as theirs, and moves the card to a new batch; on the old card's Added lines it clears startedBy (Import v13's n_rtAck: "Retry all closed the old card: its added lines no longer name the person"); only its words and when it is off change (legal-repository-import.retry.r.retry-all). When startedBy is cleared otherwise is q.legal-repository-import-started-by-cleared-at-card-close | none | two-way | see legal-repository-import.retry~legal-repository-import.l.started-by |
| legal-repository-import.check~legal-repository-import.l.document | ripple | legal-repository-import.l.document | keep | keep | the check still points the import at the document the add made; adding each file as it passes changes when the document shows, not the link; the waiting documents of batches running at release are legal-repository-import.check.k.waiting-documents-at-release | none | two-way | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" |

## 4. Part-way rows
None: the book has no reach row for an upload part way through, so list_rows.py lists none. People part way through are real here: batches running at release hold waiting documents. That case is the `other` row legal-repository-import.check.k.waiting-documents-at-release in section 7 (hp.waiting-documents-at-release).

## 5. Step kind rows
None: no touched action edits a list of kinds that has an outside effect.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete~legal-repository-document.history.none | history | legal-repository-document.history.none | copies nothing; personal none | keep | a person's delete writes no history, as before; what a take-back by Cancel leaves waits on q.legal-repository-import-cancel-takes-back-a-used-document | none | two-way | see legal-repository-import.r.a-file-in-process-shows-in-no-row |
| legal-repository-import.retry~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | the footer's Retry writes no history row, as before | none | two-way | see legal-repository-import.retry.r.retry-all |
| legal-repository-import.check~legal-repository-import.history.none | history | legal-repository-import.history.none | copies nothing; personal none | keep | the check writes no history row, as before; showing a document as it passes writes none either | none | two-way | see legal-repository-import.r.each-file-is-added-as-it-passes |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| legal-repository-document.delete.k.taken-back-by-cancel | other | legal-repository-import.r.cancel-adds-nothing | Cancel takes back every document the batch already added; silent on a document that was shared, edited or deleted with Undo meanwhile, and on its history | unknown | hp.cancel-takes-back-a-used-document. Reachable only once each file is added as it passes: today Cancel deletes the batch's documents while they still wait, on no list (today.md t.14). Cancel finds a batch's documents by their batch field, which Check v14 sets only on a waiting document, so the one-by-one build must keep setting it on every upload's document (hp.cancel-finds-documents-by-batch) | q.legal-repository-import-cancel-takes-back-a-used-document | one-way | see legal-repository-import.r.cancel-adds-nothing |
| legal-repository-import.check.k.waiting-documents-at-release | other | legal-repository-import.r.each-file-is-added-as-it-passes | silent on batches already running when it is built; and the book contradicts the code today: 00-about says an import part way through stores no document id, and check.md section 1 still says the add starts when the batch ends (hp.stale-book-sentences-on-waiting) | unknown | size check f.5 and review r1.01: today the check writes a passed file's document as waiting, on no list, until its batch ends; a batch running at release is mixed (files checked before it hold waiting documents, files checked after are added at once). Keeping old batches working needs the build to keep the steps that finish a waiting batch: Check's "Its batch's documents show together" and "Their imports: Added", Import's stall branch, and the waiting test in every heldFor. The stall branch is no full backstop: it shows waiting documents only when it also fails stuck files (Import v13 "reveal: !again && waits ? b : 'none'"), and the batch-end steps run with stepError CONTINUE, so a failed step there leaves documents waiting | q.legal-repository-import-waiting-documents-at-release | one-way | be:entities/WORKFLOW_DEFINITION/6af6f0ea2b51f02afcc91098_14.json "doc.batch = str(imp.batch); doc.waiting = true" |
| legal-repository-document.delete.k.deleted-batch-file-in-the-count | other | legal-repository-import.r.the-failed-files-summary-words | silent on how the card counts a deleted file; and the book's reload paragraph says a finished card does not show again after a reload, which the code contradicts (it is open as q.legal-repository-import-where-a-not-added-line-is-held) | keep | hp.a-batch-document-deleted-mid-run: the card shows the count from its latest status read, which happens while the batch runs, on open, after a reload and while a retry is unanswered; a made delete erases the import with the document, so the file drops out of N at the next read. A delete after the batch ends happens today: the check shows the batch's documents at its end, the finished card stays until closed, and a reload or a file's own retry re-reads and drops the file. A delete before the batch ends is reachable only once each file is added as it passes (today.md t.13); then the count follows dec.2026-11-17.the-upload-card-counts-from-its-latest-read. The reload proofs rest on the code's reload return; if q.legal-repository-import-where-a-not-added-line-is-held is answered the book's way, they change (review r3.02). Which deletes are reachable today is q.legal-repository-import-a-deleted-file-reachable-today. Decided: dec.2026-11-17.a-deleted-batch-file-is-reachable-today. | q.legal-repository-import-a-deleted-file-in-the-count; q.legal-repository-import-a-deleted-file-reachable-today | two-way | fe:clavia/repository/RepositoryUploads.tsx "on open, and again after a reload" |
| legal-repository-import.check.k.started-by-cleared-at-card-close | other | legal-repository-import.f.started-by | the field rule clears startedBy "the moment the import turns Added or Not added"; startedBy is marked personal | unknown | review r1.07 and r2.01: the card reads a person's lines by startedBy; the code clears it only when the card closes or a footer Retry moves the card, so an unclosed card keeps the uploader's id on its imports with no time limit (it comes back on every reload). Once each file is added as it passes, a build that follows the book's sentence takes each passed file off the card mid-batch (hp.started-by-cleared-on-added). How long a personal field is kept is a privacy door: a person decides | q.legal-repository-import-started-by-cleared-at-card-close | one-way | be:entities/WORKFLOW_DEFINITION/6af6f0e9f3a78544d06d173a_13.json "Retry all closed the old card: its added lines no longer name the person" |

## 8. Questions

```question
id: q.legal-repository-import-waiting-documents-at-release
ask: Today a file that passes is held: its document waits, on no list, until the whole batch has been checked, and then the batch's documents show together. Once each file is added as it passes, a batch still running at release is mixed: files checked before release hold waiting documents, files checked after are added at once. What happens to the waiting ones?
options: Keep the steps that finish a waiting batch in the build (show the batch's waiting documents together and set their imports Added when it ends, the stall check, and the waiting test in every list), so a batch running at release ends as before and no stored row is changed at release (recommended) | A one-off move at release clears waiting on every waiting document and sets its import Added, after the old-version check runs have finished, so they show at once | Release only when no batch is running, so no waiting document is left
recommended: Keep the steps that finish a waiting batch in the build (show the batch's waiting documents together and set their imports Added when it ends, the stall check, and the waiting test in every list), so a batch running at release ends as before and no stored row is changed at release
default_if_no_answer: wait
door: one-way
who: PM (Hitansh Chandra)
blocks: [legal-repository-import.check.k.waiting-documents-at-release]
status: open
```

```question
id: q.legal-repository-import-cancel-takes-back-a-used-document
ask: Today Cancel takes the batch back: it deletes the batch's files, documents and lines and says "Upload cancelled. Nothing was added.", and since those documents still wait on no list, nobody can have used one. Once each file is added as it passes, a document shows in the list, to its uploader and to every Legal Admin, before the batch ends; its owner or a Legal Admin may share it, correct a field on it or delete it before the uploader presses Cancel. What does Cancel then do with a document someone shared or corrected? And if a Legal Admin deleted one of the batch's documents and its "<name> deleted." message with Undo still shows when Cancel takes it back, may Undo bring it back?
options: Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back (recommended) | Take back only documents nobody shared or changed; keep the rest and the card says "Upload cancelled. N documents were kept because they were shared or changed." | Keep every document already added; Cancel only stops the files not yet checked, and the card says "Upload cancelled. N files were added before it stopped." | Ask the uploader first: when a document of the batch was shared or changed, Cancel opens a dialog naming them, and the uploader chooses to take them back too or keep them; when kept, the card says "Upload cancelled. N shared or changed documents were kept."
recommended: Take it back anyway, the same as an untouched one, with no history of it, and Undo after it brings nothing back
default_if_no_answer: wait
door: one-way
who: PM (Hitansh Chandra)
blocks: [legal-repository-document.delete.k.taken-back-by-cancel]
status: open
```

```question
id: q.legal-repository-import-a-deleted-file-in-the-count
ask: Once each file is added as it passes, a document of a running batch can be deleted, and the delete erases its import a few seconds after the "<name> deleted." message goes. The card reads status while the batch runs, on open, after a reload and while a retry is unanswered. How do the card and Upload details count that file?
options: Show the count from the latest status read: the file counts until its import is erased and drops out of N at the next read; Undo before the erase keeps it (recommended) | Keep the count read when the batch ended, whatever a later read finds | Count a deleted file as added, always
recommended: Show the count from the latest status read: the file counts until its import is erased and drops out of N at the next read; Undo before the erase keeps it
default_if_no_answer: Show the count from the latest status read: the file counts until its import is erased and drops out of N at the next read; Undo before the erase keeps it
door: two-way
who: make-decisions agent
blocks: [legal-repository-document.delete.k.deleted-batch-file-in-the-count]
status: answered
answer: Show the count from the latest status read, the file counts until its import is erased and drops out of N at the next read, and Undo before the erase keeps it (dec.2026-11-17.the-upload-card-counts-from-its-latest-read)
```

```question
id: q.legal-repository-import-started-by-cleared-at-card-close
ask: The card's owner check is startedBy, the uploader's id, which the book marks personal: every card action in the Import automation (the status read, a file's own retry, Cancel, Close, the footer's Retry and the one-upload-at-a-time gate) finds the caller's lines by it, and "newest card not yet closed" is stored only as startedBy. The book clears it the moment an import turns Added or Not added; the code clears it only when the card closes or a footer Retry moves the card. Once each file is added as it passes, when is startedBy cleared?
options: When the card closes, or a footer Retry moves the card, as the code does today; the id stays on the batch's imports for as long as the documents are kept unless the card is closed, and Close clears at most 1000 Added lines (recommended) | When the batch ends, and the finished card then finds its files by batch; this needs a new stored mark of a closed card and an owner check that is not startedBy, and without them the finished card is lost on reload, its retry and Close find no line, not-added lines stay for ever, and anyone with a batch id could read, retry or cancel it | The card reads a batch's lines by batch and startedBy is cleared the moment an import turns Added or Not added, as the book says; this needs the same new closed-card mark and owner check, and Cancel's lines would point at documents it already deleted | The moment the import turns Added, with the card still reading by startedBy; passed files leave the card mid-batch, every card action loses its owner check on those lines, and Cancel's lines point at deleted documents
recommended: When the card closes, or a footer Retry moves the card, as the code does today; the id stays on the batch's imports for as long as the documents are kept unless the card is closed, and Close clears at most 1000 Added lines
default_if_no_answer: wait
door: one-way
who: PM (Hitansh Chandra)
blocks: [legal-repository-import.check.k.started-by-cleared-at-card-close]
status: open
```

```question
id: q.legal-repository-import-a-deleted-file-reachable-today
ask: dec.2026-11-17.the-upload-card-counts-from-its-latest-read section 4 says a batch's deleted document is reachable only after the one-by-one build; its keeps_today, the row's reason and proofs 1 to 3 say a delete after the batch ends happens today. Which does the decision say?
options: Reachable today after the batch ends; only a delete before the end waits on the one-by-one build (recommended) | Reachable only after the one-by-one build
recommended: Reachable today after the batch ends; only a delete before the end waits on the one-by-one build
default_if_no_answer: Reachable today after the batch ends; only a delete before the end waits on the one-by-one build
door: two-way
who: make-decisions agent
blocks: [legal-repository-document.delete.k.deleted-batch-file-in-the-count]
status: answered
answer: Reachable today after the batch ends, and only a delete before the end waits on the one-by-one build (dec.2026-11-17.a-deleted-batch-file-is-reachable-today)
```
