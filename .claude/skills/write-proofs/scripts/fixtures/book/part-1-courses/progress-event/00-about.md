---
id: progress-event
kind: thing
title: Progress event
status: draft
---

# Progress event

## 1. What it is
One history row each time a learner finishes a lesson.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| progress-event.l.lesson | lesson | `lesson_id` | one | nothing | id only | keep lesson.delete.r.removes-lesson | n/a: no archive | n/a: no merge | n/a: no copy | app:server/progress.py:3 "lesson_id" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| progress-event.history.steps | lesson.delete | one row per finished lesson | lesson.f.title | yes: the row keeps the title | 365 days | app:server/progress.py:5 "title" |

## 9. Always-true rules

#### progress-event.r.keeps-title · A progress row keeps the lesson title
**When** a lesson is deleted, **the system shall** keep every progress row of it, with the title it copied.

```rule
id: progress-event.r.keeps-title
ears: event
uses: [progress-event.l.lesson]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: []
proofs: []
sources:
  - app:server/progress.py:5 "title"
```
