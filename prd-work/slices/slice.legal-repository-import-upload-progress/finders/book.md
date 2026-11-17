---
finder: book
slice: slice.legal-repository-import-upload-progress
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | Cancel takes back documents other people may already have used | once each file is added as it passes, a document shows to whoever may see it (Legal Admin, Viewers) before the batch ends; it can be opened, shared, its fields corrected or downloaded, and then Cancel takes it back; the rule does not say what happens to that use, or whether the take-back is a delete with history | legal-repository-import.r.cancel-adds-nothing |
| book.2 | Agreed proof rows still expect In process rows and Step n of 6 | chg.2026-11-17.repository-upload-one-by-one leaves proofs.md to write-proofs; prove will fail the old rows against the new screen until they are rewritten | legal-repository-import.r.a-file-in-process-shows-in-no-row |
| book.3 | A document of a running batch can be deleted for good by a person | each file is added as it passes, so a Legal Admin can delete one before the batch ends; its import goes with it (cascade), and the book does not say how the finished card and Upload details count that file | legal-repository-document.delete~legal-repository-import.l.document |
| book.4 | The book still says an In process import stores no document and that the add starts when the batch ends | 00-about "an import part way through stores none" and check.md section 1 "when its batch ends" contradict Check v14 (a waiting document) and the new check.r.a-pass-starts-the-add | legal-repository-import.r.each-file-is-added-as-it-passes |
| book.5 | The started-by field rule clears it on Added | the code clears it at card close; with one-by-one adding the book's sentence would shrink the card mid-batch | legal-repository-import.f.started-by |
