---
finder: reference
slice: slice.legal-request-assign-picker
status: done
---

# Hard parts found by reading: reference

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|
| reference.1 | The assignee may change the deal team, but may not change the assignee, so the assignee's Remove on their own Deal Team row is the one place the two PM answers meet | The change greys Remove on the assignee's row for anyone but a legal admin, the assignee included. One PM answer lets the person the request is assigned to change the deal team; another keeps Assigned to for a legal admin only. Removing oneself from the deal team unassigns, so the build must follow the narrower answer without breaking the assignee's other deal-team removes | pm:answers.md "legal, and the person the request is assigned to, and nobody else" · pm:answers.md "Assigned to: legal admin only" |

This app has no reference product docs (product-book.json `reference.aliases` is [pm], `folders.reference_docs` is null); this file reads the PM answers in prd-work/pm/answers.md instead, and writes only the one hard part a PM answer shows.
