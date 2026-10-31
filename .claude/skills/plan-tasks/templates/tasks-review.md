---
id: tasks-review.<slice slug>
kind: tasks-review
slice: slice.<thing>-<slug>
reviewed_by: <agent name, never the planner>
verdict: pass
goes_to: none
cost: <reader runs, tokens, minutes this round took>
task_count: <the number of tasks you saw in tasks.md>
range: <the range you saw, "a to b">
judged: <the hash python3 <plugin>/scripts/judged.py <slice-dir>/tasks.md prints>
---
<!-- TEMPLATE for <work>/slices/<slice-id>/tasks-review.md. The size checker writes it.
     verdict: pass or send-back. goes_to: none, or the earlier step that must fix a fault the planner cannot
       (decide-cases, make-decisions, write-proofs), for example a data move with no one-way question. check.py --final needs pass, and task_count and range equal to tasks.md now.
     So a plan changed after the review needs a new review.
     Section 1: one row per measure you counted yourself, without trusting the size table.
     Section 2: the rows you opened. At least 1 in 5 of the rows to cover, and at least 5. Every section 4 row
       whose reason is not a book row with status today. Every task that waits on a q. id.
     Section 3: one line per fault, with the task or row id and what to change. "None: <reason>" when pass.
       A fault that rests on a number cites the reading you took, ev.<id>, in <slice>/evidence/ (check.py P15).
     cost: what this round took, so a round that settles nothing shows it.
     Section 4: problems with the plan-tasks skill itself, not with this plan: a check that fired wrongly or
       missed a fault, a card that says two things, a count weigh.py got wrong. One line each, in the
       skills_todo.py shape (step, what, smallest fix). The main session files them. "None: <reason>" when none.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Size check: slice.<thing>-<slug>

## 1. Count against size
<!-- EXAMPLE ROWS below. ok: yes or no. -->
| id | measure | planner says | I found | ok |
|---|---|---|---|---|
| c.depth | depth | full | full, chosen in features.md | yes |
| c.rows | rows to cover | 3 | 3 | yes |
| c.count | tasks | 3 | 3, inside 3 to 4 | yes |
| c.per-row | tasks per row to build | 1.0 | 2 build rows, 1 build task | yes |

## 2. Rows I opened
<!-- EXAMPLE ROW below. -->
| id | row | task | does the task really build or re-check it | evidence |
|---|---|---|---|---|
| s.1 | project.archive~task.s.reminder-due | task:archive-cancels-every-reminder | yes: the task removes the 200 cap that skips tasks | app:server/projects.py:18 "cancelled" |

## 3. Send back
None: nothing to send back.

## 4. Skill problems
None: no problem with the plan-tasks skill in this review.
