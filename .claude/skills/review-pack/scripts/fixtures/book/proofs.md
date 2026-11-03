---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---

# Proofs

Each proof is an expected result that a test can check. An agent that does not build the change wrote it.

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
| proof.archive-stops-reminder | project.archive.r.check-before-send, project.archive.r.stop-reminders | "task T-9 is due now in project P-2; P-2 is archived while the reminder job runs" | "actor.reminder-timer runs on screen.task-board" | "stored: T-9 has 0 reminder rows sent; api: the mail log shows 0 emails to the member in 10 minutes; fail if: an email reaches the member" | stored, api | agreed | pass 2026-01-22 book-work/slices/slice.project-archive-reminders/evidence/r2-proof.archive-stops-reminder.md | TS-101 | n/a: written from the book |
| proof.archive-keeps-tasks | project.archive.r.keep-tasks | "project P-2 has 3 tasks" | "actor.member archives P-2 on screen.project-admin" | "screen: screen.project-admin lists the 3 tasks of P-2; fail if: a task is missing" | screen | agreed | pass 2026-01-22 book-work/slices/slice.project-archive-reminders/evidence/r1-proof.archive-keeps-tasks.md | TS-102 | n/a: written from the book |
| proof.remind-once-still | task.remind.r.send-once | "task T-4 is due now in live project P-1" | "actor.reminder-timer runs on screen.task-board" | "api: the mail log shows exactly 1 email for T-4; fail if: a second email reaches the member" | api | agreed | fail 2026-01-22 book-work/slices/slice.project-archive-reminders/evidence/r1-proof.remind-once-still.md | TS-103 | n/a: written from the book |
| proof.remind-skips-done-task | task.remind.r.skip-done | "task T-5 is done and due now" | "actor.reminder-timer runs on screen.task-board" | "api: the mail log shows 0 emails for T-5; fail if: an email reaches the member" | api | agreed | pass 2026-01-22 book-work/slices/slice.project-archive-reminders/evidence/r1-proof.remind-skips-done-task.md | TS-104 | n/a: written from the book |
