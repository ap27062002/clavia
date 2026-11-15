---
finder: scale
slice: slice.legal-repository-document-delete
status: done
---

# Scale hard parts

## 1. Whether limits.md's own rows apply

All 5 rows in `limits.md` are marked `touched action runs it: not shown`, and all 5 live in two
files the delete automation never calls:

- 4 rows (`5000`, `5000`, `5000`, `500`) are in `be:entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json`,
  the Repository List automation. `today.md` section 3 already says this file is "skipped: ...
  named for context in the brief, not touched by delete itself".
- 1 row (`200`) is in `be:entities/WORKFLOW_DEFINITION/6ae5ad503687116aeda74a8d_5.json`, a
  `legal_request` workflow.

I checked the delete automation's own code
(`be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json`, the file `today.md` section 3
names as "added by reader: the Legal Repository Delete automation") for any call into either file:
its only `CALL_WORKFLOW` node calls itself (`"automationId": "6af6f0ddf3a78544d06d13b3"`, the
`now` branch re-invoking with `op: "erase"`), and it never references `legal_request` or the List
automation's id. So none of the 5 listed rows are reachable from a touched action — 0 rows from
`limits.md` itself.

## 2. A read limit the delete action's own code hides

Reading that same file (required by the brief to trace calls) turned up a read limit `find_limits.py`
did not list, inside the touched action itself, in the erase branch every "now" delete and every
scheduled/retention erase runs through.

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | The erase branch fetches at most 10 `legal_repository_import` rows matching the document being deleted, then `n_eplan`'s groovy takes only the first match (`imps.find { ... }`) and `n_idel` deletes only that one import id — not every row the fetch returned, let alone every row that exists. The book's link row says an import points at its document with "how many: one" but "enforced by: nothing", so nothing stops two or more import rows from carrying the same `repositoryDocumentId` (a retried or re-run import, say). If that happens, the delete removes the document, its file, and only one of the import rows — the others survive, each still pointing at a now-deleted document. That breaks `legal-repository-document.delete.r.takes-its-fields-its-import-and-its-file`'s "nothing of the document is left to open, find, list or download": a surviving import row is exactly a piece of the document left behind. | be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "page": {"limit": 10, "paginateBy": "OFFSET" (node `n_eimps`, fetching `legal_repository_import` where `properties_repositoryDocumentId` EQUAL to the document's id) · be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "Map imp = imps.find { str(it.repositoryDocumentId) == d.id } ?: [:]" (node `n_eplan`, keeping only the first match) · be:entities/WORKFLOW_DEFINITION/6af6f0ddf3a78544d06d13b3_8.json "value": "{{ n_eplan.outputs.result.importDel }}" (node `n_idel`, `numberOfRecordsToDelete: MULTIPLE` but filtered to a single `id EQUAL` value, so it can only ever delete the one chosen import) |

I kept this to one row: the fetch limit (10) and the "first match only" deletion are one and the
same hard part (either alone would already miss extra imports; together they make it certain),
so I did not split them into two rows.
