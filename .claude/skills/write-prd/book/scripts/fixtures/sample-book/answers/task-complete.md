---
id: book.answer-task-complete
kind: generated
title: What happens when someone does this: Mark a task done
status: generated
---

# What happens when: Mark a task done

Action `task.complete`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-work/task/complete.md](../part-1-work/task/complete.md).

## In short

- **Who may:** Member (`actor.member`).
- **Started from:** "Mark done" on Task board (each task card).
- **Where the code starts it:** `screen.task-board.mark-done`.
- **Its own rules:** 1 (1 today).
- **Linked things it reaches:** 0 rows. **People part way through:** 1 rows.
- **At a glance:** people in task.s.reminder-due → clear. Each answer word is from the fixed list in the README; sections 3 and 4 give the rule behind it.

## 1. What it does

A member chooses Mark done on a task card. The task is finished and leaves the open column.

(from [part-1-work/task/complete.md](../part-1-work/task/complete.md))

## 2. Rules it follows

#### task.complete.r.cancel-reminder · A done task gets no reminder
**When** a task is marked done, **the system shall** cancel its reminder if it still waits, so its person gets no email about finished work.
- Status: today.
- Example task.complete.x.reminder-cancelled: Given task T1 is due on Friday and waits for its reminder. When Ana marks T1 done on Thursday. Then the reminder of T1 is cancelled; Ana gets no email on Friday; read back: the task board, opened again, shows T1 in the done column.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

- **Waiting for a reminder on task** (`task.s.reminder-due`): **clear**. The reminder is cancelled.
  - Rule [task.complete.r.cancel-reminder](../part-1-work/task/complete.md) · A done task gets no reminder (its words are above).

## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Done (kind.task-event.done). Triggers that listen: none.

## 6. History rows it writes

- [task.history.events](../part-1-work/task/00-about.md): one task history row, of a type from kind.task-event. Copies: task.f.title. Name readable after the target is deleted: yes: the row keeps the title it copied. Kept for: 365 days.
- A person's history row of type Done (kind.task-event.done); see [kind.task-event.done](../part-1-work/kinds-task-events.md).

## 7. Other cases

- **changed-while-open**: n/a, the card shows only the done flag, and the board reloads every card after any write.
- **copy**: n/a, tasks are never copied.
- **deleted-link**: n/a, the app never deletes a project, only archives it, so a task's project is always there.
- **empty-input**: n/a, Mark done takes no input; it acts on the card it sits on.
- **input-while-busy**: n/a, Mark done turns off until the call ends.
- **outside**: [task.complete.x.reminder-cancelled](../part-1-work/task/complete.md). Given task T1 is due on Friday and waits for its reminder. When Ana marks T1 done on Thursday. Then the reminder of T1 is cancelled; Ana gets no email on Friday; read back: the task board, opened again, shows T1 in the done column.
- **outside-must-not-hold**: n/a, marking a task done cancels a reminder and sends nothing out.
- **outside-value**: n/a, marking a task done cancels a reminder and sends no value out.
- **same-time**: [q.done-while-sending](../part-1-work/task/complete.md). Open question: If the reminder job is sending a task's reminder at the moment its person marks it done, may that one email still go?
- **server-check**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).
- **time**: n/a, the change takes effect at once.
- **who-may**: [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [project.r.who-may](../part-1-work/project/00-about.md) · Only people with the write permission change work (today).

## 10. Open questions on the way

- [q.done-while-sending](../part-1-work/task/complete.md) (two-way door, open): If the reminder job is sending a task's reminder at the moment its person marks it done, may that one email still go? If no answer: yes, one email may still go.

See also: [the task page](../part-1-work/task/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
