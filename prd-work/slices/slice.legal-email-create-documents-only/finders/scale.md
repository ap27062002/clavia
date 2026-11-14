---
finder: scale
slice: slice.legal-email-create-documents-only
status: done
---

# Hard parts found by reading: scale

| id | hard part | why it is hard for this change | evidence |
|---|---|---|---|

0 rows: limits.md has 0 `yes` rows; the read limits Create runs (200 documents per request at be:entities/WORKFLOW_DEFINITION/6ae729e16db84f2d754854ee_3.json "limit": 200, 20 pending handoffs, 100 stale lock rows) and its per-attachment clean copies with no attachment cap are the same before and after, since the old compose step already let every document be ticked at any version; this change only drops To, subject and message, and removes the What Changed calls, so no limit starts to matter.
