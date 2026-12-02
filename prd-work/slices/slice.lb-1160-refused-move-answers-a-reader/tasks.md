---
id: tasks.lb-1160-refused-move-answers-a-reader
kind: tasks
slice: slice.lb-1160-refused-move-answers-a-reader
change: chg.2026-11-30.lb-1160-refused-move-answers-a-reader
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1160-refused-move-answers-a-reader

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | Update Field gate: work out may_read by the gated read's test and hand back the request without portalToken; the refusal answers it only when may_read is yes | automation (backend), 6adca4097922217b4163b717 v56, deploy 40 | c.requester-refused, c.deal-team-refused, c.stranger-refused, c.stranger-other-field, c.draft, c.deleted, c.channel-masked | proof.a-refused-status-move-answers-the-request-to-a-reader-only | done on QA |
| task.2 | allowed moves and later refusals unchanged | automation (backend), same | c.assignee-allowed, c.fault-after-gate | proof.a-refused-status-move-answers-the-request-to-a-reader-only | done on QA |
| task.3 | exports, book, feature doc | repo | all | — | this PR |
