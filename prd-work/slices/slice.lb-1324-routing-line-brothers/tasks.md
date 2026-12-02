---
id: tasks.lb-1324-routing-line-brothers
kind: tasks
slice: slice.lb-1324-routing-line-brothers
change: chg.2026-12-01.lb-1324-routing-line-brothers
planned_by: lb-build
status: done
---

# Tasks: slice.lb-1324-routing-line-brothers

| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | Get Request n_assemble: a line the reader wrote, or Clavia wrote for them, is kept only when it is not marked internal or has replyTo | automation (backend), 6adca357a9322f77ca4a339d v43, deploy 34 | c.gr-requester, c.gr-real-routing, c.gr-old-routing, c.gr-legal, c.gr-not-found | proof.the-routing-line-never-reaches-a-reader-outside-legal | done on QA |
| task.2 | Before Turn n_brief and n_note: the same test in lineSeen | automation (backend), 6adcef0b3eb44e40e00be9a4 | c.bt-requester, c.bt-legal, c.bt-later-turn | proof.the-routing-line-never-reaches-a-reader-outside-legal | blocked: hp.bt-compiler, needs-backend |
| task.3 | export, book, feature doc | repo | all | none | this PR |
