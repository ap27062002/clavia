---
id: proof-results.add-and-remind
kind: proof-results
slice: slice.add-and-remind
change: chg.2026-01-21.remind-once
---

# Proof results: slice.add-and-remind

## 2. Results
| proof | result | evidence | bug |
|---|---|---|---|
| proof.remind-once | fail | evidence/remind-once-1.txt | bug: bug.remind-sent-twice-round-1: two reminders went out for task T1 |
| proof.remind-once | pass | evidence/remind-once-2.txt | none |
| proof.remind-retry-once | pass | evidence/remind-retry-once-1.txt | none |
| proof.reminder-set-on-create | pass | evidence/reminder-set-on-create-1.txt | none |

## 4. Rules reached with no proof
| rule | reached by |
|---|---|
| task.create.r.reminder-set | task.create sets the reminder that task.remind sends |
