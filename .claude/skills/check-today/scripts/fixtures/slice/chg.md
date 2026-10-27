---
id: chg.2026-01-21.task-reopen
kind: change
title: A member reopens a done task
slice: slice.task-reopen
status: open
---

# A member reopens a done task

## 1. Why
Members mark tasks done by mistake and cannot undo it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| task.reopen | added | part-1-work/task/reopen.md | the new action; why: request, t.05 |
| task.reopen~task.s.reminder-due | added | part-1-work/task/reopen.md | what a reopen does to a cleared reminder; why: t.02, h.03 |
| task.s.done | changed | part-1-work/task/00-about.md | leaves by task.reopen, so not final; why: t.05 |
| task.complete.r.cancel-reminder | changed | part-1-work/task/complete.md | cite remind version 4; why: d.01 |

## 3. New and changed rows in full

```change
id: chg.2026-01-21.task-reopen
why: members mark tasks done by mistake
decisions: []
added: [task.reopen, task.reopen~task.s.reminder-due]
changed: [task.s.done, task.complete.r.cancel-reminder]
removed: []
```

The new action, for decide-cases to list its rows:

```page
id: task.reopen
thing: task
verb: update
touches: [project.l.pinned-task]
writes_fields: [task.f.status]
writes_history: []
edits_kinds: []
```

### part-1-work/task/00-about.md, 3. States

| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| task.s.done | Done | finished | `status = done` | task.complete | task.reopen | no | app:server/tasks.py:12 "status" |

### part-1-work/task/complete.md, 2. Rules

#### task.complete.r.cancel-reminder · Done cancels the reminder
**When** a task is marked done, **the system shall** clear its reminder, and the reminder job shall skip it.
Only the source changes: `app:flows/remind_4.json:4 "where status is open and reminder_at has passed"`.

### part-1-work/task/reopen.md, 5. People part way through

| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| task.reopen~task.s.reminder-due | task.s.reminder-due | unknown | decided in decide-cases (o.01, q.task-reopen-reminder) | n/a: no rule until decided | unknown | n/a: not built yet |

Answers for the added rows are decided in decide-cases (o.01, o.02).
