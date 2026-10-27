---
id: chg.2026-01-19.archive-reminders-book
kind: change
title: The book says what happens to a reminder the job already picked
status: done
---

# The book says what happens to a reminder the job already picked

## 1. Why
An archived project still sent a reminder the job had picked before the archive. The book said nothing about it, so the bug was a book bug.

## 3. New and changed rows in full

```change
id: chg.2026-01-19.archive-reminders-book
why: the book said nothing about reminders already picked by the job
decisions: []
added: []
changed: [project.archive.r.stop-reminders, task.remind.r.skip-done]
removed: []
```
