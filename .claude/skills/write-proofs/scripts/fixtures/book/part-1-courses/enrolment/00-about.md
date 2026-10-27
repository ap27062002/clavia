---
id: enrolment
kind: thing
title: Enrolment
status: draft
---

# Enrolment

## 1. What it is
A learner's place in a course.

## 4. Part-way states
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| enrolment.s.mid-course | mid-course | `current_lesson_id` | finishes the first lesson | finishes the last lesson | app:server/enrol.py:2 "current_lesson_id" |

## 9. Always-true rules

#### enrolment.r.place-moves-on · A learner's place moves past a deleted lesson
**When** the lesson a learner is on is deleted, **the system shall** move the learner's place to the next lesson.

```rule
id: enrolment.r.place-moves-on
ears: event
uses: [enrolment.s.mid-course]
cases: [in-progress]
states: [enrolment.s.mid-course]
status: today
decision: none
questions: []
examples: []
proofs: []
sources:
  - app:server/enrol.py:2 "current_lesson_id"
```
