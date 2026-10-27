---
id: cases.label-untag-all
kind: cases
slice: slice.label-untag-all
change: chg.2026-10-18.task-fixture
status: done
---

# Cases: slice.label-untag-all

## 1. What changes
Label delete must untag every task, not the first 500. Steps and done rows change too.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| label.delete | label | delete | chg names label.delete.r.untag | yes |
| task.complete | task | update | chg names task.complete.r.notify | yes |
| project.edit-steps | project | update | chg names project.edit-steps.r.live | yes |
| label.update | label | update | writes label.f.kind | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| label.delete~task.l.labels | ripple | task.l.labels | clear | clear | every task loses the label, with paging past 500 | none | two-way | app:server.py:3 "limit=500" |
| task.complete~task.l.project | ripple | task.l.project | keep | keep | completing a task does not change its project | none | two-way | see task.complete~task.l.project |
| label.update~task.l.labels | field-link | task.l.labels | none | keep | a kind change keeps the label on its tasks | none | two-way | see label.delete.r.untag |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.edit-steps~task.s.reminder-due | part-way | task.s.reminder-due | new-for-all | old-for-started | people already waiting keep the steps they started with (o.01) | q.project-steps-for-started | one-way | see project.edit-steps.r.live |

## 5. Step kind rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.edit-steps~kind.reminder-step.email | step-kind | kind.reminder-step.email | none | unknown | an added email step may email people who already passed its place | q.project-steps-for-started | one-way | see project.edit-steps.r.live |

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| task.complete.k.fires-again | fires-again | kind.task-event.done | none | block | completing twice must not run the on-done trigger twice | none | two-way | see task.complete.r.notify |
| task.complete~task.history.events | history | task.history.events | copies task.f.title, task.f.assignee-email; personal task.f.assignee-email | clear | stop copying the email; keep the title | none | two-way | app:server.py:9 "history.write" |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| label.delete.k.same-time | other | label.delete | none | block | a task tagged during the untag pass must not keep a dead label | none | two-way | see label.delete.r.untag |

## 8. Questions

```question
id: q.project-steps-for-started
blocks: [project.edit-steps~task.s.reminder-due, project.edit-steps~kind.reminder-step.email]
ask: When steps change, do people already waiting keep their old steps?
options: [keep the old steps for people who started; give everyone the new steps]
recommended: keep the old steps for people who started
default_if_no_answer: keep the old steps for people who started
door: one-way
who: product owner
status: open
answer: none
```
