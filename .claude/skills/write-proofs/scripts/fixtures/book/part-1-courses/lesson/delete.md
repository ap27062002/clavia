---
id: lesson.delete
kind: action
thing: lesson
verb: delete
title: Delete a lesson
who_may: [actor.admin]
started_from: [screen.lesson-list.delete]
touches: [quiz.l.lesson, progress-event.l.lesson]
writes_fields: []
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Delete a lesson

## 1. What it does
An admin deletes a lesson from the lesson list.

## 2. Rules

#### lesson.delete.r.removes-lesson · Delete removes the lesson row
**When** an admin deletes a lesson, **the system shall** remove its row.

```rule
id: lesson.delete.r.removes-lesson
ears: event
uses: [lesson.f.title]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [lesson.delete.x.gone]
proofs: []
sources:
  - app:server/lessons.py:9 "db.delete("
```

## 3. Examples

```example
id: lesson.delete.x.gone
rules: [lesson.delete.r.removes-lesson]
case: link
states: []
given:
  - lesson L1 exists
when: an admin deletes L1
then:
  - L1 is gone from the lesson list
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| lesson.delete~quiz.l.lesson | quiz.l.lesson | clear | the quiz rule still names the gone lesson | lesson.delete.r.removes-lesson | today | see lesson.delete.r.removes-lesson |
| lesson.delete~progress-event.l.lesson | progress-event.l.lesson | keep | progress rows keep the id | progress-event.r.keeps-title | today | see lesson.delete.r.removes-lesson |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| lesson.delete~enrolment.s.mid-course | enrolment.s.mid-course | keep | the learner's place moves to the next lesson | enrolment.r.place-moves-on | today | see lesson.delete.r.removes-lesson |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| lesson.delete.k.same-time | same-time | q.lesson-delete-while-learning |
| lesson.delete.k.copy | copy | n/a: a deleted lesson cannot be copied |

## 7. Screen text that must match
None: no screen text.

## 8. Open questions
None: the questions are in the slice.
