---
id: dec.2026-01-10.lesson-delete-blocks-quiz
kind: decision
title: A lesson a quiz rule names cannot be deleted
status: agreed
---

# A lesson a quiz rule names cannot be deleted

## 1. Question
What happens when an admin deletes a lesson that a quiz rule names?

## 2. Choice

```decision
id: dec.2026-01-10.lesson-delete-blocks-quiz
question: What happens when an admin deletes a lesson that a quiz rule names?
options: [refuse the delete; delete and drop the rule]
chosen: refuse the delete
reason: a dropped rule lets learners skip lessons with no warning
door: two-way
decided_by: make-decisions agent
date: 2026-01-10
answers: [q.lesson-delete-quiz-rule]
changes: [lesson.delete~quiz.l.lesson]
slice: slice.lesson-delete-safe
```

## 3. Why
The reference product refuses.
