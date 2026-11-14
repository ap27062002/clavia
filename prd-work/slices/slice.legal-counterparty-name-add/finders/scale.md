---
finder: scale
slice: slice.legal-counterparty-name-add
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| scale.1 | limits.md found 0 candidate limit lines in the 3 cited code files, because the real read limit lives in a JSON field of the n_names fetch node, not in inline code text. Reading that node directly: n_names reads page.limit 5000, with no further page fetched. | a touched action runs this read directly, so past 5000 stored names the compare silently stops seeing older rows | be:entities/WORKFLOW_DEFINITION/6af6f0d8f3a78544d06d12fe_8.json "limit": 5000 |

No second row: the only other number near the touched automation is 5000's own page offset (not a separate limit), and the frontend's own counterparty dropdown reads a different object (a paged search for the UI's own list display, not the add/match path n_plan runs), so it is out of scope for this row.
