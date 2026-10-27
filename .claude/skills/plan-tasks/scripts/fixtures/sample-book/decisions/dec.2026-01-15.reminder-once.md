---
id: dec.2026-01-15.reminder-once
kind: decision
title: A task gets one reminder, never more
status: agreed
---

# A task gets one reminder, never more

## 1. Question
Should a task with a due date get one reminder, or one each day until it is done?

## 2. Choice

```decision
id: dec.2026-01-15.reminder-once
question: Should a task get one reminder or a daily reminder?
options: [one reminder; one reminder each day until done]
chosen: one reminder
reason: daily emails were seen as noise in the first trial
door: two-way
decided_by: product owner
date: 2026-01-15
answers: []
changes: [task.remind.r.send-once]
may_change_if: people often miss due dates
```

## 3. Why
In the first trial, most people turned daily emails off within a week.
