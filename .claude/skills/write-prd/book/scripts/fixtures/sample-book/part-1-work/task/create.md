---
id: task.create
kind: action
thing: task
verb: create
title: Add a task
feature: feat.tasks.scope.tasks
who_may: [actor.member]
started_from: [screen.task-board.add-task]
touches: [task.l.project, task.l.labels]
writes_fields: [task.f.title, task.f.project, task.f.assignee-email, task.f.due-at, task.f.labels, task.f.reminder-state]
writes_history: [kind.task-event.created]
edits_kinds: []
reads: [project, label]
status: draft
old_ids: []
---

# Add a task

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/task-create.md](../../answers/task-create.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A member chooses Add task on a project's board and fills in a title, a person and, if they want, a due date and labels.

## 2. Rules

#### task.create.r.project-active · No new tasks in an archived project
**If** the project is archived, **the system shall** refuse to add the task and say that the project is archived.

```rule
id: task.create.r.project-active
ears: unwanted
uses: [task.l.project, project.f.status]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [task.create.x.archived-project, task.create.x.with-due-date]
proofs: []
sources:
  - app:server/tasks.py "project is archived"
```

#### task.create.r.reminder-set · A due date sets a reminder
**When** a task is added with a due date, **the system shall** set its reminder state to due, so the reminder job picks it up.

```rule
id: task.create.r.reminder-set
ears: event
uses: [task.f.due-at, task.f.reminder-state]
cases: [time]
states: []
status: today
decision: none
questions: []
examples: [task.create.x.with-due-date]
proofs: []
sources:
  - app:server/tasks.py "reminder_state"
```

#### task.create.r.lands-in-project · A new task goes in the board's project
**When** a member adds a task on a project's board, **the system shall** put it in that project; the form offers no other project and no task sits outside one.

```rule
id: task.create.r.lands-in-project
ears: event
uses: [task.l.project]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [task.create.x.with-due-date]
sources:
  - app:server/tasks.py "Tasks live in one project."
```

## 3. Examples

```example
id: task.create.x.archived-project
rules: [task.create.r.project-active]
case: link
states: []
given:
  - project P1 is archived
when: a member adds a task to P1
then:
  - no task is made
  - the screen says the project is archived
proof: none
```

```example
id: task.create.x.with-due-date
rules: [task.create.r.reminder-set, task.create.r.project-active, task.create.r.lands-in-project]
case: time
states: []
given:
  - project P1 is active
when: a member adds task T1 for Ana, due on Friday at 09:00
then:
  - T1 is added in P1
  - the reminder state of T1 is due
  - read back: the task board, opened again, lists T1 with its due date
  - the reminder job picks T1 up on Friday soon after 09:00
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| task.create~task.l.project | task.l.project | block | an archived project refuses the new task | task.create.r.project-active | today | see task.create.r.project-active |
| task.create~task.l.labels | task.l.labels | keep | each label is only pointed at and does not change | n/a: nothing changes on the label | today | app:server/tasks.py "label_id" |

## 5. People part way through
None: no reach row names this thing. A new task with a due date starts to wait; see task.create.r.reminder-set.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.create.k.same-time | same-time | n/a: two adds make two tasks |
| task.create.k.copy | copy | n/a: tasks are never copied |
| task.create.k.outside | outside | n/a: nothing leaves the app when a task is added |
| task.create.k.who-may | who-may | project.r.who-may |
| task.create.k.time | time | task.create.r.reminder-set |
| task.create.k.lands-where | lands-where | task.create.r.lands-in-project |
| task.create.k.empty-input | empty-input | n/a: the Add task form keeps Add turned off while the title is blank |
| task.create.k.deleted-link | deleted-link | n/a: projects are archived, never deleted; the archived case has its own rule |
| task.create.k.read-cap | read-cap | n/a: the label picker reads the labels of one project, and a project holds at most 50 labels |
| task.create.k.server-check | server-check | project.r.who-may |
| task.create.k.lost-answer | lost-answer | project.r.lost-answer-looks-again |

## 7. Screen text that must match
None: the screen says Add task and promises nothing more.

## 8. Open questions
None: nothing is open.
