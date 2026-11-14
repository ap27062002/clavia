---
finder: scale
slice: slice.legal-repository-field-edit-edge
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: `limits.md` lists no limit in the cited files ("no limit found in the cited files"). Read the two cited code files directly for any read-limit, page size or loop word relevant to a save: the Update automation (`be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json`) reads one document row by id (`n_doc`, no page/loop) and writes one document row by id (`n_docW`, `numberOfRecordsToUpdate: SINGLE`); the shared `fe:clavia/shared/DatePicker.tsx` builds one month's grid in memory with no fetch or pagination. Neither of the four edge rules under test (deleted-document refusal, same-day no-op, trimmed spaces, the Today link) touches a list, a page or a loop, so no scale limit applies to this change.
