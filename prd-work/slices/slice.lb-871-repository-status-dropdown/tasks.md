---
id: tasks.lb-871-repository-status-dropdown
kind: tasks
slice: slice.lb-871-repository-status-dropdown
change: chg.2026-11-16.lb-871-repository-status-dropdown
planned_by: lb-871-app-builder
status: draft
---

# Tasks: slice.lb-871-repository-status-dropdown

## 1. Tasks
| id | task | layer | rows | proof | status |
|---|---|---|---|---|---|
| task.1 | Update and Get readers: the `status` op, statusSet / statusSetOn / statusWorkedOut, confirmStatus, confirmFor | page (frontend) | c.old-server, c.both-warnings | unit tests in app/src/data/repository.test.ts | done (PR #700) |
| task.2 | Status dropdown: three pickable choices and the hand-set note | page (frontend) | c.viewer-read-only, c.pick-current, c.pick-the-dates-own, c.terminated-clears-hand-set | app/src/clavia/repository/RepositoryDocumentPage.status.dom.test.ts | done (PR #700) |
| task.3 | The held-back save's dialog by kind: Status, erase, or both | page (frontend) | c.end-date-clears-hand-set, c.both-warnings, c.old-server | the same DOM test | done (PR #700) |
| task.4 | Entity fields and the Update / Get / List / Timer / Delete helpers | automation (backend) | c.end-date-clears-hand-set, c.renewal-clears-hand-set, c.hand-set-expired-no-clock, c.active-before-end-yields, c.active-after-end-stays, c.who-set-it | prd-work/notes/lb-871-backend-prompt.md §8, rows 1 to 17 | built separately on QA |
| task.5 | Browser test on QA, once task.4 is deployed | test | every row | qa-2026-11-17/README.md | done, 12 of 12 pass; viewer and double warning covered by the DOM test |
