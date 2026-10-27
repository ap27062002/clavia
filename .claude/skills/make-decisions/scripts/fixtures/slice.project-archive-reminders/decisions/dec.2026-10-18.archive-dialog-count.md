---
id: dec.2026-10-18.archive-dialog-count
kind: decision
title: The archive dialog says how many waiting reminders it cancels
status: agreed
skill_version: git:0000000 files:00000000
---

# The archive dialog says how many waiting reminders it cancels

## 1. Question
Should the archive dialog say how many waiting reminders it will cancel?

## 2. Choice

```decision
id: dec.2026-10-18.archive-dialog-count
slice: slice.project-archive-reminders
question: Should the archive dialog say how many waiting reminders it will cancel?
options: [say the number of reminders it cancels; keep the dialog as it is]
chosen: say the number of reminders it cancels
reason: the reference product shows the number, and today the dialog hides a cancel the user cannot undo
door: two-way
decided_by: make-decisions agent
date: 2026-10-18
answers: [q.project-archive-dialog]
cases: [project.archive.t.confirm]
row_answer: keep
changes: [project.archive.t.confirm]
reference: mk:pages/taskboard/archive-a-project.md:9 "The archive dialog lists how many reminders will be cancelled."
reference_option: say the number of reminders it cancels
door_tests:
- stored data: no, the dialog reads a count; nothing new is stored
- people part way: no, reminders are cancelled exactly as the rule says today
- deletes data: no, nothing is removed
- sends to real people: no, the same reminders go and stop as today
- money: no, nothing is charged
- law or privacy: no, the dialog shows a count, no personal data
- permissions: no, the same people may archive
may_change_if: users say the number slows them down
```

## 3. Why

### 1. Restate the case
A user presses Archive on a project. The dialog asks "Archive this project?" and says nothing about reminders (project.archive.t.confirm).

### 2. Who is hurt, and how many
Every user who archives a project with open tasks. In the sample, 1 project with 3 tasks waiting for a reminder.

### 3. What the reference product does
The reference shows the count: "The archive dialog lists how many reminders will be cancelled."

### 4. What our code does today
project.archive.r.stop-reminders cancels the reminders. The dialog text row project.archive.t.confirm says match: no.

### 5. Options
Say the number of reminders it cancels (the reference). Keep the dialog as it is.

### 6. Cost to people part way through
None. The same reminders are cancelled under both options. Only the words change.

### 7. Data shape and undo
Nothing stored changes. We can change the words back at any time. Two-way door.

### 8. Law and privacy
n/a: the dialog shows a count, not personal data, and sends nothing.

### 9. Pick and why
Say the number. It is the reference's way and stops a silent cancel. Pre-mortem: users skip the dialog; still better than hiding it.

### 10. Proof that it works
Given project P1 has 3 open tasks waiting for a reminder
When a user presses Archive on P1
Then the dialog says 3 reminders will be cancelled
