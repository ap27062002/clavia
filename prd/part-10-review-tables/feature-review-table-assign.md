---
id: feat.review-table-assign
kind: feature
title: Row assignment
part: part-10-review-tables
depth: full
status: draft
actors: [actor.legal-admin, actor.lawyer, actor.daily-digest-timer]
load: [q.feat-review-table-assign-load-and-cost]
cost: [q.feat-review-table-assign-load-and-cost]
---

# Row assignment

## 1. Job
When a table is too big for one person, I want to give rows to colleagues to review, giving them Review when they need it, and have each told at once, so the work is split and every row has one person answering for it.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.review-table-assign.scope.who-assigns | in | the owner, Edit and Legal Admins assign; Review and View cannot assign or pass rows on; a row has one assignee at a time, anyone on the table except View; a Review person works only on their assigned rows, and with none is told so | one person answers for each row | pm:request-2026-11-30-review-tables.md "**A row has one assignee at a time.**" |
| feat.review-table-assign.scope.assign-menu | in | Assign from the toolbar (the ticked rows, or every row in view), the row ⋯, the selection bar and the answers panel; the assign menu with search, the people who can review, Will get Review for every other Legal person, Unassign; picking someone without Review or with View asks to give Review first; rows already assigned to someone else are left as they are from the toolbar | assigning is quick from wherever the person is | pm:request-2026-11-30-review-tables.md "every other Legal person (View included)." · pm:request-2026-11-30-review-tables.md "From the toolbar with nothing ticked, rows already assigned to someone else are left as they are." |
| feat.review-table-assign.scope.after-assigning | in | the message with Undo, the rows left as they were said; ticks cleared; every answer in the row records the assignment in its History | the assignment is part of each answer's record | pm:request-2026-11-30-review-tables.md "Each answer in the row records it in its History" |
| feat.review-table-assign.scope.notices | in | the person assigned is told in the app at once, in their daily digest's review-table section, and by email straight away, with a link that opens the table filtered to their rows (dec.2026-11-30.review-table-notices, dec.2026-11-30.the-daily-digest-has-a-review-table-section) | work handed over is work the person knows of | pm:request-2026-11-30-review-tables.md "in the app at once, in their daily digest, and by email straight away" · pm:request-2026-11-30-review-tables.md "Add a section (Recommended)" |
| feat.review-table-assign.scope.unassign | in | Unassign takes the rows from that person, and their edits, verifications and comments stay; removing a Review person from the table unassigns their rows | taking work back never takes back work done | pm:request-2026-11-30-review-tables.md "takes the rows from that person; their edits, verifications and comments stay." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.review-table-assign.step.open-assign | open Assign on the toolbar | screen.review-table.assign | n/a: it opens the assign menu |
| feat.review-table-assign.step.assign | pick a person in the assign menu | screen.review-assign-menu.person | legal-review-row.assign |
| feat.review-table-assign.step.give-review | give a Legal person Review and assign | screen.review-assign-menu.give-review-confirm | legal-review-row.assign |
| feat.review-table-assign.step.unassign | unassign rows | screen.review-assign-menu.unassign | legal-review-row.unassign |

## 4. Work with no screen
| id | what | actor | action |
|---|---|---|---|
| feat.review-table-assign.work.digest | the person's daily digest lists their assigned review-table rows after their requests | actor.daily-digest-timer | legal-request.send-daily-digest |

## 5. Targets
None: no target is set yet; the load and cost are asked in q.feat-review-table-assign-load-and-cost below.

## 6. Slices
None: no slice exists for review tables yet.

## 7. Questions about scope
Depth: full (dec.2026-11-30.review-tables-depth).

```question
id: q.feat-review-table-assign-load-and-cost
blocks: [feat.review-table-assign]
ask: How many assignments a day, how many rows in one, and what may one cost? An assignment writes each row and a History line on every answer in it, and sends one notice in the app and one email; the digest section is the daily digest's own cost. The request gives no number.
options: [10 people assigning at once, 200 assignments a day, up to 2000 rows in one, an assignment under 0.5 cent with its notices; 50 people assigning at once, 1000 assignments a day, up to 10,000 rows in one, an assignment under 2 cents with its notices]
recommended: 10 people assigning at once, 200 assignments a day, up to 2000 rows in one, an assignment under 0.5 cent with its notices
default_if_no_answer: 10 people assigning at once, 200 assignments a day, up to 2000 rows in one, an assignment under 0.5 cent with its notices
door: two-way
level: main
who: [engineering]
status: open
```
