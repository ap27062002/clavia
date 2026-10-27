---
id: wb.add-and-remind
slice: slice.add-and-remind
change: chg.2026-01-21.remind-once
book: {TMP}/sample-book
gaps: {TMP}/sample-book-work/gaps
as_built: none
status: open
---

# Write-back: slice.add-and-remind

## 1. Rules now in code
| rule | proof | was | now | source | page |
|---|---|---|---|---|---|
| task.create.r.reminder-set | proof.reminder-set-on-create | today | today | app:server/tasks.py:11 "reminder_state" | part-1-work/task/create.md |
| task.remind.r.send-once | proof.remind-once | decided | today | app:server/automations/send-reminders_3.json:4 "marks the reminder sent in the same write" | part-1-work/task/remind.md |

## 2. Bugs
| bug | what | becomes | new id | where | test |
|---|---|---|---|---|---|
| bug.remind-retry-twice | a failed send was retried a minute later and a second reminder went out | proof | proof.remind-retry-once | proofs.md | n/a: a proof is its own test |
| no-proof:task.create.r.reminder-set | the change reaches task.create.r.reminder-set and no proof proves it | proof | proof.reminder-set-on-create | proofs.md | n/a: a proof is its own test |
| fail:proof.remind-once | proof.remind-once failed in a round before it passed | check | S9X1 | skills/fixture-skill/scripts/check.py | skills/fixture-skill/scripts/test_check.py |

## 3. Gaps closed
| gap | book id | proof | reason written |
|---|---|---|---|
| rule-differs:task.remind.r.send-once | task.remind.r.send-once | proof.remind-once | finish.py writes it |

## 4. Rows re-checked
| row | changed | result | note |
|---|---|---|---|
| task.c.can-remind | task.remind.r.send-once | ok | the condition still matches the code: a done task or a paused project is passed over |

## 5. As-built book
None: no as-built book yet
