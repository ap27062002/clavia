---
slice: slice.legal-document-every-version-editable
round: 3
status: done
skill_version: git:none files:e3b0c442
---

# Case review, round 3: slice.legal-document-every-version-editable

Fresh reviewer. It answered no row and judged nothing. Round 1 is kept as review-cases-round-1.md, round 2 as review-cases-round-2.md.

## Header

- Rows in cases.md: 52. One-way rows: 15. Other rows: 37 (legal-document.add~legal-document.l.request became one-way for r2.01).
- Rows checked: 22 (15 one-way, 7 sampled).
- One-way rows checked: 15 of 15 (100%):
  legal-document.add~legal-document.l.request (one-way since round 2's r2.01),
  legal-document.edit-in-place~legal-activity.l.request,
  legal-document.delete~legal-document.l.artifact,
  legal-document.open-in-editor~kind.legal-document-editor.google,
  legal-document.open-in-editor~kind.legal-document-editor.sharepoint,
  legal-comment.sync-comment~kind.legal-comment-origin.in-google,
  legal-comment.sync-comment~kind.legal-comment-origin.in-word,
  legal-document.add.k.any-caller-makes-a-doc,
  legal-document.add.k.doc-made-row-write-fails,
  legal-document.edit-in-place.k.approval-clear-on-every-save-path (changed for r2.02),
  legal-document.edit-in-place.k.word-edit-line-per-version,
  legal-document.download.k.reader-copies-read-the-row-doc,
  legal-document.download.k.what-left-is-recorded,
  legal-document.delete.k.erase-stops-part-way,
  legal-document.delete.k.run-contracts.
- Other rows, numbered 1 to 37 in file order from section 3 to section 7 (sections 4 and 6 hold none; section 5 rows are all one-way). Sampled at a new offset, rows 3, 8, 13 and so on:
  - 3: legal-document.save-version~legal-document.l.request
  - 8: legal-document.track-changes~legal-document.l.artifact
  - 13: legal-document.download~legal-document.l.request
  - 18: legal-comment.sync-comment~legal-comment.l.document
  - 23: legal-document.add.k.version-that-is-never-a-doc
  - 28: legal-document.edit-in-place.k.direct-call-to-another-version (also in round 1's sample)
  - 33: legal-document.reclaim-as-version.k.envelope-before-refusal (also in round 1's sample)
- Rows the decider changed since round 2, both checked: legal-document.add~legal-document.l.request, legal-document.edit-in-place.k.approval-clear-on-every-save-path; section 8 gained the stored file in q.legal-document-add-a-doc-left-when-the-version-write-fails.
- Every code quote of the checked rows was found again in its file (be: 6ae5dd92…_25, 6adf4d01…_0, 6aea050c…_1, 6add049c…_27 twice, 6add049f…_4, 6ae5ad4f…_12; findings.md once). Every question a checked row names is in the book with the door and status the row says, answered by a dec.2026-11-10.* or dec.2026-11-11.* decision, or open and going to make-decisions (q.legal-document-add-who-may, q.legal-document-restart-approval-on-tab-close, and the three section 8 questions, which are in cases.md only until make-decisions).
- Earlier findings: 8 of 8 fixed. New findings: 0 blocking, 1 not blocking (r3.01).

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.edit-in-place.k.word-edit-line-per-version | wrong-fact | Round 1: the row cited dec.2026-11-11.one-edit-line-per-version for the Word line, against the decided one-per-document burst. Now: slice:cases.md "dec.2026-11-11.one-edit-line-per-version decides the page's edited line only"; answer unknown, door one-way, new question q.legal-document-word-edit-line-per-version (open, default keeps today). Matches book:prd/part-4-requests/legal-document/edit-in-place.md "with at most one "edited <title> in Word" Activity line per person per". | yes | fixed |
| r1.02 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | wrong-fact | Round 1: "so nothing is open" while the tab-close question was open, and the waiting-approval case was missing. Now the row names both: slice:cases.md "waits on q.legal-document-restart-approval-on-tab-close" and "when the version has an approval waiting instead"; the question is in its question cell, and book:prd/part-4-requests/legal-document/edit-in-place.md shows it one-way and open (rule legal-document.edit-in-place.r.restart-approval-after-a-closed-tab). | yes | fixed |
| r1.03 | legal-document.add.k.any-caller-makes-a-doc | should-be-unknown | Round 1: no row carried hp.add-makes-docs-for-any-caller. Now a row exists with answer unknown, door one-way: slice:cases.md "who may add is the open one-way question q.legal-document-add-who-may"; book:prd/part-4-requests/legal-document/add.md holds that question one-way and open. | yes | fixed |
| r1.04 | legal-document.add.k.doc-made-row-write-fails | wrong-door | Round 1: two-way though it leaves a doc no delete can reach. Now answer unknown, door one-way, new question: slice:cases.md "is a delete door that waits on q.legal-document-add-a-doc-left-when-the-version-write-fails". The question's options cover erase in the same run (after o.06), record for later delete, and keep today. Its brother, the stored file, is r2.01. | yes | fixed |
| r1.05 | legal-document.open-in-editor~kind.legal-document-editor.sharepoint | unclear | Round 1: the row did not say what happens to a file made from an older version stored before. Now: slice:cases.md "stays read only, so its words are refused with the reason, as today", citing legal-document.reclaim-as-version.r.a-files-words-come-back-to-its-own-version. A proof can test it. | no | fixed |
| r1.06 | legal-document.download.k.reader-copies-read-the-row-doc | unclear | Round 1: Compare, Clean Copy, What Changed and Word Comments were read as decided by the 11-11 decision alone. Now: slice:cases.md "for Compare it is legal-document.r.a-comparison-shows-each-version-as-it-stands-now; Clean Copy, What Changed and Word Comments follow the same words the page shows on that version". | no | fixed |
| r2.01 | legal-document.add~legal-document.l.request | wrong-door | Round 2: the stored file left named by no version under o.02 was on a two-way row with no question. Now the row is one-way and names the question: slice:cases.md "what happens to them is a delete door that waits on q.legal-document-add-a-doc-left-when-the-version-write-fails"; the question's ask and options now cover the file: slice:cases.md "the same run erases both, the stored file and the editable doc", and its blocks list names this row. The default (keep today) writes and deletes nothing, so nothing is decided by an agent. | yes | fixed |
| r2.02 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | unclear | Round 2: the row said "leave that version", the book "leave the document". Now the row uses the book's words: slice:cases.md "is asked to restart it when they leave the document, on an older version as on the newest", matching book:prd/part-4-requests/legal-document/edit-in-place.md "shall** be asked to restart it when they leave the document". The PM's answer counts a version switch as leaving: pm:answers.md "close the pane, switch document or version, leave the page", so the proof tests one thing. | no | fixed |
| r3.01 | legal-document.add.k.empty-file | unclear | outside sample. Given an empty .docx, When it is added, Then under o.02 nothing is added and the file is still stored first: book:prd/part-4-requests/legal-document/add.md "If** the file of a new version is stored but its own editable doc cannot be made". That stored file is the case r2.01 put on legal-document.add~legal-document.l.request, but this row does not say so and q.legal-document-add-a-doc-left-when-the-version-write-fails does not list it: slice:cases.md "blocks: [legal-document.add.k.doc-made-row-write-fails, legal-document.add~legal-document.l.request]". The answer (block) holds; name the question or point at that row, so the empty-file proof also checks what is left of the stored file. | no | open |

## Rows checked that hold

- legal-document.add~legal-document.l.request: one-way, names the open question that now covers both the stored file and the doc; the request itself is still not written, so keep holds.
- legal-document.edit-in-place~legal-activity.l.request: both lines decided (dec.2026-11-11.one-edit-line-per-version, dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody); both named questions are answered in edit-in-place.md.
- legal-document.delete~legal-document.l.artifact, legal-document.delete.k.erase-stops-part-way: decided by dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy and dec.2026-11-11.a-delete-removes-each-versions-word-file; the erase call stays o.06, a fact to check first.
- The four step-kind rows: no Google session exists today; the Word rows rest on dec.2026-11-11.the-last-stored-version-keeps-its-live-doc and q.every-version-editable-comments (answered A); be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes" found.
- legal-document.add.k.any-caller-makes-a-doc, legal-document.add.k.doc-made-row-write-fails, legal-document.edit-in-place.k.word-edit-line-per-version, legal-document.download.k.what-left-is-recorded: unknown with an open one-way question each, default keeps today; fine for make-decisions.
- legal-document.download.k.reader-copies-read-the-row-doc, legal-document.delete.k.run-contracts: decided as in round 2.
- Sampled 3: dec.2026-11-03.save-as-version-is-removed exists; nothing reaches the request. Sampled 8: book:prd/part-4-requests/legal-document/track-changes.md "save the marks with that version's own editable doc alone". Sampled 13: book:prd/part-4-requests/legal-document/download.md "the request is read for who handles it and is not changed". Sampled 18: book:prd/part-4-requests/legal-comment/sync-comment.md "the system shall** make its thread on that version"; the row is not written. Sampled 23: be:entities/WORKFLOW_DEFINITION/6add049cf14ba609d4f92000_27.json "a comparison or a PDF has no doc" found, and the signed PDF locking every version matches book:prd/part-4-requests/legal-document/00-about.md "lock every version of that document". Sampled 28: findings:findings.md "Doc API also calls any path it is given" found. Sampled 33: be:entities/WORKFLOW_DEFINITION/6ae5ad4f6db84f2d75f8c4c9_12.json "but Signing refused it" found; the refusal is decided, only the order changes.
