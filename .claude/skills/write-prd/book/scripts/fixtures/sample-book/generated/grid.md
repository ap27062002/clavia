---
id: book.gen-grid
kind: generated
title: Grid
status: generated
---

# Grid

Made by `build.py`. Do not edit by hand.

Required pairs: 11. Full grid (every action x every link of its thing, in or out): 17 pairs, 12 not answered anywhere. The full grid is only counted.

| action | link, state or kind | why required | answer |
|---|---|---|---|
| label.delete | task.l.labels | end-of-life, link in | clear label.delete.r.untag |
| project.archive | label.l.scope-project | end-of-life, link in | unknown q.label-scope-archived |
| project.archive | task.l.project | end-of-life, link in | keep project.archive.r.tasks-stay |
| label.delete | task.l.labels | touches | clear label.delete.r.untag |
| project.archive | label.l.scope-project | touches | unknown q.label-scope-archived |
| project.archive | task.l.project | touches | keep project.archive.r.tasks-stay |
| task.create | task.l.labels | touches | keep n/a: nothing changes on the label |
| task.create | task.l.project | touches | block task.create.r.project-active |
| project.archive | task.s.reminder-due | part-way | clear project.archive.r.stop-reminders |
| project.create | task.s.reminder-due | part-way | n/a: a new project has no tasks yet n/a: nobody to reach |
| task.complete | task.s.reminder-due | part-way | clear task.complete.r.cancel-reminder |
