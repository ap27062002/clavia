---
id: dec.2026-01-20.archive-checks-before-send
kind: decision
title: The reminder job checks the project just before it sends
status: agreed
---

# The reminder job checks the project just before it sends

## 2. Choice

```decision
id: dec.2026-01-20.archive-checks-before-send
question: If a project is archived while the reminder job runs, may one reminder still go?
options: [yes, one may still go; no, the job checks the project just before it sends]
chosen: no, the job checks the project just before it sends
reason: the target book says an archived project sends nothing, and the check costs one read per send
door: two-way
decided_by: agent case-decider
date: 2026-01-20
answers: []
changes: [project.archive.r.stop-reminders]
may_change_if: the extra read slows the job past 5 minutes
```
