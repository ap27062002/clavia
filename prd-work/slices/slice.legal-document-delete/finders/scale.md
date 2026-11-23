---
finder: scale
slice: slice.legal-document-delete
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows. Traced: the documents read (fe DOCUMENT_LIMIT 50 into Legal Intake | List Documents `"limit": 100`, id ASC, removed filtered) and Legal Document | Change's "Delete its comment threads" `"limit": 1000`; neither can keep or bring back a deleted document on screen, because the screen drops the deleted id from whatever rows any read returns (fe:clavia/intake/deletedDocs.ts "rows.filter((row) => !deleted.has(row.id))", a set never cleared), the delete is a hard delete by id after the comment step, and a failure of that step stops the run so Change never answers ok and nothing is hidden.
