---
id: task.archive
kind: action
thing: task
verb: archive
title: Archive a task
who_may: [actor.member]
started_from: [screen.task-board.archive]
started_by: []
touches: [task.l.reminder, project.l.tasks]
writes_fields: [task.f.archived]
writes_history: [kind.audit-log-kind.task]
edits_kinds: []
status: draft
old_ids: []
---

# Archive a task

## 1. What it does
A member archives a task from the board. The task leaves the active list but is kept.

## 2. Rules

#### task.archive.r.main · Archiving hides a task from the board
**When** a member archives a task, **the system shall** mark it archived and remove it from the active board.

```rule
id: task.archive.r.main
ears: event
uses: [task.f.archived]
cases: []
states: []
status: today
decision: none
questions: []
examples: [task.archive.x.main]
proofs: []
sources:
  - app:server/tasks.py:10 "task.archived = true"
```

#### task.archive.r.already-archived · Archiving twice is refused
**If** a task is already archived, **then the system shall** refuse the archive and show "This task is already archived."

```rule
id: task.archive.r.already-archived
ears: unwanted
uses: [task.f.archived]
cases: []
states: []
status: today
decision: none
questions: []
examples: [task.archive.x.twice]
proofs: []
sources:
  - app:server/tasks.py:14 "already archived"
```

## 3. Examples

```example
id: task.archive.x.main
rules: [task.archive.r.main]
case: main
states: []
given:
  - task T1 is active
when: a member archives T1
then:
  - T1 is archived and leaves the board
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| task.archive~task.l.reminder | task.l.reminder | block | archiving is refused while a reminder still waits to fire | task.archive.r.reminder-blocks | today | see task.archive.r.reminder-blocks |
| task.archive~project.l.tasks | project.l.tasks | keep | the project keeps the task, shown under its archived filter | task.archive.r.main | today | see task.archive.r.main |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.archive.k.same-time | same-time | n/a: one task, one lock |
| task.archive.k.copy | copy | n/a: tasks are not copied |
| task.archive.k.outside | outside | task.archive.x.main |
| task.archive.k.who-may | who-may | task.r.who-may |
| task.archive.k.time | time | n/a: the archive takes effect at once |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|

## 8. Open questions
