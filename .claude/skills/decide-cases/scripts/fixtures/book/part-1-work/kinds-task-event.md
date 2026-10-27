---
id: kind.task-event
kind: kinds
title: Task events
status: draft
---

# Task events

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.task-event.done | `done` | Task done | built | n/a: a history row | n/a: none | no | n/a: a history row is not a trigger | app:server.py:9 "history.write(\"done\"" |
| kind.task-event.on-done | `on_done` | When a task is done | built | task.complete | n/a: none | yes | kind.task-event.done | app:server.py:9 "history.write(\"done\"" |
