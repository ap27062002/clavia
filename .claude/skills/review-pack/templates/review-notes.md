---
id: review-notes.<slug>
kind: review-notes
slice: slice.<thing>-<slug>
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/review-notes.md. The pack reader agent writes it, after check.py passes.
     It is not read by build_review.py and it is not shown to the person. Each finding goes back to the step that made the fault.
     kind: missing-fact, wrong-fact, unclear, wrong-step. sent to: the line step (S1 to S9) or "summary".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Review notes: slice.<thing>-<slug>

Questions tried: <n>. Answered by the page alone: <n>. Findings: <n>.

## 1. Questions the person would ask
<!-- EXAMPLE ROW below. -->
| question | answered by the page | where |
|---|---|---|
| If I say yes and it goes wrong, how long until reminders go out again? | no | release.md gives undo steps but no time |

## 2. Findings
<!-- EXAMPLE ROW below. -->
| id | kind | what | evidence | sent to |
|---|---|---|---|---|
| n1.01 | missing-fact | the undo has no time | release.md section 3 has 2 steps and no time | S7 |
