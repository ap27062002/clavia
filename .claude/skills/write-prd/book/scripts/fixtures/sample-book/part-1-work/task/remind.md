---
id: task.remind
kind: action
thing: task
verb: domain
title: Send a task reminder
feature: feat.tasks.scope.reminders
who_may: [actor.reminder-timer]
started_from: [send-reminders]
touches: []
writes_fields: [task.f.reminder-state]
writes_history: [kind.task-event.reminded]
edits_kinds: []
reads: [project]
status: draft
old_ids: []
---

# Send a task reminder

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/task-remind.md](../../answers/task-remind.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
Every 5 minutes the reminder job looks for due tasks. It emails the person on each one and marks the reminder sent.

## 2. Rules

#### task.remind.r.send-once · One reminder per task
**When** the reminder job runs and a task passes task.c.can-remind, **the system shall** send one email to its person and mark the reminder sent, so the task never gets a second one.

```rule
id: task.remind.r.send-once
ears: event
uses: [task.c.can-remind, task.f.reminder-state]
cases: [time, outside]
states: [task.s.reminder-due]
status: decided
decision: dec.2026-01-15.reminder-once
questions: []
examples: [task.remind.x.sent-once]
proofs: []
sources:
  - app:server/reminders.py "sent"
```

#### task.remind.r.mail-fails · A failed email is not decided
**If** the email service refuses a reminder, **the system shall** do what q.remind-retry decides; today the code leaves the reminder due.

```rule
id: task.remind.r.mail-fails
ears: unwanted
uses: [task.f.reminder-state]
cases: [outside]
states: [task.s.reminder-due]
status: unknown
decision: none
questions: [q.remind-retry]
examples: [task.remind.x.mail-fails]
proofs: []
sources:
  - app:server/reminders.py "what happens when mail.send fails is not decided"
```

## 3. Examples

```example
id: task.remind.x.sent-once
rules: [task.remind.r.send-once]
case: time
states: [task.s.reminder-due]
given:
  - task T1 for Ana was due at 09:00 and is not done
when: the reminder job runs at 09:03, and again at 09:08
then:
  - Ana gets one email at 09:03
  - read back: the run at 09:08 reads T1 as reminded and sends nothing for it
proof: none
```

```example
id: task.remind.x.mail-fails
rules: [task.remind.r.mail-fails]
case: outside
states: [task.s.reminder-due]
given:
  - task T1 is due and the email service is down
when: the reminder job runs
then:
  - not decided; see q.remind-retry
proof: none
```

## 4. Ripple
None: sending a reminder changes no link.

## 5. People part way through
None: no reach row names this thing. The job moves its own task out of the waiting state; see task.remind.r.send-once.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| task.remind.k.same-time | same-time | task.remind.r.send-once |
| task.remind.k.copy | copy | n/a: tasks are never copied |
| task.remind.k.outside | outside | task.remind.x.sent-once |
| task.remind.k.who-receives | who-receives | task.r.reminder-to-assignee |
| task.remind.k.who-may | who-may | n/a: only the reminder job runs it, with no user |
| task.remind.k.time | time | task.remind.x.sent-once |
| task.remind.k.empty-input | empty-input | n/a: the reminder job takes no input from a person |
| task.remind.k.deleted-link | deleted-link | n/a: a deleted task leaves no waiting reminder for the job to find |
| task.remind.k.read-cap | read-cap | n/a: the job reads the one project of each due task by its id |
| task.remind.k.outside-value | outside-value | n/a: the reminder sends only the task's own title and due date |
| task.remind.k.outside-must-not-hold | outside-must-not-hold | n/a: the email holds only the task's title and due date, both typed by a member, and no link or host |

## 7. Screen text that must match
None: no screen shows this action.

## 8. Open questions

```question
id: q.remind-retry
blocks: [task.remind.r.mail-fails]
ask: When the email service refuses a reminder, should the job try again?
options: [try again at the next run, a few times; give up and mark the reminder failed; keep it due forever (today, by accident)]
default_if_no_answer: give up and mark the reminder failed
door: two-way
level: edge
who: product owner
status: open
answer: none
```
