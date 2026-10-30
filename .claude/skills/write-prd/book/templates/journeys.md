---
id: book.journeys
kind: journeys
title: Journeys
status: draft
---
<!-- TEMPLATE for <book>/journeys.md, at the book root. The journey writer (agents/journey-writer.md) writes it
     by hand, after the action pages. A script never picks the steps: journeys.py list prints the readers and
     start pairs, and journeys.py check (or check.py, J1 to J4) checks the page.
     One section per journey: "## journey.<slug> · <title>", then the lines "actor: actor.<who>" and
     "goal: <one line>", then the step table, then an optional "also check: <part-way row ids> (step <n>)" line.
     n: the step number. action: one action id per step (J1). who: the actor id, and a name if it helps.
     scene: free text that says why the step is there, for example "build for task.remind", "change for
     task.remind", "reader", "seen", "twice", "undo", "lead-in".
     must be seen: what a tester sees after the step (J2). wait: "none", or how long to wait and how often
     to look again, for a step a timer or an outside system runs (J2).
     Lines after the EXAMPLE note are made up (a projects-and-tasks app). Replace them. -->

# Journeys

Long user stories that a tester runs from start to end.
The journey writer writes them by hand, from what each action does.
A script lists the readers and checks this page; a script never picks the steps.

<!-- EXAMPLE (Taskboard): a member adds a task, another member archives the project, then the reminder job runs. -->

## journey.member-week · A member plans a week of work

actor: actor.member
goal: plan the week's tasks and close the project when the work is over

| n | action | who | scene | must be seen | wait |
|---|---|---|---|---|---|
| 1 | project.create | actor.member (Ana) | lead-in; build for task.remind | P1 shows on the project list as active | none |
| 2 | task.create | actor.member (Ana) | build for project.archive | T1 shows on the P1 board, due Friday 09:00 | none |
| 3 | project.archive | actor.member (Ben) | change for task.remind | P1 shows as archived, and T1 is still on its board | none |
| 4 | task.remind | actor.reminder-timer | reader | Ana gets no email for T1 on Friday | 10 minutes after Friday 09:00; look again every 5 minutes |
| 5 | task.create | actor.member (Ana) | seen | the board refuses a new task and says that P1 is archived | none |

also check: project.archive~task.s.reminder-due (step 3)
