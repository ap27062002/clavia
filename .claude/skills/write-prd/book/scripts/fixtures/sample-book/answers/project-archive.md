---
id: book.answer-project-archive
kind: generated
title: What happens when someone does this: Archive a project
status: generated
---

# What happens when: Archive a project

Action `project.archive`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-work/project/archive.md](../part-1-work/project/archive.md).

## In short

- **Who may:** Member (`actor.member`).
- **Started from:** "Archive" on Project list (each project's menu).
- **Where the code starts it:** `screen.project-list.archive`.
- **Its own rules:** 3 (1 decided, 2 today).
- **Linked things it reaches:** 4 rows. **People part way through:** 1 rows.
- **At a glance:** label.l.scope-project → unknown; task.l.project → keep; label.l.scope-project → unknown; task.l.project → keep; people in task.s.reminder-due → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A member chooses Archive on a project and confirms. The project stops taking new tasks.
Its open tasks stay where they are, and their waiting reminders stop.

(from [part-1-work/project/archive.md](../part-1-work/project/archive.md))

## 2. Rules it follows

#### project.archive.r.tasks-stay · Open tasks stay in an archived project
**When** a project is archived, **the system shall** leave each of its tasks in place, with its project unchanged.
- Status: today.
- Example project.archive.x.tasks-stay: Given project P1 holds open tasks T1 and T2. When a member archives P1. Then T1 and T2 still belong to P1; read back: the project list, after the member leaves P1, shows P1 as archived, and its board still lists T1 and T2.

#### project.archive.r.stop-reminders · Archiving cancels waiting reminders
**When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, so no reminder email goes out.
- Status: decided; answered: q.archive-while-sending.
- Example project.archive.x.reminder-cancelled: Given task T1 in project P1 is due tomorrow and waits for its reminder. When a member archives P1 today. Then the reminder of T1 is cancelled; Ana, who owns T1, gets no email tomorrow; read back: the reminder job's run tomorrow finds no reminder due for T1.

#### project.archive.r.asks-first · Archive asks before it acts
**When** a member chooses Archive on a project, **the system shall** ask "Archive this project?" first, and archive it only after the member confirms; Cancel leaves the project as it was.
- Status: today.
- Example project.archive.x.asks-first: Given project P1 is active. When a member chooses Archive on P1, then Cancel. Then the screen asked "Archive this project?" first; P1 is still active; read back: the project list, opened again, shows P1 as active.

## 3. What happens to linked things

### Links this action changes

- **label.l.scope-project** (label → project): **unknown**. Labels made from the project's filters: not known yet.
  - Not decided: [q.label-scope-archived](../part-2-labels/label/00-about.md). Open question: When a project is archived, what happens to the labels made from its filters?
- **task.l.project** (task → project): **keep**. Each task keeps its project; the board shows the project as archived.
  - Rule [project.archive.r.tasks-stay](../part-1-work/project/archive.md) · Open tasks stay in an archived project (its words are above).

### Things that point at this project, when it is archived

Each answer lives on the link row of the thing that stores the id. A cascade takes that thing too, so its own links are listed under it. Those lower rows say what happens when that thing is deleted by itself; the cascade rule above them comes first.

- **label.l.scope-project** (label stores it at `scope.owner_id` when `scope.owner_kind` is project): **unknown**. Home: [label.l.scope-project](../part-2-labels/label/00-about.md).
  - Not decided: [q.label-scope-archived](../part-2-labels/label/00-about.md). Open question: When a project is archived, what happens to the labels made from its filters?
- **task.l.project** (task stores it at `project_id`): **keep**. Home: [task.l.project](../part-1-work/task/00-about.md).
  - Rule [project.archive.r.tasks-stay](../part-1-work/project/archive.md) · Open tasks stay in an archived project (its words are above).

## 4. People part way through

- **Waiting for a reminder on task** (`task.s.reminder-due`): **clear**. The reminder is cancelled; no email goes.
  - Rule [project.archive.r.stop-reminders](../part-1-work/project/archive.md) · Archiving cancels waiting reminders (its words are above).

## 5. Step kinds and triggers it reaches

None: no kind runs it, it edits no kind list, it writes no history type, and no kind stores a link it reaches.

## 6. History rows it writes

- [project.history.log](../part-1-work/project/00-about.md): one log row per change; the create row also keeps the owner name. Copies: project.f.name, project.f.owner-name. Name readable after the target is deleted: yes: the row keeps the name it copied. Kept for: no limit.

## 7. Other cases

- **changed-while-open**: n/a, the project list reloads the row after any write, and the row has no edits to lose.
- **confirm-first**: [project.archive.r.asks-first](../part-1-work/project/archive.md) · Archive asks before it acts (today).
- **copy**: n/a, projects cannot be copied.
- **deleted-link**: n/a, a task deleted before the archive has no reminder left to cancel.
- **empty-input**: n/a, Archive takes no input; it acts on the open project.
- **input-while-busy**: n/a, Archive turns off until the call ends.
- **outside**: [project.archive.x.reminder-cancelled](../part-1-work/project/archive.md). Given task T1 in project P1 is due tomorrow and waits for its reminder. When a member archives P1 today. Then the reminder of T1 is cancelled; Ana, who owns T1, gets no email tomorrow; read back: the reminder job's run tomorrow finds no reminder due for T1.
- **outside-must-not-hold**: n/a, the archive cancels reminders and sends nothing out.
- **outside-value**: n/a, the archive cancels reminders and sends no value out.
- **read-cap**: n/a, the archive cancels reminders with one update over the project's tasks; no read returns rows.
- **same-time**: [q.archive-while-sending](../part-1-work/project/archive.md). Answered question: If the reminder job is sending for a task at the moment its project is archived, may that one email still go?
- **server-check**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).
- **time**: n/a, the archive takes effect at once.
- **who-may**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 8. Where the screen says something else

- screen.project-list.archive shows: Archive this project?. What really happens: waiting reminders are cancelled too, and the dialog does not say so (rule [project.archive.r.stop-reminders](../part-1-work/project/archive.md)).

## 9. Rules on other pages that decide part of this

- [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 10. Open questions on the way

- [q.archive-while-sending](../part-1-work/project/archive.md) (two-way door, answered): If the reminder job is sending for a task at the moment its project is archived, may that one email still go? If no answer: yes, one email may still go (today, as far as the code shows).
- [q.label-scope-archived](../part-2-labels/label/00-about.md) (two-way door, open): When a project is archived, what happens to the labels made from its filters? If no answer: they stay as they are.

See also: [the project page](../part-1-work/project/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
