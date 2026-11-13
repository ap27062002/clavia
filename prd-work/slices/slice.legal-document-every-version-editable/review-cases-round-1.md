---
slice: slice.legal-document-every-version-editable
round: 1
status: done
---

# Case review, round 1: slice.legal-document-every-version-editable

Fresh reviewer. It answered no row and judged nothing.

## Header

- Rows in cases.md: 51. One-way rows: 12. Other rows: 39.
- Rows checked: 19 (12 one-way, 7 sampled).
- One-way rows checked: 12 of 12 (100%):
  legal-document.edit-in-place~legal-activity.l.request,
  legal-document.delete~legal-document.l.artifact,
  legal-document.open-in-editor~kind.legal-document-editor.google,
  legal-document.open-in-editor~kind.legal-document-editor.sharepoint,
  legal-comment.sync-comment~kind.legal-comment-origin.in-google,
  legal-comment.sync-comment~kind.legal-comment-origin.in-word,
  legal-document.edit-in-place.k.approval-clear-on-every-save-path,
  legal-document.edit-in-place.k.word-edit-line-per-version,
  legal-document.download.k.reader-copies-read-the-row-doc,
  legal-document.download.k.what-left-is-recorded,
  legal-document.delete.k.erase-stops-part-way,
  legal-document.delete.k.run-contracts.
- Other rows, numbered 1 to 39 in file order from section 3 to section 7 (sections 4 to 6 hold none). Sampled every 5th:
  - 5: legal-document.save-version~legal-activity.l.request
  - 10: legal-document.accept-reject-change~legal-document.l.artifact
  - 15: legal-document.delete~legal-comment.l.document
  - 20: legal-comment.sync-comment~legal-comment.l.request
  - 25: legal-document.add.k.doc-made-row-write-fails
  - 30: legal-document.edit-in-place.k.direct-call-to-another-version
  - 35: legal-document.reclaim-as-version.k.envelope-before-refusal
- Every code quote of the checked rows was found again in its file (be: 6ae5dd92…_25, 6aea050c…_1, 6add049c…_27, 6add049f…_4, 6adf4d01…_0, 6ae5ad4f…_12; findings.md).
- Blocking findings: 4 open (r1.01 to r1.04). Non-blocking: 2.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.edit-in-place.k.word-edit-line-per-version | wrong-fact | The row says per-version Word lines are what "dec.2026-11-11.one-edit-line-per-version decides for any save". That decision's question is about the page's edited line, and "as on any save" there is about the last editor only. The Word line's burst is a decided one-way door the other way: book:prd/part-4-requests/legal-document/edit-in-place.md "with at most one "edited <title> in Word" Activity line per person per" (document per 10 minutes, dec.2026-11-10.a-pane-merge-keeps-the-word-syncs-crediting, Apoorva Ankit). The row cites the wrong decision and changes a decided history door with no decision covering it. It needs a question (or a PM confirmation that the 11-11 answer covers the Word line and replaces the 11-10 one). | yes | open |
| r1.02 | legal-document.edit-in-place.k.approval-clear-on-every-save-path | wrong-fact | The row says "so nothing is open". Its own hard part says otherwise: slice:hard-parts.md "The tab-close case is still an open one-way question and now applies to every editable version" (q.legal-document-restart-approval-on-tab-close, one-way, open in prd/generated/questions.md). No row carries that question. The reason also leaves out the waiting-approval case the rule names: book:prd/part-4-requests/legal-document/edit-in-place.md "that version has an approval waiting instead" (the editor is asked to restart it). Given an older v2 waiting for approval, When Ana types into it and closes the tab, Then nothing in cases.md says what happens. | yes | open |
| r1.03 | (no row) hp.add-makes-docs-for-any-caller | should-be-unknown | outside sample. The kept hard part becomes q.legal-document-add-who-may (one-way, open), and no case row carries it: slice:hard-parts.md "checks nothing about who calls it, and every call now also makes a lasting editable doc". A permissions door that the change makes worse (every add now leaves a stored editable doc) needs a row with door one-way and that question. | yes | open |
| r1.04 | legal-document.add.k.doc-made-row-write-fails | wrong-door | The row is two-way, yet its answer leaves a stored editable doc holding the contract's words that no version names and no delete can erase: slice:hard-parts.md "a doc is left that nothing names. No delete can find either". That goes against the decided delete (dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy: deleting a document erases every version's copy). Keeping data that a delete cannot reach is a delete and privacy door. Either the build must erase or record the orphan doc in the same run (o.06 first), or the row is one-way with a question to a person. | yes | open |
| r1.05 | legal-document.open-in-editor~kind.legal-document-editor.sharepoint | unclear | The row covers only a Word file made from the newest version stored before. Given a Word file opened on v3, then v4 uploaded before the build ships, When the session closes after the ship, Then the file's version (v3) is a version stored before that is not the last one and stays read only, and the row does not say whether its words are refused as today: slice:today.md "A Word file made from a version older than the newest is refused when its text comes back". Say "refused, as today" (or name a question) so the proof can test it. | no | open |
| r1.06 | legal-document.download.k.reader-copies-read-the-row-doc | unclear | The decision names three ways out: book:prd/decisions/dec.2026-11-11.an-edited-version-leaves-as-it-stands.md "in all three" (download, email, signature). The row also applies it to Compare, Clean Copy, What Changed and Word Comments. That fits "the same words the page shows", and Compare has its own rule (legal-document.r.a-comparison-shows-each-version-as-it-stands-now), but the reason should cite it, so write-back does not read the extra readers as decided by the 11-11 decision alone. | no | open |

## Rows checked that hold

- legal-document.edit-in-place~legal-activity.l.request: both doors decided (dec.2026-11-11.one-edit-line-per-version, dec.2026-11-11.a-cleared-approval-writes-one-line-and-tells-nobody); answer matches the book rows.
- legal-document.delete~legal-document.l.artifact and legal-document.delete.k.erase-stops-part-way: cascade decided by dec.2026-11-10.older-version-edits-are-logged-and-delete-erases-every-copy and dec.2026-11-11.a-delete-removes-each-versions-word-file; today.md t.31 and t.46 hold; o.06 is rightly a fact to check first.
- legal-document.open-in-editor~kind.legal-document-editor.google and legal-comment.sync-comment~kind.legal-comment-origin.in-google: no Google session exists today, so nobody is part way.
- legal-comment.sync-comment~kind.legal-comment-origin.in-word: be:entities/WORKFLOW_DEFINITION/6ae5dd923687116aedc93336_25.json "A thread's version never changes" holds; q.every-version-editable-comments is answered (pm:answers.md line 365, "5 A").
- legal-document.download.k.what-left-is-recorded: unknown with a new one-way question; right.
- legal-document.delete.k.run-contracts: dec.2026-11-10.a-run-is-stored-as-the-word-add-in-stores-it says a document's delete takes them.
- Sampled 5, 10, 15, 20, 30, 35 hold. Row 5: Save as Version is removed (book status removed, dec.2026-11-03.save-as-version-is-removed); "Save version" in dec.2026-11-10.every-version-stays-editable-when-saved is the upload, as legal-document.add.r.a-new-version-is-the-next-after-the-newest shows. Row 35: the DocuSign workflow's pre-check reads no editorFile, so the envelope is made before Signing refuses, as the row says.
