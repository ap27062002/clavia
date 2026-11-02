---
id: tasks-review.project-archive
kind: tasks-review
slice: slice.project-archive
reviewed_by: size-checker-1
verdict: pass
task_count: 3
range: 3 to 4
cost: 1 reader run, 41000 tokens, 14 minutes
judged: 62a4590eb88bf1a507fd9f18384ad2c164736f3b1d43d4c641a6f0195be4a06b
---

# Size check: slice.project-archive

## 1. Count against size
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md | yes |
| c.rows | rows to cover | 3 | 3 | yes |
| c.count | tasks | 3 | 3, inside 3 to 4 | yes |

## 2. Rows I opened
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | project.archive~task.s.reminder-due | task:archive-cancels-every-reminder | yes: the task removes the 200 cap | app:server/projects.py "cancelled" |

## 3. Send back
None: nothing to send back.
