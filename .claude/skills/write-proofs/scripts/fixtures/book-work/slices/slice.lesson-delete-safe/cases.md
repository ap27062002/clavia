---
id: cases.lesson-delete-safe
kind: cases
slice: slice.lesson-delete-safe
change: chg.2026-01-09.lesson-delete-safe
status: draft
---

# Cases: slice.lesson-delete-safe

## 1. What changes
A lesson a quiz rule names can no longer be deleted.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| lesson.delete | lesson | delete | chg names lesson.delete.r.removes-lesson | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| lesson.delete~quiz.l.lesson | end-of-life | quiz.l.lesson | clear | block | a quiz rule must not name a gone lesson | q.lesson-delete-quiz-rule | two-way | see lesson.delete~quiz.l.lesson |
| lesson.delete~progress-event.l.lesson | end-of-life | progress-event.l.lesson | keep | keep | history stays | none | two-way | see lesson.delete~progress-event.l.lesson |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| lesson.delete~enrolment.s.mid-course | part-way | enrolment.s.mid-course | keep | keep | the place moves to the next lesson | none | two-way | see lesson.delete~enrolment.s.mid-course |

## 5. Step kind rows
None: no kinds are edited.

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| lesson.delete~progress-event.history.steps | history | progress-event.history.steps | copies lesson.f.title | copy | the title stays readable | none | two-way | see progress-event.history.steps |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| lesson.delete.k.same-time | other | lesson.delete | unknown | unknown | a learner may be inside the lesson | q.lesson-delete-while-learning | one-way | see lesson.delete.k.same-time |
| lesson.delete.k.copy | other | lesson.delete | n/a | n/a: a deleted lesson cannot be copied | nothing to copy | none | two-way | see lesson.delete.k.copy |

## 8. Questions

```question
id: q.lesson-delete-quiz-rule
blocks: [lesson.delete~quiz.l.lesson]
ask: What happens when an admin deletes a lesson a quiz rule names?
options: [refuse; delete and drop the rule]
default_if_no_answer: refuse
door: two-way
who: product owner
status: open
answer: none
```

```question
id: q.lesson-delete-while-learning
blocks: [lesson.delete.k.same-time]
ask: A learner is inside the lesson when it is deleted. What do they see?
options: [they finish it; they are sent to the next lesson at once]
default_if_no_answer: they finish it
door: one-way
who: product owner
status: open
answer: none
```
