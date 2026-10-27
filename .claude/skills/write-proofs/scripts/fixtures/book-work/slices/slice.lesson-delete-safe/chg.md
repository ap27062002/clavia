---
id: chg.2026-01-09.lesson-delete-safe
kind: change
title: Deleting a lesson must not break quizzes or history
status: open
---

# Deleting a lesson must not break quizzes or history

## 1. Why
Admins deleted lessons that quiz rules named. Learners skipped lessons.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| lesson.delete.r.in-use-refused | added | part-1-courses/lesson/delete.md | refuse when a quiz rule names the lesson |
| lesson.delete.r.removes-lesson | changed | part-1-courses/lesson/delete.md | only an unused lesson is removed |

## 3. New and changed rows in full

```change
id: chg.2026-01-09.lesson-delete-safe
why: admins deleted lessons that quiz rules named
decisions: []
added: [lesson.delete.r.in-use-refused]
changed: [lesson.delete.r.removes-lesson]
removed: []
```
