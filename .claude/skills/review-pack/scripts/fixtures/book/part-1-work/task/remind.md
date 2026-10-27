---
id: task.remind
kind: action
thing: task
verb: domain
title: Remind about a task
status: draft
---

# Remind about a task

## 2. Rules

```rule
id: task.remind.r.send-once
ears: event
status: today
```

```rule
id: task.remind.r.skip-done
ears: event
status: today
```

```proof
id: proof.remind-skips-done-task
rules: [task.remind.r.skip-done]
```
