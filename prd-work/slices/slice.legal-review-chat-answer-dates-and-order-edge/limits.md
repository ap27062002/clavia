---
slice: slice.legal-review-chat-answer-dates-and-order-edge
kind: limits
skill_version: git:217936b40 files:15578cd5
---

# Read limits in the code this change touches

Made by find_limits.py from 5 code files cited on the pages of: legal-review-chat.answer-dates-and-order, and read in today.md section 3.
A row is a candidate only. The scale finder judges if the number can decide something wrong.
Touched action runs it: yes 0, same file 0, not shown 4. 'yes' means a touched action's page cites a line within 40 lines; read those rows first. A 'not shown' row matters only when you can trace a call from a touched action to it.

| file | line | number | reads | loop words near it | touched action runs it | quote |
|---|---|---|---|---|---|---|
| be:docs/features/review-tables/automations/review-table-access.ts | 168 | 10000 | unknown | no | not shown | `limit: 10000,` |
| be:docs/features/review-tables/automations/review-table-chat-answers.ts | 139 | 500 | unknown | no | not shown | `limit: 500,` |
| be:docs/features/review-tables/automations/review-table-chat-answers.ts | 167 | 10000 | unknown | no | not shown | `limit: 10000,` |
| be:docs/features/review-tables/automations/review-table-chat-answers.ts | 260 | 10000 | unknown | no | not shown | `limit: 10000,` |
