---
id: book.gen-points-at-me
kind: generated
title: Points at me
status: generated
---

# Points at me

Made by `build.py`. Do not edit by hand.

For each thing: every link that points at it, what each end-of-life action does to that link, and every action row that reaches people in its part-way states.

## label
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| task.l.labels | task | id only | clear label.delete.r.untag | n/a: labels have no archive | n/a: labels are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| project.archive~label.l.scope-project | unknown | q.label-scope-archived |

## project
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| label.l.scope-project | label | id only | n/a: projects are never deleted | unknown q.label-scope-archived | n/a: projects are never merged |
| task.l.project | task | project.f.status | n/a: projects are never deleted | keep project.archive.r.tasks-stay | n/a: projects are never merged |

## task
| link | held by | depends on | if deleted | if archived | if merged |
|---|---|---|---|---|---|
| label.l.scope-task | label | id only | n/a: tasks are never deleted | n/a: tasks have no archive | n/a: tasks are never merged |

Actions of other things that change links this thing holds:

| ripple row | answer | rule |
|---|---|---|
| label.delete~task.l.labels | clear | label.delete.r.untag |
| project.archive~task.l.project | keep | project.archive.r.tasks-stay |

Actions that reach people in this thing's part-way states:

| part-way row | answer | rule |
|---|---|---|
| project.archive~task.s.reminder-due | clear | project.archive.r.stop-reminders |
| project.create~task.s.reminder-due | n/a: a new project has no tasks yet | n/a: nobody to reach |
| task.complete~task.s.reminder-due | clear | task.complete.r.cancel-reminder |
