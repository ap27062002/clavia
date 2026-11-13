---
id: feat.<feature>
kind: feature
title: <Feature name>
part: part-<n>-<menu area>
depth: small
status: draft
actors: [actor.<who>]
load: [target.<feature>-at-once]
cost: [cost.<what>]
---
<!-- TEMPLATE for part-<n>-<menu area>/feature-<feature>.md. A feature page is thin.
     It never holds a rule, an example, a ripple row or a part-way row (check K32): it points at action ids.
     depth: small | medium | full | unknown. Every section needs its table or a line "None: <reason>".
     load: how many people use it at once and how many times a day it runs. cost: what one call may cost.
     Each names targets listed under "5. Targets" (cost may name a Cost row instead), a main question, or
     n/a: <reason> (check K86). An engineer asks these before the design is picked.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <Feature name>

## 1. Job
When <situation>, I want to <do something>, so I can <get a result>.

## 2. In and out
<!-- EXAMPLE ROWS below. A thing built later is out, with a reason that starts "later: <when>" (K111, R53). -->
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.tasks.scope.reminders | in | one reminder email per due task | people forget due dates | app:server/reminders.py "Sends one reminder email per due task." |
| feat.tasks.scope.export | out | export the board | later: after feat.tasks.scope.reminders works | pm:request-2026-01-10.md "Export can wait." |

## 3. How a user does it
<!-- EXAMPLE ROW below. One row per journey step: the screen control pressed and the one action it calls. -->
| id | step | screen control | action |
|---|---|---|---|
| feat.tasks.step.add-task | add a task with a due date | screen.task-board.add-task | task.create |

## 4. Work with no screen
<!-- EXAMPLE ROW below. Timers, programs, outside systems and agents. -->
| id | what | actor | action |
|---|---|---|---|
| feat.tasks.work.remind | each due task gets its reminder | actor.reminder-timer | task.remind |

## 5. Targets
<!-- EXAMPLE ROW below. -->
| target | why it matters here |
|---|---|
| target.remind-on-time | reminders are the main promise of this feature |

## 6. Slices
<!-- EXAMPLE ROW below. -->
| slice | result you can see |
|---|---|
| slice.add-and-remind | a task added with a due date in the past brings an email within minutes |

## 7. Questions about scope
None: open questions live on the pages they block.
