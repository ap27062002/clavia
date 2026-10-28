---
id: tasks.project-archive
kind: tasks
slice: slice.project-archive
change: chg.2026-02-01.archive-cancels-all
planned_by: task-planner-1
status: draft
---

# Tasks: slice.project-archive

## 1. Size
| measure | value | source |
|---|---|---|
| feature | feat.tasks | features.md row; its part part-1-work holds project.archive |
| depth | full | features.md |
| rows to cover | 3 | cases.md, chg.md and the decisions, counted by script |
| rows that need no build | 1 | section 4 |
| rows to build | 2 | rows to cover minus section 4 |
| proofs | 2 | proofs.md |
| build items | 1 | section 2 |
| layers | 1 | automation |
| data moves | 0 | section 2 |
| rows per task at most | 3 | full depth |
| range | 3 to 4 | weigh.py, the size sum in SKILL.md |
| first range | 3 to 4 | size-first.json |

## 2. Build items
| entity | layer | why it is touched | source | inventory id |
|---|---|---|---|---|
| automation: Project CRUD | automation | the archive reads only the first 200 tasks before it cancels reminders | app:server/projects.py:18 "limit=200" | project-crud |

## 3. Tasks
| id | task | side | entity | rows | proofs | needs | layer | agent | scale | waits on |
|---|---|---|---|---|---|---|---|---|---|---|
| task:archive-cancels-every-reminder | the archive cancels the waiting reminder of every task in the project, not only the first 200 | backend | automation: Project CRUD | project.archive~task.s.reminder-due, project.archive.r.stop-reminders | proof.archive-stops-reminder | none | automation | nebula:automation-agent | paging: read the project's tasks 200 at a time until a page comes back short | none |
| task:test-archive-stops-every-reminder | a test run archives a project of 250 waiting tasks and reads that no task is still waiting for a reminder | test | test: archive a project of 250 waiting tasks | project.archive.r.stop-reminders | proof.archive-stops-reminder | task:archive-cancels-every-reminder | test | nebula:automation-agent | 250 tasks, so the test crosses the old 200 limit | none |
| task:recheck-archive-keeps-project | a screen test archives a project and sees its tasks still name it | test | test: archived project keeps its tasks | project.archive~task.l.project | proof.archive-keeps-project | task:archive-cancels-every-reminder | test | nebula:test-author-agent | none: one project, three tasks | none |

## 4. Rows that need no build
| row | why no build | source | input that makes it run | test task |
|---|---|---|---|---|
| project.archive~task.l.project | the code already keeps the project id on every task; the change does not touch it | see project.archive.r.tasks-stay | archive project P1, which has 3 open tasks | task:recheck-archive-keeps-project |

## 5. Read limits
<!-- start.py fills limit, where and reads. The planner fills handled by. -->
| limit | where | reads | handled by |
|---|---|---|---|
| 200 | app:server/projects.py:18 | task | task:archive-cancels-every-reminder |

## 6. Notes for the person
<!-- One line each: tasks that wait on a one-way door (data moves, deletes, people part way through);
     a depth that is only proposed; a range that changed after the first weigh, and why. -->
None: nothing for the person yet.
