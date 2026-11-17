---
slice: slice.legal-repository-import-upload-progress
round: 1
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-document.delete~legal-repository-import.l.document]
---

# Case review, round 1: slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and did not judge the hard parts.

Rows checked: 2. One-way rows checked: 1 of 1. No `no one is part way through` line names a row. The other
rows of sections 3 to 7 are 4 (fewer than 5), so the sample is number 1:
legal-repository-document.delete~legal-repository-import.l.document.

## What was checked

- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way, q.legal-repository-import-cancel-takes-back-a-used-document).
  Holds. The rule says Cancel takes back "every document the batch had already added" and keeps "nothing of
  them"; it says nothing of a document someone shared, corrected or downloaded meanwhile. Since a Legal Admin
  sees every document (legal-repository-document.r.access-by-source-and-share) and the owner may share at
  once, such a document can exist before the batch ends. The take-back deletes data and reaches other
  people's access, so one-way is right, and `unknown` with a question is right. The "book says" cell is
  accurate: the delete writes no history (legal-repository-document.history.none), and the take-back is not
  named there. A share, save or download after the take-back is already covered if the take-back counts as a
  delete ("This document was deleted."). One Given/When/Then the question does not name: finding r1.01.
- **legal-repository-document.delete~legal-repository-import.l.document** (cascade, two-way). The answer
  holds: the book's link row and legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file
  both say cascade, decided. After the change, though, a person's delete can now reach the import of a batch
  that is still running, which was not possible when files were added at the batch's end: finding r1.02.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | book:part-6-vault/legal-repository-document/delete.md "puts the document back as it was" — Given Ana, a Legal Admin, deleted a document the batch already added and her "<name> deleted." message with Undo still shows, When Priya presses Cancel and then Ana presses Undo, Then the book does not say whether Undo brings back a document Cancel took back. The answer `unknown` and the one-way door stand; the decider should name this case in the question's ask (or its options) so the person decides it with the rest. | no | open |
| r1.02 | legal-repository-document.delete~legal-repository-import.l.document | unclear | book:part-6-vault/legal-repository-import/00-about.md "add it as a document at once" — the reason "unchanged by this slice" is true of the cascade itself, but the change makes a new case reach this row: Given 2 of Priya's 5 files are added and the batch still runs, When a Legal Admin deletes one of them for good, Then its import is cascaded away mid-batch, and the book does not say how the finished card (book:part-6-vault/legal-repository-import/00-about.md "X of N files added · Y failed") and Upload details count that file (added, failed, or left out). A two-way screen case, not a different answer: the decider should rewrite the reason to name it and add a rule, case or proof for the count. | no | open |
