---
slice: slice.legal-document-every-version-editable
round: 2
status: done
skill_version: git:none files:e3b0c442
---

# Case review, round 2: slice.legal-document-every-version-editable

Fresh reviewer. It answered no row and judged nothing. Round 1 is kept as review-cases-round-1.md.

## Header

- Rows in cases.md: 52. One-way rows: 14. Other rows: 38.
- Rows checked: 23 (14 one-way, 7 sampled, plus round 1's sampled rows 30 and 35 checked again under their old numbers).
- One-way rows checked: 14 of 14 (100%):
  legal-document.edit-in-place~legal-activity.l.request,
  legal-document.delete~legal-document.l.artifact,
  legal-document.open-in-editor~kind.legal-document-editor.google,
  legal-document.open-in-editor~kind.legal-document-editor.sharepoint,
  legal-comment.sync-comment~kind.legal-comment-origin.in-google,
  legal-comment.sync-comment~kind.legal-comment-origin.in-word,
  legal-document.add.k.any-caller-makes-a-doc (new in round 2),
  legal-document.add.k.doc-made-row-write-fails (two-way in round 1),
  legal-document.edit-in-place.k.approval-clear-on-every-save-path,
  legal-document.edit-in-place.k.word-edit-line-per-version,
  legal-document.download.k.reader-copies-read-the-row-doc,
  legal-document.download.k.what-left-is-recorded,
  legal-document.delete.k.erase-stops-part-way,
  legal-document.delete.k.run-contracts.
- Other rows, numbered 1 to 38 in file order from section 3 to section 7 (sections 4 and 6 hold none; section 5 rows are all one-way). Sampled every 5th:
  - 5: legal-document.save-version~legal-activity.l.request
  - 10: legal-document.accept-reject-change~legal-document.l.artifact
  - 15: legal-document.delete~legal-comment.l.document
  - 20: legal-comment.sync-comment~legal-comment.l.request
  - 25: legal-document.add.k.empty-file
  - 30: legal-document.open-in-editor.k.two-versions-open-at-once
  - 35: legal-document.reclaim-as-version.k.old-version-file-sync-fails
- Round 1's sample checked again: legal-document.edit-in-place.k.direct-call-to-another-version and legal-document.reclaim-as-version.k.envelope-before-refusal (renumbered 29 and 34, since one row became one-way and one row was added); legal-document.add.k.doc-made-row-write-fails is now one-way and checked above.
- Rows the decider changed since round 1, all checked: legal-document.edit-in-place~legal-activity.l.request, legal-document.open-in-editor~kind.legal-document-editor.sharepoint, legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.doc-made-row-write-fails, legal-document.edit-in-place.k.approval-clear-on-every-save-path, legal-document.edit-in-place.k.word-edit-line-per-version, legal-document.download.k.reader-copies-read-the-row-doc.
- Every code quote of the checked rows was found again in its file (be: 6ae5dd92…_25 twice, 6adf4d01…_0, 6aea050c…_1, 6add049c…_27 twice, 6add049f…_4, 6ae5ad4f…_12; findings.md twice). Every question a checked row names exists in the book with the door and status the row says (one-way ones answered by a dec.2026-11-10.* or dec.2026-11-11.* decision, or open and going to make-decisions: q.legal-document-restart-approval-on-tab-close, q.legal-document-add-who-may, and the three new questions of section 8).
- Round 1 findings: 6 of 6 fixed. New findings: 1 blocking (r2.01), 1 not blocking (r2.02).

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.edit-in-place.k.word-edit-line-per-version | wrong-fact | Round 1: the row cited dec.2026-11-11.one-edit-line-per-version for the Word line, against the decided one-per-document burst. Now: slice:cases.md "dec.2026-11-11.one-edit-line-per-version decides the page's edited line only"; answer unknown, door one-way, new question q.legal-document-word-edit-line-per-version (open, default keeps today). Matches book:prd/part-4-requests/legal-document/edit-in-place.md "with at most one "edited <title> in Word" Activity line per person per". | yes | fixed |
| r1.02 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | wrong-fact | Round 1: "so nothing is open" while the tab-close question was open, and the waiting-approval case was missing. Now the row names both: slice:cases.md "waits on q.legal-document-restart-approval-on-tab-close" and "when the version has an approval waiting instead"; the question is in its question cell, and book:prd/part-4-requests/legal-document/edit-in-place.md shows it one-way and open (rule legal-document.edit-in-place.r.restart-approval-after-a-closed-tab). | yes | fixed |
| r1.03 | legal-document.add.k.any-caller-makes-a-doc | should-be-unknown | Round 1: no row carried hp.add-makes-docs-for-any-caller. Now a row exists with answer unknown, door one-way: slice:cases.md "who may add is the open one-way question q.legal-document-add-who-may"; book:prd/part-4-requests/legal-document/add.md holds that question one-way and open. | yes | fixed |
| r1.04 | legal-document.add.k.doc-made-row-write-fails | wrong-door | Round 1: two-way though it leaves a doc no delete can reach. Now answer unknown, door one-way, new question: slice:cases.md "is a delete door that waits on q.legal-document-add-a-doc-left-when-the-version-write-fails". The question's options cover erase in the same run (after o.06), record for later delete, and keep today. Its brother, the stored file, is r2.01. | yes | fixed |
| r1.05 | legal-document.open-in-editor~kind.legal-document-editor.sharepoint | unclear | Round 1: the row did not say what happens to a file made from an older version stored before. Now: slice:cases.md "stays read only, so its words are refused with the reason, as today", citing legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version. A proof can test it. | no | fixed |
| r1.06 | legal-document.download.k.reader-copies-read-the-row-doc | unclear | Round 1: Compare, Clean Copy, What Changed and Word Comments were read as decided by the 11-11 decision alone. Now: slice:cases.md "for Compare it is legal-document.r.a-comparison-shows-each-version-as-it-stands-now; Clean Copy, What Changed and Word Comments follow the same words the page shows on that version". | no | fixed |
| r2.01 | legal-document.add~legal-document.l.request | wrong-door | outside sample. The brother of r1.04. Under the recommended option of the two-way q.legal-document-add-a-versions-editable-doc-cannot-be-made (o.02), which this row and legal-document.add~legal-activity.l.request run on, the uploaded file is kept and named by nothing: book:prd/part-4-requests/legal-document/add.md "nothing is added, the stored file is not named by any version". The slice's own hard part says no delete reaches it: slice:hard-parts.md "If the doc fails a stored file is left that no version names". Today the version is added, so the file is named and a document delete takes it (today.md o.02, t.41); after the change a file holding the contract's words outlives every delete, against dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy. q.legal-document-add-a-doc-left-when-the-version-write-fails covers only the doc, not this file, and the case decider's note 2 ("Nothing says what removes that file") was never carried to a row. Keeping data no delete can reach is a delete and privacy door: a row (or this one) must be one-way with a question to a person (erase the stored file in the same run, record it on the row for a later delete, or keep today), or the recommended option of o.02 must be changed so the file is not left. | yes | open |
| r2.02 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | unclear | The row says the editor "is asked to restart it when they leave that version". The book rule says the document: book:prd/part-4-requests/legal-document/edit-in-place.md "shall be asked to restart it when they leave the document". Given Ana typed into v2 (approval waiting), When she switches to v3 on the same page, Then the row says she is asked and the book says she is not yet. Use the book's words, or ask whether a version switch counts as leaving, so the proof tests one thing. | no | open |

## Rows checked that hold

- legal-document.edit-in-place~legal-activity.l.request: now covers only the page's line and the cleared-approval line; both decided (dec.2026-11-11.one-edit-line-per-version, dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody, both answered in add/edit-in-place.md by Sujal Aggarwal).
- legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way: cascade decided by dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy and dec.2026-11-11.a-delete-removes-each-versions-word-file; the book's delete rule keeps the re-runnable order ("so a run that stops part way can be run again and finishes the rest"); o.06 stays a fact to check first.
- The four step-kind rows: Google has no session today, so nobody is part way; the Word rows rest on q.legal-document-add-the-last-version-stored-before (answered, dec.2026-11-11.the-last-stored-version-keeps-its-live-doc) and q.every-version-editable-comments (answered A); be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes" found.
- legal-document.download.k.reader-copies-read-the-row-doc, legal-document.download.k.what-left-is-recorded, legal-document.delete.k.run-contracts: as in round 1, with the r1.06 fix.
- Sampled 5, 10, 15, 20, 25, 30, 35 hold. Row 10: book:prd/part-4-requests/legal-document/accept-reject-change.md "list and settle that version's own open changes and shall change no other version". Row 15: the delete rule still takes every thread before the row. Row 25: the empty file follows o.02's recommended option (nothing added, the person told why); the stored-file point is r2.01, not this row's answer. Row 30: be:…6add049cf14ba609d4f92000_27.json "?atRev={{ n_doc.outputs.objects[0].properties.editorFile.liveRev }}" found. Row 35: findings.md "every send of that document is refused" found; keeping today's refusal is the safe default and the rule a-session-on-any-version-refuses-the-send is decided.
- Round 1's rows 30 and 35 (direct-call-to-another-version, envelope-before-refusal) still hold; their quotes were found again.
