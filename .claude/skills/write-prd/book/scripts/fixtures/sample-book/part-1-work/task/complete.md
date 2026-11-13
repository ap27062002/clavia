---
id: task.complete
kind: action
thing: task
verb: domain
title: Mark a task done
feature: feat.tasks.scope.tasks
who_may: [actor.member]
started_from: [screen.task-board.mark-done]
touches: []
writes_fields: [task.f.done, task.f.reminder-state]
writes_history: [kind.task-event.done]
edits_kinds: []
reads: []
status: draft
old_ids: []
---

# Mark a task done

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/task-complete.md](../../answers/task-complete.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A member chooses Mark done on a task card. The task is finished and leaves the open column.

## 2. Rules

#### task.complete.r.cancel-reminder · A done task gets no reminder
**When** a task is marked done, **the system shall** cancel its reminder if it still waits, so its person gets no email about finished work.

```rule
id: task.complete.r.cancel-reminder
ears: event
uses: [task.f.reminder-state]
cases: [in-progress]
states: [task.s.reminder-due]
status: today
decision: none
questions: []
examples: [task.complete.x.reminder-cancelled]
proofs: []
sources:
  - app:server/tasks.py "cancelled"
```

## 3. Examples

```example
id: task.complete.x.reminder-cancelled
rules: [task.complete.r.cancel-reminder]
case: in-progress
states: [task.s.reminder-due]
given:
  - task T1 is due on Friday and waits for its reminder
when: Ana marks T1 done on Thursday
then:
  - the reminder of T1 is cancelled
  - Ana gets no email on Friday
  - read back: the task board, opened again, shows T1 in the done column
proof: none
```

## 4. Ripple
None: marking a task done changes no link.

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| task.complete~task.s.reminder-due | task.s.reminder-due | clear | the reminder is cancelled | task.complete.r.cancel-reminder | today | see task.complete.r.cancel-reminder |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.complete.k.same-time | same-time | q.done-while-sending |
| task.complete.k.copy | copy | n/a: tasks are never copied |
| task.complete.k.outside | outside | task.complete.x.reminder-cancelled |
| task.complete.k.who-may | who-may | project.r.who-may |
| task.complete.k.time | time | n/a: the change takes effect at once |
| task.complete.k.changed-while-open | changed-while-open | n/a: the card shows only the done flag, and the board reloads every card after any write |
| task.complete.k.input-while-busy | input-while-busy | n/a: Mark done turns off until the call ends |
| task.complete.k.empty-input | empty-input | n/a: Mark done takes no input; it acts on the card it sits on |
| task.complete.k.deleted-link | deleted-link | n/a: the app never deletes a project, only archives it, so a task's project is always there |
| task.complete.k.server-check | server-check | project.r.who-may |
| task.complete.k.outside-value | outside-value | n/a: marking a task done cancels a reminder and sends no value out |
| task.complete.k.outside-must-not-hold | outside-must-not-hold | n/a: marking a task done cancels a reminder and sends nothing out |

## 7. Screen text that must match
None: the screen says Mark done and promises nothing more.

## 8. Open questions

```question
id: q.done-while-sending
blocks: [task.complete.k.same-time]
ask: If the reminder job is sending a task's reminder at the moment its person marks it done, may that one email still go?
options: [yes, one email may still go (recommended); no, the job reads the done flag again just before it sends]
default_if_no_answer: yes, one email may still go
door: two-way
level: edge
who: product owner
status: open
answer: none
```
