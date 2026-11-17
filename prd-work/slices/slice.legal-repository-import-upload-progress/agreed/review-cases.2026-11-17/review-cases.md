---
slice: slice.legal-repository-import-upload-progress
round: 3
status: done
checked: [legal-repository-document.delete.k.taken-back-by-cancel, legal-repository-document.delete~legal-repository-import.l.document, legal-repository-document.delete.k.deleted-mid-batch-in-the-count, legal-repository-document.delete.k.delete-held-at-batch-end, legal-repository-document.delete~legal-repository-document.history.none]
---

# Case review, round 3: slice.legal-repository-import-upload-progress

A fresh case reviewer (agents/case-reviewer.md) that answered no row and did not judge the hard parts.
Round 1 is kept as review-cases-round-1.md and round 2 as review-cases-round-2.md. This is the last round
decide-cases allows.

Rows checked: 5. One-way rows checked: 1 of 1. No `no one is part way through` line names a row. The
sample is round 1's `checked:` list (both rows are still in cases.md), plus every row the decider changed
or added since round 2: the new row legal-repository-document.delete.k.delete-held-at-batch-end and the
changed rows legal-repository-document.delete.k.deleted-mid-batch-in-the-count and
legal-repository-document.delete~legal-repository-import.l.document. The history row
legal-repository-document.delete~legal-repository-document.history.none was checked again because round 2
checked it and it sits on the same delete.

## What was checked

- **legal-repository-document.delete.k.taken-back-by-cancel** (unknown, one-way,
  q.legal-repository-import-cancel-takes-back-a-used-document). Unchanged since round 2 and still holds:
  `unknown`, question open for the PM, door one-way (deletes data others may see).
- **legal-repository-document.delete~legal-repository-import.l.document** (cascade, two-way). The answer
  holds (book row decided cascade). The reason now says the cascade happens when the delete is made, names
  legal-repository-document.delete.r.when-the-delete-is-made, and splits a delete made before the batch ends
  from one still held at the end, each pointing at its own row. r2.02 is fixed. (It shortens the rule: the
  delete is also made at once when the person leaves the Repository, opens a document or closes the
  browser; the reason names the rule, so this is no fault.)
- **legal-repository-document.delete.k.deleted-mid-batch-in-the-count** (keep, two-way,
  dec.2026-11-17.a-deleted-batch-file-leaves-the-count). Now narrowed to a delete made before the batch ends
  ("its message gone"), and the decision's proof now makes the message go with no Undo before the other 3
  files pass and the batch ends. Read again: while the batch is checked the card reads status every 3 s, N
  comes from the lines (fe:data/repositoryImport.ts "total: num(out.total) || ls.length"), and the only extra
  lines the card adds are its own not-added ones (fe:data/repositoryImport.ts "const lost = local.filter((l) => l.state === 'not-added'"),
  so a cascaded import leaves N. r2.01 is fixed for this row. Door right: a count on the uploader's screen.
- **legal-repository-document.delete.k.delete-held-at-batch-end** (keep, two-way,
  dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count). New. The door is right (nothing stored, sent
  or deleted by the choice; the delete and Undo work as today). The case is the one round 2 asked for. But
  its reason ("it reads status no more once done"), and the decision's chosen words "the card does not
  change when the delete is made later", miss a condition in the very code line the row cites: a done card
  is read again while a retry from Upload details is unanswered. Finding r3.01, blocking. Brothers checked
  (step 6): the deleted-mid-batch row and the ripple row are not hit (a delete made before the end leaves N
  whether or not a retry runs; the ripple row only says the import is in the lines "at the end").
  legal-repository-import.retry~legal-repository-import.l.started-by and
  legal-repository-import.retry~legal-repository-import.history.none were read (outside sample) and hold:
  the Retry still sends the uploader's own files and writes no history.
- **legal-repository-document.delete~legal-repository-document.history.none** (keep, two-way). Unchanged;
  holds.
- **Section 1** of cases.md now reads "rounds 1 and 2 ran"; the stale "No fresh case reviewer ran" line is
  gone. r2.03 is fixed.

## Findings

| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.delete.k.taken-back-by-cancel | unclear | book:part-6-vault/legal-repository-document/delete.md "puts the document back as it was" — round 2: the question's ask now reads slice:cases.md "may Undo bring it back?" and its recommended option says "Undo after it brings nothing back"; round 3: still so. | no | fixed |
| r1.02 | legal-repository-document.delete~legal-repository-import.l.document | unclear | book:part-6-vault/legal-repository-import/00-about.md "add it as a document at once" — the reason names the case and points at slice:cases.md "legal-repository-document.delete.k.deleted-mid-batch-in-the-count"; round 3: still so. | no | fixed |
| r2.01 | legal-repository-document.delete.k.deleted-mid-batch-in-the-count | wrong-fact | book:part-6-vault/legal-repository-document/delete.md "make it when the message's time is up unless Undo arrives first" — round 3: the row is narrowed to slice:cases.md "when the delete is made before the batch ends", the decision's proof makes the delete before the end, and the held case has its own row (legal-repository-document.delete.k.delete-held-at-batch-end; see r3.01). | yes | fixed |
| r2.02 | legal-repository-document.delete~legal-repository-import.l.document | unclear | slice:cases.md "A delete still held when the batch ends leaves the import in the lines at the end" — round 3: the reason now says when the import leaves and splits the two cases. | no | fixed |
| r2.03 | legal-repository-document.delete.k.deleted-mid-batch-in-the-count | unclear | slice:cases.md "Fresh case review: rounds 1 and 2 ran" — round 3: the stale line is gone. | no | fixed |
| r3.01 | legal-repository-document.delete.k.delete-held-at-batch-end | wrong-fact | fe:clavia/repository/RepositoryUploads.tsx "return b.phase === 'done' && ((b.status?.retrying ?? 0) > 0" — the reason says the card "reads status no more once done", and dec.2026-11-17.a-held-delete-at-batch-end-keeps-the-count chose "the card does not change when the delete is made later", but a done card is polled again while a retry from Upload details is unanswered (fe:clavia/repository/RepositoryUploads.tsx "or with files retried in Upload"), and each read sets N from the lines (fe:data/repositoryImport.ts "total: num(out.total)"). legal-repository-import.retry is an action this slice touches. Given Priya uploads 5 files, 4 are added and 1 fails Could not be read, When Lena, a Legal Admin, deletes one of the 4, the batch ends while her "<name> deleted." message still shows, Priya presses Retry in Upload details, and Lena's message then goes with no Undo, Then the next status read no longer has the cascaded import and the card's N falls to 4, not the count kept from the end that the decision promises. The decider must say what the finished card shows when a retry re-reads status after the held delete is made (keep the count read at the end, or let the re-read drop the file and say so), and make the reason, the decision's chosen words and its proof match. | yes | question: q.legal-repository-import-a-re-read-after-a-held-delete |
