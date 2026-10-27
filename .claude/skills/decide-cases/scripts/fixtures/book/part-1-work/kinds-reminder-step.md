---
id: kind.reminder-step
kind: kinds
title: Reminder steps
status: draft
---

# Reminder steps

## 2. Kinds
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.reminder-step.email | `email` | Send email | built | n/a: sends only | n/a: none | yes | n/a: not a trigger | app:server.py:11 "project.steps = steps" |
| kind.reminder-step.wait | `wait` | Wait | built | n/a: waits only | n/a: none | no | n/a: not a trigger | app:server.py:11 "project.steps = steps" |
