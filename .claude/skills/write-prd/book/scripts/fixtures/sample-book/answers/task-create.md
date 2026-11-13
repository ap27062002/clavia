---
id: book.answer-task-create
kind: generated
title: What happens when someone does this: Add a task
status: generated
---

# What happens when: Add a task

Action `task.create`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-work/task/create.md](../part-1-work/task/create.md).

## In short

- **Who may:** Member (`actor.member`).
- **Started from:** "Add task" on Task board (top of the board).
- **Where the code starts it:** `screen.task-board.add-task`.
- **Its own rules:** 3 (3 today).
- **Linked things it reaches:** 2 rows. **People part way through:** 0 rows.
- **At a glance:** task.l.labels → keep; task.l.project → block. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A member chooses Add task on a project's board and fills in a title, a person and, if they want, a due date and labels.

(from [part-1-work/task/create.md](../part-1-work/task/create.md))

## 2. Rules it follows

#### task.create.r.project-active · No new tasks in an archived project
**If** the project is archived, **the system shall** refuse to add the task and say that the project is archived.
- Status: today.
- Example task.create.x.archived-project: Given project P1 is archived. When a member adds a task to P1. Then no task is made; the screen says the project is archived.
- Example task.create.x.with-due-date: Given project P1 is active. When a member adds task T1 for Ana, due on Friday at 09:00. Then T1 is added in P1; the reminder state of T1 is due; read back: the task board, opened again, lists T1 with its due date; the reminder job picks T1 up on Friday soon after 09:00.

#### task.create.r.reminder-set · A due date sets a reminder
**When** a task is added with a due date, **the system shall** set its reminder state to due, so the reminder job picks it up.
- Status: today.
- Example task.create.x.with-due-date: Given project P1 is active. When a member adds task T1 for Ana, due on Friday at 09:00. Then T1 is added in P1; the reminder state of T1 is due; read back: the task board, opened again, lists T1 with its due date; the reminder job picks T1 up on Friday soon after 09:00.

#### task.create.r.lands-in-project · A new task goes in the board's project
**When** a member adds a task on a project's board, **the system shall** put it in that project; the form offers no other project and no task sits outside one.
- Status: today.
- Example task.create.x.with-due-date: Given project P1 is active. When a member adds task T1 for Ana, due on Friday at 09:00. Then T1 is added in P1; the reminder state of T1 is due; read back: the task board, opened again, lists T1 with its due date; the reminder job picks T1 up on Friday soon after 09:00.

## 3. What happens to linked things

### Links this action changes

- **task.l.labels** (task → label): **keep**. Each label is only pointed at and does not change.
- **task.l.project** (task → project): **block**. An archived project refuses the new task.
  - Rule [task.create.r.project-active](../part-1-work/task/create.md) · No new tasks in an archived project (its words are above).

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Created (kind.task-event.created). Triggers that listen: none.

## 6. History rows it writes

- [task.history.events](../part-1-work/task/00-about.md): one task history row, of a type from kind.task-event. Copies: task.f.title. Name readable after the target is deleted: yes: the row keeps the title it copied. Kept for: 365 days.
- A person's history row of type Created (kind.task-event.created); see [kind.task-event.created](../part-1-work/kinds-task-events.md).

## 7. Other cases

- **copy**: n/a, tasks are never copied.
- **deleted-link**: n/a, projects are archived, never deleted; the archived case has its own rule.
- **empty-input**: n/a, the Add task form keeps Add turned off while the title is blank.
- **lands-where**: [task.create.r.lands-in-project](../part-1-work/task/create.md) · A new task goes in the board's project (today).
- **lost-answer**: [project.r.lost-answer-looks-again](../part-1-work/project/00-about.md) · A lost answer looks again before a retry (today).
- **outside**: n/a, nothing leaves the app when a task is added.
- **read-cap**: n/a, the label picker reads the labels of one project, and a project holds at most 50 labels.
- **same-time**: n/a, two adds make two tasks.
- **server-check**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).
- **time**: [task.create.r.reminder-set](../part-1-work/task/create.md) · A due date sets a reminder (today).
- **who-may**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [project.r.lost-answer-looks-again](../part-1-work/project/00-about.md) · A lost answer looks again before a retry (today).
- [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 10. Open questions on the way

None.


See also: [the task page](../part-1-work/task/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
