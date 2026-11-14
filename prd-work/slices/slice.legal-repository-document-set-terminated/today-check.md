---
slice: slice.legal-repository-document-set-terminated
kind: today-check
checker: today-checker-LB-756
made_at: 2026-11-14T00:00:00Z
status: done
---

# Today check: Legal users can mark a Repository document terminated, or undo it

Sample: t.01, t.02 (2 of 3 claims).

| claim | opened | found | holds | note |
|---|---|---|---|---|
| t.01 | yes | yes | yes | `set('terminatedOn', today.toString())` uses `today`, the person's own date passed as `p.today`, never a stored expiry date |
| t.02 | yes | yes | yes | after `unset`, `statusOf(nd, today)` (used for the response `message`) reads only `terminatedOn`/`isExpired`, confirming no other stored flag needs clearing |
