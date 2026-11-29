---
id: tasks.lb-1326-deal-team-remove-and-requester-reads
kind: tasks
slice: slice.lb-1326-deal-team-remove-and-requester-reads
change: chg.2026-11-30.lb-1326-deal-team-remove-and-requester-reads
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1326-deal-team-remove-and-requester-reads

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | Change Deal Team: split the caller test; remove only for the assignee or a legal requester; refuse with nothing written | automation (backend), 6add009bf14ba609d4f885d9 v44 | c.who-may-remove, c.requester-not-legal, c.assignee-removes | proof.lb1326-only-the-assignee-or-a-legal-requester-removes | done on QA (Harshal Kotti) |
| task.2 | Change Deal Team: UNSET properties.assigneeName with the assignee | automation (backend), same | c.assignee-removed | proof.lb995-taking-the-assignee-off-the-deal-team-unassigns | done on QA |
| task.3 | List Activity (gated): askerRequestId for the deal team too | automation (backend), 6ae7293a2d67f044dba61625 v32 | c.member-reads, c.stranger-reads | proof.lb1291-a-deal-team-member-reads-legals-reply | done on QA |
| task.4 | exports, book, feature doc | repo | all | — | this PR |
