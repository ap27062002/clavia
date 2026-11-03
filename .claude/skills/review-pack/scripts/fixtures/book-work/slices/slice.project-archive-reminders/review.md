---
id: review.project-archive-reminders
kind: review
slice: slice.project-archive-reminders
change: chg.2026-01-20.archive-stops-reminders
inputs: 15c9c635e5a7
status: draft
---
<!-- made by build_review.py. Do not edit by hand. Change the slice files or summary.md, then build again. -->

# Review: An archived project sends no more reminders

Slice `slice.project-archive-reminders` · change `chg.2026-01-20.archive-stops-reminders` · built from 10 files and 2 decisions.

Ready to go live: **no** (not ready, waiting on: q.project-archive-delete-old-reminders; 1 proof failed, release status: draft)

## 1. Open one-way doors

You must answer these before the slice can go live. Nothing runs on a default for these.

| question | what is asked | options | default if no answer | blocks |
|---|---|---|---|---|
| q.project-archive-delete-old-reminders | Archived projects already hold 1,240 queued reminders. Delete them, or keep them unsent? | [delete them; keep them unsent] | keep them unsent | [project.archive~reminder.s.queued] |

### Bugs and why the book missed them

2 bugs: 1 code, 1 book ([bugs.md](bugs.md)). A code bug: the book was right and the code was wrong. A book bug: the book was wrong or said nothing, so the book was fixed first.

| bug | class | what | why missed | book change | stop repeat |
|---|---|---|---|---|---|
| bug.reminder-after-archive | book | an archived project still sends a reminder the job picked before the archive | write-prd action-page-writer: it wrote no rule for reminders a running job already picked | chg.2026-01-19.archive-reminders-book | todo.1 |
| bug.remind-twice | code | a task in a live project got 2 emails | book is right: task.remind.r.send-once | n/a | n/a |

Similar misses: 3 found, 1 fixed, 0 a question, 2 rejected, 0 still open ([similar/](similar/)).

### What went wrong in each skill

9 rows in [went-wrong.md](went-wrong.md): 8 said none, 1 named a todo. 0 skills with no row.

| skill | step | todo |
|---|---|---|
| check-today | S1 reader | todo.2 |
| decide-cases | - | none |
| make-decisions | - | none |
| write-proofs | - | none |
| plan-tasks | - | none |
| hand-to-nebula | - | none |
| release-to-test | - | none |
| prove | - | none |
| write-back | - | none |

## 2. What changed

Archiving a project now stops its reminders. The reminder job looks at the project just before each send, so a project archived while the job runs sends nothing. Tasks stay as they were. One old proof failed: a task in a live project got 2 emails.

Book rows: 1 added, 1 changed, 0 removed ([chg.md](chg.md)). Tasks: 2 ([tasks.md](tasks.md)). UnifyApps Headless briefs: 1 ([nebula-brief.md](nebula-brief.md)).

| row | change |
|---|---|
| project.archive.r.check-before-send | added |
| project.archive.r.stop-reminders | changed |

## 3. One-way doors you decided

| question | answer | decision | decided by | date |
|---|---|---|---|---|
| q.task-reminder-after-archive | no, new-for-all | dec.2026-01-21.reminders-after-archive | product owner | 2026-01-21 |

## 4. Two-way doors the agents decided

1 decision. 1 case row changed from what the book says. 1 case row kept what the book says ([cases.md](cases.md)).

| decision | chosen | reason | decided by |
|---|---|---|---|
| dec.2026-01-20.archive-checks-before-send | no, the job checks the project just before it sends | the target book says an archived project sends nothing, and the check costs one read per send | agent case-decider |

| case row | book says | now | reason |
|---|---|---|---|
| project.archive~reminder.l.task | keep | clear | an archived project must send nothing |

## 5. Proofs

4 proofs: 3 pass, 1 fail, 0 not run ([proofs.md](../../../book/proofs.md), the book's one test store). Each count is the row's last run.

| proof | rule | expected | result | evidence |
|---|---|---|---|---|
| proof.archive-stops-reminder | project.archive.r.check-before-send, project.archive.r.stop-reminders | stored: T-9 has 0 reminder rows sent; api: the mail log shows 0 emails to the member in 10 minutes; fail if: an email reaches the member | pass | `book-work/slices/slice.project-archive-reminders/evidence/r2-proof.archive-stops-reminder.md` |

## 6. Old things re-proved

3 proofs of old rules the change could break.

| proof | rule | expected | result | evidence |
|---|---|---|---|---|
| proof.remind-once-still | task.remind.r.send-once | api: the mail log shows exactly 1 email for T-4; fail if: a second email reaches the member | fail | `book-work/slices/slice.project-archive-reminders/evidence/r1-proof.remind-once-still.md` |
| proof.archive-keeps-tasks | project.archive.r.keep-tasks | screen: screen.project-admin lists the 3 tasks of P-2; fail if: a task is missing | pass | `book-work/slices/slice.project-archive-reminders/evidence/r1-proof.archive-keeps-tasks.md` |
| proof.remind-skips-done-task | task.remind.r.skip-done | api: the mail log shows 0 emails for T-5; fail if: an email reaches the member | pass | `book-work/slices/slice.project-archive-reminders/evidence/r1-proof.remind-skips-done-task.md` |

## 7. Risks left and what is watched

1 hard part left out of this slice. 1 failed proof (section 5). 1 thing watched after release.

| hard part | why it is hard | where it goes |
|---|---|---|
| a restored project sends all missed reminders at once | nothing stores which reminders were skipped | slice.project-restore |

| what | alarm when | who looks |
|---|---|---|
| reminders sent per hour | drops below half of last week's hour | the on-call engineer |

## 8. What was released to test

Released to `test-tenant` at 2026-01-22 10:00 ([release.md](release.md)).

| what | kind | before | after |
|---|---|---|---|
| Reminder job | automation | version 6 | version 7 |

Old data moved: none (no stored row changes shape; the 1,240 queued reminders wait for q.project-archive-delete-old-reminders).

## 9. How to undo

Undo was tried on test: **yes**.

1. Deploy Reminder job version 6 again.
2. Run proof.remind-once-still to see reminders go out again.

## 10. What you say yes to

1. Answer `q.project-archive-delete-old-reminders`: pick one of [delete them; keep them unsent]. Recommended: keep them unsent.
2. Go live with `proof.remind-once-still` at **fail**, or send the slice back.
3. Release the 1 item in section 8 to live.
4. Leave the 1 hard part in section 7 to later slices.
5. If it goes wrong, undo with the 2 steps in section 9.

## 11. Skill versions

No slice file has a skill_version stamp.

| file | skill version |
|---|---|
| bugs.md | not stamped |
| cases.md | not stamped |
| chg.md | not stamped |
| hard-parts.md | not stamped |
| nebula-brief.md | not stamped |
| proof-results.md | not stamped |
| questions.md | not stamped |
| release.md | not stamped |
| summary.md | not stamped |
| tasks.md | not stamped |
| today.md | not stamped |
| went-wrong.md | not stamped |
