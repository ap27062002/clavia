---
id: project.archive
kind: action
thing: project
verb: archive
title: Archive a project
status: draft
---

# Archive a project

## 2. Rules

```rule
id: project.archive.r.stop-reminders
ears: event
status: today
```

```rule
id: project.archive.r.keep-tasks
ears: event
status: today
```
