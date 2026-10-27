---
id: task.complete
kind: action
thing: task
verb: update
title: Mark a task done
who_may: [actor.member]
started_from: [screen.task-board.mark-done]
touches: [project.l.pinned-task]
writes_fields: [task.f.status, task.f.reminder-at]
writes_history: [task.history.done]
edits_kinds: []
status: draft
old_ids: []
---

# Mark a task done

## 1. What it does
A member presses Mark done. The task is done and its reminder is cancelled.

## 2. Rules

#### task.complete.r.cancel-reminder · Done cancels the reminder
**When** a task is marked done, **the system shall** clear its reminder, and the reminder job shall skip it.

```rule
id: task.complete.r.cancel-reminder
ears: event
uses: [task.f.reminder-at]
cases: []
states: [task.s.reminder-due]
status: today
decision: none
questions: []
examples: [task.complete.x.reminder-gone]
proofs: []
sources:
  - app:flows/remind_3.json:4 "send the reminder email"
```

## 3. Examples

```example
id: task.complete.x.reminder-gone
rules: [task.complete.r.cancel-reminder]
case: time
states: [task.s.reminder-due]
given:
  - task T1 has a reminder at 9:00
when: Ana marks T1 done at 8:00
then:
  - no reminder goes at 9:00
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| task.complete~project.l.pinned-task | project.l.pinned-task | keep | a done task stays pinned | n/a: no rule needed | today | app:server/tasks.py:3 "pinned.task_ids" |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| task.complete~task.s.reminder-due | task.s.reminder-due | clear | the reminder is cancelled | task.complete.r.cancel-reminder | today | see task.complete.r.cancel-reminder |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.complete.k.same-time | same-time | n/a: marking done twice changes nothing |

## 7. Screen text that must match
None: the button says Mark done and nothing more.

## 8. Open questions
```question
id: q.task-complete-same-time-noop
blocks: [task.complete.k.same-time]
ask: Should marking an already-done task done again write anything at all?
options: [write nothing; write a duplicate history row]
recommended: write nothing
default_if_no_answer: wait
door: one-way
who: product owner
status: answered
answer: write nothing
```
