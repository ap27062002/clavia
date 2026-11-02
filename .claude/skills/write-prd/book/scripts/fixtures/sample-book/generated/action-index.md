---
id: book.gen-action-index
kind: generated
title: Action index
status: generated
---

# Action index

Made by `build.py`. Do not edit by hand.

| action | verb | feature | started from | where the code starts it | history it writes | triggers that listen | page |
|---|---|---|---|---|---|---|---|
| label.delete | delete | feat.labels.scope.delete | screen.label-admin.delete | screen.label-admin.delete | none | none | part-2-labels/label/delete.md |
| project.archive | archive | feat.tasks.scope.projects | screen.project-list.archive | screen.project-list.archive | none | none | part-1-work/project/archive.md |
| project.create | create | feat.tasks.scope.projects | screen.project-list.new-project | screen.project-list.new-project | none | none | part-1-work/project/create.md |
| task.complete | domain | feat.tasks.scope.tasks | screen.task-board.mark-done | screen.task-board.mark-done | kind.task-event.done | none | part-1-work/task/complete.md |
| task.create | create | feat.tasks.scope.tasks | screen.task-board.add-task | screen.task-board.add-task | kind.task-event.created | none | part-1-work/task/create.md |
| task.remind | domain | feat.tasks.scope.reminders | actor.reminder-timer | send-reminders | kind.task-event.reminded | none | part-1-work/task/remind.md |
