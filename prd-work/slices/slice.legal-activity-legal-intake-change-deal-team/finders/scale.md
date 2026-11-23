---
finder: scale
slice: slice.legal-activity-legal-intake-change-deal-team
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: every one of the 170 rows in limits.md is "not shown", and none traces from this change. Change Deal Team v29 reads the request by id, the user by id (`limit: 1` on an `eq("id", t.userId)` filter) and the one `default` settings row (`limit: 1`); the deal team is read whole from the request, so no paged read decides who may add or remove.
