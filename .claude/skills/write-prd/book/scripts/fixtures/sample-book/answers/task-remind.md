---
id: book.answer-task-remind
kind: generated
title: What happens when someone does this: Send a task reminder
status: generated
---

# What happens when: Send a task reminder

Action `task.remind`. Made by `build.py` from the one home of each fact. Do not edit by hand.
Each line names where its words come from. The action's own page is [part-1-work/task/remind.md](../part-1-work/task/remind.md).

## In short

- **Who may:** Reminder job (`actor.reminder-timer`).
- **Started from:** Reminder job (timer).
- **Where the code starts it:** `send-reminders`.
- **Its own rules:** 2 (1 decided, 1 unknown).
- **Linked things it reaches:** 0 rows. **People part way through:** 0 rows.

## 1. What it does

Every 5 minutes the reminder job looks for due tasks. It emails the person on each one and marks the reminder sent.

(from [part-1-work/task/remind.md](../part-1-work/task/remind.md))

## 2. Rules it follows

#### task.remind.r.send-once · One reminder per task
**When** the reminder job runs and a task passes task.c.can-remind, **the system shall** send one email to its person and mark the reminder sent, so the task never gets a second one.
- Status: decided.
- Uses the test [task.c.can-remind](../part-1-work/task/00-about.md) (can get a reminder): the task is not done, its reminder is due, its due time has come, and its project is active
- Example task.remind.x.sent-once: Given task T1 for Ana was due at 09:00 and is not done. When the reminder job runs at 09:03, and again at 09:08. Then Ana gets one email at 09:03; read back: the run at 09:08 reads T1 as reminded and sends nothing for it.

#### task.remind.r.mail-fails · A failed email is not decided
**If** the email service refuses a reminder, **the system shall** do what q.remind-retry decides; today the code leaves the reminder due.
- Status: unknown; open: q.remind-retry.
- Example task.remind.x.mail-fails: Given task T1 is due and the email service is down. When the reminder job runs. Then not decided; see q.remind-retry.

## 3. What happens to linked things

None: it changes no link, and no end-of-life or copy answer applies.

## 4. People part way through

None: no part-way state reaches this action.


## 5. Step kinds and triggers it reaches

History types it writes, and the triggers that listen to them:

- Reminder sent (kind.task-event.reminded). Triggers that listen: none.

## 6. History rows it writes

- [task.history.events](../part-1-work/task/00-about.md): one task history row, of a type from kind.task-event. Copies: task.f.title. Name readable after the target is deleted: yes: the row keeps the title it copied. Kept for: 365 days.
- A person's history row of type Reminder sent (kind.task-event.reminded); see [kind.task-event.reminded](../part-1-work/kinds-task-events.md).

## 7. Other cases

- **copy**: n/a, tasks are never copied.
- **deleted-link**: n/a, a deleted task leaves no waiting reminder for the job to find.
- **empty-input**: n/a, the reminder job takes no input from a person.
- **outside**: [task.remind.x.sent-once](../part-1-work/task/remind.md). Given task T1 for Ana was due at 09:00 and is not done. When the reminder job runs at 09:03, and again at 09:08. Then Ana gets one email at 09:03; read back: the run at 09:08 reads T1 as reminded and sends nothing for it.
- **outside-must-not-hold**: n/a, the email holds only the task's title and due date, both typed by a member, and no link or host.
- **outside-value**: n/a, the reminder sends only the task's own title and due date.
- **read-cap**: n/a, the job reads the one project of each due task by its id.
- **same-time**: [task.remind.r.send-once](../part-1-work/task/remind.md) · One reminder per task (decided).
- **time**: [task.remind.x.sent-once](../part-1-work/task/remind.md). Given task T1 for Ana was due at 09:00 and is not done. When the reminder job runs at 09:03, and again at 09:08. Then Ana gets one email at 09:03; read back: the run at 09:08 reads T1 as reminded and sends nothing for it.
- **who-may**: n/a, only the reminder job runs it, with no user.
- **who-receives**: [task.r.reminder-to-assignee](../part-1-work/task/00-about.md) · A reminder goes to the assignee only (decided).

## 8. Where the screen says something else

None: no row on its page says the screen and the system disagree.

## 9. Rules on other pages that decide part of this

- [task.r.reminder-to-assignee](../part-1-work/task/00-about.md) · A reminder goes to the assignee only (decided).

## 10. Open questions on the way

- [q.remind-retry](../part-1-work/task/remind.md) (two-way door, open): When the email service refuses a reminder, should the job try again? If no answer: give up and mark the reminder failed.

See also: [the task page](../part-1-work/task/00-about.md), [points at me](../generated/points-at-me.md), [all answer pages](index.md).
