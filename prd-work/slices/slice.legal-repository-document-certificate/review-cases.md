---
slice: slice.legal-repository-document-certificate
round: 3
status: done
checked: [legal-repository-document.delete.k.sibling-holds-the-same-certificate, legal-repository-document.delete.k.takes-the-certificate, legal-repository-document.erase-after-retention.k.takes-the-certificate, legal-repository-document.delete.k.stops-part-way-between-the-two-files, legal-repository-document.add.k.landed-around-the-release, legal-repository-document.add.k.certificate-copied-through-an-open-link, legal-repository-import.add-from-device~legal-repository-import.l.started-by, legal-repository-document.delete~legal-repository-document.history.none, legal-repository-import.add-from-connection~legal-repository-import.history.none, legal-repository-document.add.k.certificate-is-its-own-copy, legal-repository-document.add.k.certificate-fetch-fails, legal-repository-document.add~legal-repository-document.l.envelope, legal-repository-document.add.k.envelope-has-no-certificate, legal-repository-import.check.k.dropped-import-leaves-its-certificate]
skill_version: git:746d10f06 files:882d9a07
---

# Review of cases: slice.legal-repository-document-certificate, round 3

Rows checked: 14 (one-way rows: 6 of 6; round 1's 4 sampled other rows, all still in cases.md; 4 rows the decider changed in answer to round 2 or that rest on the certificate step's place). No section 1 line names a "no one is part way through" row. Earlier files are kept as review-cases-round-1.md and review-cases-round-2.md.

Round 2 findings re-checked:
- r2.01 holds: the row now says the certificate is the add's last step, made only after the document, its fields and its signed file are written, and that a take-back deletes a certificate already stored, so a failed add leaves no certificate file and a retry leaves exactly one (slice:cases.md "the take-back deletes the certificate already stored along with what else the add wrote"). This sits inside the book's take-back rule (book:part-6-vault/legal-repository-document/add.md "take back what it wrote, try the whole add once more") and follows q.legal-repository-document-add-is-all-or-nothing, which the book has as open, two-way, engineering. A failed certificate download alone never stops the add, so the signed document lands with none, as before. Its brothers add~l.envelope and add.k.envelope-has-no-certificate still agree with it.
- r2.02 is kept open and non-blocking: the two hard parts now say the fetch sits at the document add after Check (slice:hard-parts.md "the fetch sits at the document add after Check, never in add-clavia or on the import"), but the book's intro of add-signed-in-clavia still says the import comes "with the envelope's certificate", and chg.md has no line for it. decide-cases never edits the book; a later write-prd or write-back pass should change that sentence. The rule and the slice rows are right, so this does not block.

Rows that hold in this round: the six one-way rows keep their doors and their questions in section 8, and every source quote is on disk (add-clavia "Each signed document" and "A link for an hour (the shortest it makes), to copy it", Delete "Its stored file" and "hasFile: str(file.source) ? 'yes' : 'no'", the Timer "an erase that stopped part way is picked again", "comes in once more, a day later" and "if (env && str(e.state) == 'signed' && !seen.contains(env))", Intake sync "document gets this as its next version", fe RequestPage "This envelope completed before certificates were kept"). The round 1 sample rows are unchanged since round 2 and still hold. No new fault found.

## Findings
| id | row id | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r1.01 | legal-repository-document.delete~legal-repository-document.history.none | wrong-fact | slice:cases.md "the delete writes no history row whatever the person answers on the certificate" | yes | fixed |
| r1.02 | legal-repository-document.erase-after-retention~legal-repository-document.history.none | wrong-fact | outside sample in round 1. slice:cases.md "the retention run leaves no history row whatever the person answers on the certificate" | yes | fixed |
| r1.03 | legal-repository-import.check.k.dropped-import-leaves-its-certificate | wrong-door | outside sample in round 1. slice:cases.md "it is never kept on the import, which has no certificate field" | yes | fixed |
| r1.04 | legal-repository-import.check~legal-repository-import.l.document | wrong-fact | outside sample in round 1. slice:cases.md "the import never holds a certificate" | yes | fixed |
| r1.05 | legal-repository-document.add.k.landed-around-the-release | unclear | slice:cases.md "including one still in its check at the release" | no | fixed |
| r1.06 | legal-repository-document.download.k.certificate-file-gone | unclear | outside sample in round 1. slice:cases.md "this holds whatever the person answers on taking the certificate" | no | fixed |
| r2.01 | legal-repository-document.add.k.certificate-fetch-fails | wrong-answer | Fixed in round 3: slice:cases.md "the take-back deletes the certificate already stored along with what else the add wrote" and slice:cases.md "the certificate is the add's last step", inside book:part-6-vault/legal-repository-document/add.md "take back what it wrote, try the whole add once more" | yes | fixed |
| r2.02 | legal-repository-import.check.k.dropped-import-leaves-its-certificate | unclear | The hard parts are fixed (slice:hard-parts.md "the fetch sits at the document add after Check, never in add-clavia or on the import"), but the book intro still reads book:part-6-vault/legal-repository-import/add-signed-in-clavia.md "with the envelope's certificate" and chg.md has no line to change it; decide-cases does not edit the book, so it waits for a book pass | no | open |
