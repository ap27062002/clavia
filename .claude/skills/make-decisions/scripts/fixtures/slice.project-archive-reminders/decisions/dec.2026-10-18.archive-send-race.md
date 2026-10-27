---
id: dec.2026-10-18.archive-send-race
kind: decision
title: The reminder job reads the archive state just before each send
status: agreed
skill_version: git:0000000 files:00000000
---

# The reminder job reads the archive state just before each send

## 1. Question
What happens when a project is archived at the moment the reminder job sends?

## 2. Choice

```decision
id: dec.2026-10-18.archive-send-race
slice: slice.project-archive-reminders
question: What happens when a project is archived at the moment the reminder job sends?
options: [the job reads the archive state just before each send; no lock]
chosen: the job reads the archive state just before each send
reason: the book says archive cancels waiting reminders; a send after the archive breaks that rule
door: two-way
decided_by: make-decisions agent
date: 2026-10-18
answers: [q.archive-while-sending]
cases: [project.archive.k.same-time, hp.archive-during-send]
row_answer: block
changes: [project.archive.k.same-time, project.archive.r.stop-reminders]
rule_text:
- project.archive.r.stop-reminders: **When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, and the reminder job shall read the archive state just before each send, so no reminder email goes out after the archive.
reference: silent: what the reference does when an archive and a reminder send happen at once
searched: [archive while sending, reminder lock]
read:
- mk:pages/taskboard/archive-a-project.md
- mk:pages/taskboard/task-reminders.md
reference_option: none
door_tests:
- stored data: no, no field changes; the job reads one more field
- people part way: no, it makes the code keep the rule the book already has
- deletes data: no, nothing is removed
- sends to real people: no, it stops only sends the book already says must not go
- money: no, nothing is charged
- law or privacy: no, no personal data is copied
- permissions: no, the job runs with no user
```

## 3. Why

### 1. Restate the case
The reminder job reads due tasks, then sends. A user archives the project in between. Rows project.archive.k.same-time and hp.archive-during-send.

### 2. Who is hurt, and how many
The assignee of each task in the project, who gets a reminder for work that is over. At most 1 email per task per archive.

### 3. What the reference product does
Silent. archive-a-project.md says archive cancels reminders, but not what happens at the same moment. task-reminders.md does not say either.

### 4. What our code does today
project.archive.r.stop-reminders cancels waiting reminders. The job has no lock, see app:server/projects.py:18 "cancelled".

### 5. Options
Read the archive state just before each send. Keep no lock.

### 6. Cost to people part way through
Tasks waiting for a reminder: under the first option, no email after the archive; under no lock, a few emails slip out.

### 7. Data shape and undo
No stored change. The check can be removed again. Two-way door.

### 8. Law and privacy
n/a: the email goes to the assignee who set up the task; no marketing law applies.

### 9. Pick and why
Read the state before each send. It keeps the book's rule true. Pre-mortem: the read is slow for 10,000 tasks; read in pages of 500.

### 10. Proof that it works
Given task T1 in project P1 is waiting for a reminder and the job has read T1
When a user archives P1 before the job sends
Then no reminder email goes to T1's assignee
