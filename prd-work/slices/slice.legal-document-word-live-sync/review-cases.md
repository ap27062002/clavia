---
slice: slice.legal-document-word-live-sync
kind: review-cases
reviewer: case-reviewer-lb535
round: 1
status: done
skill_version: git:none files:e3b0c442
---

# Review of cases: slice.legal-document-word-live-sync (round 1)

- Rows checked: 6 (2 one-way, 1 sampled, 3 read outside the sample). Findings: 3.
- One-way rows checked (100%): legal-comment.sync-comment~kind.legal-comment-origin.in-word, legal-document.edit-in-place.k.sessions-open-at-release. Both hold: `unknown`, one-way, each with its question; the source quote of the first is in the file.
- Non-one-way rows in order (section 3 to 7): 1 legal-document.edit-in-place~legal-document.l.artifact, 2 legal-document.edit-in-place~legal-activity.l.request, 3 legal-comment.sync-comment~legal-comment.l.document, 4 legal-comment.sync-comment~legal-comment.l.request, 5 legal-comment.sync-comment~kind.legal-comment-origin.in-google, 6 legal-document.edit-in-place.k.asks-without-the-pane, 7 legal-document.edit-in-place.k.pane-merge-history, 8 legal-document.edit-in-place.k.word-typing-during-a-write.
- Sampled (every 5th): number 5, legal-comment.sync-comment~kind.legal-comment-origin.in-google. Answer keep / two-way is right: the pane is a Word add-in and both new rules are scoped to a document open in Word, so a Google Doc comment keeps the old timing. The C09 flag is only the n/a-versus-answer mismatch the note describes. Reason is thin, see r1.03.
- Also read outside the sample: numbers 6, 7, 8.

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-document.edit-in-place.k.pane-merge-history | should-be-unknown | slice:hard-parts.md "which editor and history line they write is not said on the new rows"; the row answers keep, citing book:prd/part-4-requests/legal-document/edit-in-place.md "When** a save writes words to the live doc" (a person's save). A pane send is a Sync Now merge with source addin and no person's save; no export or doc in the slice shows whose `lastEdited` it sets, or whether a 2 s send writes an "edited in place" Activity line. outside sample | yes | open |
| r1.02 | legal-document.edit-in-place.k.word-typing-during-a-write | unclear | fe:word/live/loop.ts "nothing from the page is written over a Word edit not yet sent"; slice:hard-parts.md "the unsent check runs before the changes call, and only the cursor paragraph is guarded". The row says keep while its own reason names a race left to "a proof". Words typed in a paragraph the cursor just left during the fetch can be replaced; the row should say what happens (kept as a tracked change Word can reject, or lost) or ask. outside sample | no | open |
| r1.03 | legal-comment.sync-comment~kind.legal-comment-origin.in-google | unclear | be:entities/WORKFLOW_DEFINITION/6af2f21a5fccb60184f194bb_4.json "a thread Word does not have: added on its quoted words" (no origin test in this plan). The op list it reads (Word Comments list) is not in the checked-in export, so whether it drops in-google threads is unproved. Answer keep holds for a Google-edited document, but a Google-origin thread on a version later opened in Word would be added into Word by the pane. Reason should say so or cite the list op's filter. | no | open |
