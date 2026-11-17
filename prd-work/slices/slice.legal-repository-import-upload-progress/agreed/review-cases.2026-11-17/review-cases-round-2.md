---
slice: slice.legal-repository-import-upload-progress
round: 2
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete.k.deleted-mid-batch-in-the-count, legal-repository-document.delete~legal-repository-document.history.none]
---

# Case review, round 2: slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and did not judge the hard parts.
Round 1 is kept as review-cases-round-1.md.

Rows checked: 4. One-way rows checked: 1 of 1. No `no one is part way through` line names a row. The
sample is round 1's `checked:` list (both rows are still in cases.md), plus every row the decider changed
or added: the new row legal-repository-document.delete.k.deleted-mid-batch-in-the-count, and the history
row legal-repository-document.delete~legal-repository-document.history.none, whose reason names the
Cancel question.

## What was checked

- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way,
  q.legal-repository-import-cancel-takes-back-a-used-document). Still holds: `unknown` with an open question
  for the PM, door one-way (it deletes data and reaches people who can see the document). The question's
  ask now names the Undo case, "may Undo bring it back?", and the recommended option answers it, so r1.01
  is fixed.
- **legal-repository-document.delete~legal-repository-import.l.document** (cascade, two-way). The answer
  holds (book row decided cascade). The reason now names the mid-batch case and points at the new count
  row, as r1.02 asked, so r1.02 is fixed. Its words "its import leaves the batch's lines mid-run" carry
  the same missed condition as r2.01: finding r2.02.
- **legal-repository-document.delete.k.deleted-mid-batch-in-the-count** (keep, two-way, decided by
  dec.2026-11-17.a-deleted-batch-file-leaves-the-count). The door is right: a count on a card, nothing
  stored, sent or deleted by the choice. The code fact holds while the batch is still checked: the status
  answer has no total of its own, so N is the number of import lines
  (fe:data/repositoryImport.ts "total: num(out.total) || ls.length"), and a cascaded import leaves them.
  But the reason misses a condition of the delete: finding r2.01.
- **legal-repository-document.delete~legal-repository-document.history.none** (keep, two-way). Holds: the
  book's history row names legal-repository-document.delete with "none: no write leaves a history"; the
  take-back by Cancel is left to the open question, not answered here.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | book:part-6-vault/legal-repository-document/delete.md "puts the document back as it was" — round 2: the question's ask now reads slice:cases.md "may Undo bring it back?" and its recommended option says "Undo after it brings nothing back", so the person decides this case with the rest. | no | fixed |
| r1.02 | legal-repository-document.delete~legal-repository-import.l.document | unclear | book:part-6-vault/legal-repository-import/00-about.md "add it as a document at once" — round 2: the reason now names the case and points at slice:cases.md "legal-repository-document.delete.k.deleted-mid-batch-in-the-count", which has a decision (dec.2026-11-17.a-deleted-batch-file-leaves-the-count) with its own proof. | no | fixed |
| r2.01 | legal-repository-document.delete.k.deleted-mid-batch-in-the-count | wrong-fact | book:part-6-vault/legal-repository-document/delete.md "make it when the message's time is up unless Undo arrives first" — the reason says "the import is cascaded away, so the batch's lines lose that file before the batch ends", but a person's delete is held until the "<name> deleted." message goes (Intake's timing, conv.messages.r.repository-messages-copy-intakes), so the import is still stored if the batch ends inside that time. The card stops reading status once done (fe:clavia/repository/RepositoryUploads.tsx "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0"). Given Priya uploads 5 signed files and 4 are added, When Lena, a Legal Admin, deletes one of them and the 5th is added while "<name> deleted." still shows, Then the card reads "All 5 files added" and keeps it after the delete is made and the list shows 4. The decision's proof ("Then Priya's card reads All 4 files added") does not hold in that case. The decider must say what the card shows when the held delete is made after the batch ends (re-read it, or count the file out from the press), or narrow the reason and the proof to a delete made before the batch ends and add a case for the other. | yes | open |
| r2.02 | legal-repository-document.delete~legal-repository-import.l.document | unclear | slice:cases.md "its import leaves the batch's lines mid-run" — the cascade answer holds, but the import leaves only when the held delete is made (book:part-6-vault/legal-repository-document/delete.md "hold the delete on the server from the moment Delete is pressed"), which can be after the batch ends; the reason should say so once r2.01 is fixed. Brother of r2.01. | no | open |
| r2.03 | legal-repository-document.delete.k.deleted-mid-batch-in-the-count | unclear | slice:cases.md "No fresh case reviewer ran (Step 5)" — outside sample (section 1, not a row): it still says no reviewer ran and C14 stays open; rounds 1 and 2 have now run. The decider should drop or update the line. | no | open |
