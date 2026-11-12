---
id: book.goals-duties-cost
kind: front
title: Goals, duties and cost
status: draft
---
<!-- TEMPLATE for part-0-front/goals-duties-cost.md. A target is a number a test can fail.
     A duty is a law or platform rule. A cost is a ceiling with its unit. -->

# Goals, duties and cost

## Targets
Numbers a test can fail.

<!-- EXAMPLE ROW below (made-up projects-and-tasks app). Replace it. -->
| id | target | number and unit | measured how | proof | source |
|---|---|---|---|---|---|
| target.remind-on-time | A due task's reminder goes out soon after its due time | within 5 minutes | time from the due date to the history row of type reminded | n/a: no proof yet | app:server/reminders.py "Runs every 5 minutes." |

## Duties
Laws and platform rules the app must follow.

<!-- EXAMPLE ROW below. "link to rule text" may be unknown (q.<id>) until someone finds it. -->
| id | duty | rule in one sentence | link to rule text | rows that follow it | source |
|---|---|---|---|---|---|
| duty.erase-on-request | Erase a person's data when asked | When a person asks, every task field that holds their email is cleared. | unknown (q.erase-law) | n/a: no action is written for it yet | n/a: no code does this yet |

## Cost
<!-- EXAMPLE ROW below. -->
| id | cost | ceiling | per | who set it | source |
|---|---|---|---|---|---|
| cost.email | Reminder emails sent | one per task | task | the product owner | app:server/tasks.py "A task with a due date gets one reminder email." |

## Open questions

<!-- EXAMPLE question below. options are split by ";", or by " | " when an option holds a ";". door is one-way (hard to undo) or two-way. -->
```question
id: q.erase-law
blocks: [duty.erase-on-request]
ask: Which law asks the app to erase a person's email, so the book can link to its text?
options: [the privacy law of the customer's country; the customer's own contract]
default_if_no_answer: the customer's own contract
door: two-way
level: main
who: product owner
status: open
answer: none
```
