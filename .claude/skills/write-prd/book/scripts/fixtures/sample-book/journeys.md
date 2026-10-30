---
id: book.journeys
kind: journeys
title: Journeys
status: draft
---

# Journeys

Long user stories that a tester runs from start to end.
The journey writer (`agents/journey-writer.md`) writes them by hand, from what each action does.
A script lists the readers and checks this page; a script never picks the steps.

## journey.member-week · A member plans a week of work

actor: actor.member
goal: plan the week's tasks, tidy the labels, and close the project when the work is over

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | project.create | actor.member (Ana) | lead-in; build for task.remind | P1 shows on the project list as active | none |
| 2 | task.create | actor.member (Ana) | build for label.delete and project.archive | T1 shows on the P1 board with the label Urgent, due Friday 09:00 | none |
| 3 | task.remind | actor.reminder-timer | change for label.delete and project.archive | Ana has one reminder email for T1 | up to 5 minutes after Friday 09:00; look again every minute |
| 4 | label.delete | actor.member (Ben) | reader | T1 no longer shows Urgent, and Urgent is gone from the label list | none |
| 5 | task.create | actor.member (Ana) | build for project.archive | T2 shows on the P1 board, due Saturday 09:00 | none |
| 6 | project.archive | actor.member (Ben) | reader; change for task.remind | P1 shows as archived, and T1 and T2 are still on its board | none |
| 7 | task.remind | actor.reminder-timer | reader; twice | no email for T2 on Saturday, and no second email for T1 | 10 minutes after Saturday 09:00; look again every 5 minutes |
| 8 | task.create | actor.member (Ana) | seen | the board refuses T3 and says that P1 is archived | none |

also check: project.archive~task.s.reminder-due (step 6)

## journey.done-before-due · A member finishes a task before its reminder

actor: actor.member
goal: finish a task early and get no reminder for it

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | project.create | actor.member (Ana) | lead-in | P2 shows on the project list as active | none |
| 2 | task.create | actor.member (Ana) | build | T4 shows on the P2 board, due Monday 09:00 | none |
| 3 | task.complete | actor.member (Ana) | change | T4 shows as done | none |
| 4 | task.remind | actor.reminder-timer | reader | Ana gets no email for T4 on Monday | 10 minutes after Monday 09:00; look again every 5 minutes |

also check: task.complete~task.s.reminder-due (step 3)
