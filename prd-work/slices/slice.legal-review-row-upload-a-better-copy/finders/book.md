---
finder: book
slice: slice.legal-review-row-upload-a-better-copy
status: done
---

# Hard parts found by reading: book

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| book.1 | The who-may rule hides the link from everyone but the owner, a Legal Admin and an Edit person, and an archived table shows no link at all | an archived table is still drawn for its owner and Legal Admins, so a link that only checked the role would show on a table the rule says shows none | legal-review-row.upload-a-better-copy.r.only-who-may-add-documents-uploads |
| book.2 | The dialog's sentence is the book's own screen text, with the file's name in it, and its controls are Choose a file (PDF, DOC, DOCX) and Cancel | the sentence must be built from the row's file name and match legal-review-row.upload-a-better-copy.t.dialog, and Cancel must change nothing rather than close-and-keep | legal-review-row.upload-a-better-copy.t.dialog |
| book.3 | The page's `r.two-copies-at-once` is `status: unknown` with a two-way question for engineering | a build that picked "the later copy wins" would settle a two-way door the book still holds open for engineering | legal-review-row.upload-a-better-copy.r.two-copies-at-once |
| book.4 | A better copy of a Repository or watched-folder row stays in the table only, and the Repository document or the folder's file is not changed | a dialog that wrote back to the source would change a document the rule says is left alone | legal-review-row.upload-a-better-copy.r.a-better-copy-of-a-repository-or-folder-document |
