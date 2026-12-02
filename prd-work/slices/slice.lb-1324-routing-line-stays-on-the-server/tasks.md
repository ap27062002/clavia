---
id: tasks.lb-1324-routing-line-stays-on-the-server
kind: tasks
slice: slice.lb-1324-routing-line-stays-on-the-server
change: chg.2026-12-01.lb-1324-routing-line-stays-on-the-server
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1324-routing-line-stays-on-the-server

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | outside-legal fetch: a line the reader wrote, or Clavia wrote for them, comes back only when it is not marked internal or has replyTo | automation (backend), 6ae7293a2d67f044dba61625 v35, deploy 19 | c.requester-routing-line, c.requester-old-routing-line, c.requester-keeps-own-reply, c.requester-keeps-own-unmarked, c.internal-naming-nobody | proof.the-routing-line-never-reaches-a-reader-outside-legal | done on QA |
| task.2 | put back LB-1291's deal-team line lost in the 30 Nov sync | automation (backend), same | c.deal-team | proof.the-routing-line-never-reaches-a-reader-outside-legal | done on QA |
| task.3 | legal and refusals unchanged | automation (backend), same | c.legal, c.stranger, c.not-found, c.empty, c.paging | proof.the-routing-line-never-reaches-a-reader-outside-legal | done on QA |
| task.4 | export, book, feature doc | repo | all | — | this PR |
