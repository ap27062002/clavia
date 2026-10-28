---
id: chg.2026-02-01.archive-cancels-all
kind: change
title: Archive cancels the reminders of every task, not only the first page
status: open
slice: slice.project-archive
---

# Archive cancels the reminders of every task, not only the first page

## 1. Why
The archive reads only the first 200 tasks of a project, so big projects still send reminders.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| project.archive.r.stop-reminders | changed | part-1-work/project/archive.md | every task, not the first 200 |

## 3. New and changed rows in full

```change
id: chg.2026-02-01.archive-cancels-all
why: big projects still send reminders after an archive
decisions: []
added: []
changed: [project.archive.r.stop-reminders]
removed: []
```
