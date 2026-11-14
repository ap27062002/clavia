---
finder: scale
slice: slice.legal-repository-document-set-end-date
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md (find_limits.py) found no read limit in the files cited on legal-repository-document.set-end-date's page. Read those files directly: the Update automation's `endDate` case reads and writes one document row by id (no list, no page, no loop), and the frontend DatePicker/useDatePicker code opens a calendar for one field with no server read of its own. There is no number in this change that can decide something wrong.
