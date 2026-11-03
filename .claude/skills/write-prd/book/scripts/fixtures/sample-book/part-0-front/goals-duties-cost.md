---
id: book.goals-duties-cost
kind: front
title: Goals, duties and cost
status: draft
---

# Goals, duties and cost

## Targets
Numbers a test can fail.

| id | target | number and unit | measured how | proof | source |
|---|---|---|---|---|---|
| target.remind-on-time | A due task's reminder goes out soon after its due time | within 5 minutes | time from the due date to the history row of type reminded | n/a: no proof yet | app:server/reminders.py "Runs every 5 minutes." |

## Duties
Laws and platform rules the app must follow.

| id | duty | rule in one sentence | link to rule text | rows that follow it | source |
|---|---|---|---|---|---|
| duty.erase-on-request | Erase a person's data when asked | When a person asks, every task field that holds their email is cleared. | unknown (q.erase-law) | n/a: no action is written for it yet | n/a: no code does this yet |

## Cost
| id | cost | ceiling | per | who set it | source |
|---|---|---|---|---|---|
| cost.email | Reminder emails sent | one per task | task | the product owner | app:server/tasks.py "A task with a due date gets one reminder email." |

## Open questions

```question
id: q.erase-law
blocks: [duty.erase-on-request]
ask: Which law asks Taskboard to erase a person's email, so the book can link to its text?
options: [the privacy law of the customer's country; the customer's own contract; none, it is a good habit only]
default_if_no_answer: the customer's own contract
door: two-way
level: main
who: product owner
status: open
answer: none
```
