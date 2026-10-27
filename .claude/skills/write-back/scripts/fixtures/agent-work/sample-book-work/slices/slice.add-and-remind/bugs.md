---
id: bugs.add-and-remind
slice: slice.add-and-remind
---

# Bugs found during slice.add-and-remind

| id | step | what | source | class | why missed | book change | stop repeat |
|---|---|---|---|---|---|---|---|
| bug.remind-retry-twice | prove | a failed send was retried a minute later and a second reminder went out | app:server/reminders.py:10 "mail.send(task.assignee_email" | code | book is right: task.remind.r.send-once | n/a | n/a |
| bug.remind-sent-twice-round-1 | S8 | round 1 of proof.remind-once saw two reminders for task T1 | proof.remind-once | code | book is right: task.remind.r.send-once | n/a | n/a |
