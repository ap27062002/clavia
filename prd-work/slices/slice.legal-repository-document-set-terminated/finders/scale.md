---
finder: scale
slice: slice.legal-repository-document-set-terminated
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md (find_limits.py) found no read limit in the 4 code files cited on legal-repository-document.set-terminated's page ("no limit found in the cited files"). Read those files directly anyway: the Update automation's `terminated` op reads and writes one document row by id, with no list, page or loop (`Map d = row(v('doc'))`, one row in, one row out); `StatusField`/`StatusButton` render one document's own fields with no server read of their own; the 24-hour erase-not-before delay (`now + 24L * 3600 * 1000`) and the 7-year retention period (`s.plusYears(7)`) are both fixed constants, not read limits, and neither changes shape for this change - they already apply identically to every other op (endDate, renewal, field) through the same shared guard, so there is nothing about picking or undoing Terminated specifically that turns either number into a hard part.
