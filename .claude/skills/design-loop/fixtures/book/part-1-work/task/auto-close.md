---
id: task.auto-close
kind: action
thing: task
verb: update
title: Auto-close a task after its due date
who_may: [actor.system]
started_from: [automation.auto-close-timer]
started_by: []
touches: [task.l.reminder]
writes_fields: [task.f.closed]
writes_history: [kind.audit-log-kind.task]
edits_kinds: []
status: draft
old_ids: []
---

# Auto-close a task after its due date

## 1. What it does
A nightly timer closes a task that is 30 days past its due date. No screen starts this.

## 2. Rules

#### task.auto-close.r.main · A stale task closes itself
**When** a task is 30 days past due, **the system shall** close it and cancel its reminder.

```rule
id: task.auto-close.r.main
ears: event
uses: [task.f.closed]
cases: []
states: []
status: today
decision: none
questions: []
examples: [task.auto-close.x.main]
proofs: []
sources:
  - app:server/tasks.py:40 "closed = true"
```

## 3. Examples

```example
id: task.auto-close.x.main
rules: [task.auto-close.r.main]
case: main
states: []
given:
  - task T2 is 31 days past due
when: the nightly timer runs
then:
  - T2 is closed
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| task.auto-close~task.l.reminder | task.l.reminder | clear | the waiting reminder is cancelled | task.auto-close.r.main | today | see task.auto-close.r.main |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.auto-close.k.same-time | same-time | n/a: one timer, one lock |
| task.auto-close.k.copy | copy | n/a: not a copy action |
| task.auto-close.k.outside | outside | task.auto-close.x.main |
| task.auto-close.k.who-may | who-may | n/a: system only |
| task.auto-close.k.time | time | n/a: runs at the nightly tick |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|

## 8. Open questions
