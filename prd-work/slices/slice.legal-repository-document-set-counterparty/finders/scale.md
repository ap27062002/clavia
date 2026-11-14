---
finder: scale
slice: slice.legal-repository-document-set-counterparty
status: done
---
<!-- TEMPLATE for finders/scale.md. One finder agent writes it, alone.
     id: scale.<n>, counting from 1. evidence: a quote in the shape alias:path "quote",
     or a book id. Use alias "findings" for the findings file and an alias from `reference.aliases` for the reference docs.
     Write only what is true of THIS change. A word from the prompt list alone is not a hard part. -->

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | the exact-match check a counterparty save depends on reads the stored-name list as one page of 5000, not all of it, once the list passes 5000 rows | `limits.md` found 0 limit lines because `find_limits.py` only scans the files cited by line number on the action's own page, and this number lives in a workflow node's JSON config, not a cited source line. Reading `6af6f0d8f3a78544d06d12fe_8.json` (the Update automation set-counterparty's own rules name) directly: node `n_names` fetches `legal_counterparty_name` with `"page": {"limit": 5000, "paginateBy": "OFFSET"}` and no loop node follows it before `n_plan` uses `v('names')` for the exact-match check. The book's own `legal-counterparty-name.r.names-only-never-removed` keeps the list growing forever (book.1/book.2), so once it holds more than 5000 names, a name past the 5000th is invisible to this check: a Legal user picking or typing that exact name is treated as new and a second, exact-duplicate row is stored, breaking "store each counterparty name once". | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "object_type": "legal_counterparty_name" ... "page": {"limit": 5000, "paginateBy": "OFFSET"}" (n_names) |
| scale.2 | the same 5000-row single-page cap sits under the Counterparty dropdown's own read and under the names it auto-adds from requests, so both can silently truncate once either source passes 5000 rows | the List automation's `names` mode (`6af6f0d52b51f02afcc9084b_8.json`, read by `screen.repository-details.counterparty` through `useRepositoryNames`) fetches `legal_counterparty_name` (`n_cps`) and non-draft, non-removed `legal_request` rows (`n_rn`) the same way, each `"page": {"limit": 5000, "paginateBy": "OFFSET"}`, each a single fetch with no loop; `n_nplan` builds the dropdown's full sorted list and its `add` (new-name) list only from those two single pages. Past 5000 stored names, or past 5000 submitted requests, a name only a later row holds is missing from the dropdown's own 25-at-a-time pages (contradicting `legal-repository-document.r.the-counterparty-list-is-the-names-in-use`, "every name set on one since") and from the `add` comparison, so a name beyond the cap on either side is treated as not-yet-stored every time and can be added again. | be:backend/entities/WORKFLOW_DEFINITION/6af6f0d52b51f02afcc9084b_8.json "object_type": "legal_counterparty_name" ... "page": {"limit": 5000, "paginateBy": "OFFSET"}" (n_cps) · same file "object_type": "legal_request" ... "page": {"limit": 5000, "paginateBy": "OFFSET"}" (n_rn) |

`limits.md`'s own table (`find_limits.py`) found no limit line in the files cited by line number
on `set-counterparty.md`; both rows above come from reading the two workflow JSON files
`touched.json` names in full, where the limit is a config number inside a storage-read node
rather than a cited source line, as the skill's own method (section 2) directs when the 0-row
result leaves a touched action's real reads unscanned.
