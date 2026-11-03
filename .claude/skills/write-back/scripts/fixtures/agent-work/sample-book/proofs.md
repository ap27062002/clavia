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
| proof.remind-once | task.remind.r.send-once | "task T1 is due at 09:00 and waits for its reminder" | "actor.reminder-timer runs at 09:05" | "stored: T1 has exactly 1 reminder row, state sent; screen: screen.task-board shows Reminder sent 09:05; fail if: a second email reaches Ana" | stored, screen | agreed | pass 2026-01-21 sample-book-work/slices/slice.add-and-remind/evidence/remind-once-2.txt | none yet | n/a: written from the book |
| proof.remind-retry-once | task.remind.r.send-once | "task T2 for Ben is due and the first email send fails" | "actor.reminder-timer runs again one minute later" | "stored: T2 has at most 1 reminder row; fail if: a second email reaches Ben" | stored | draft | not run | none yet | n/a: written from the book |

## Screen states

| screen | state | rows |
|---|---|---|
| screen.task-board | normal | proof.remind-once |
| screen.task-board | empty | n/a: a project always has its board |
| screen.task-board | error | n/a: no row of this feature reaches a refusal on this screen yet |
| screen.task-board | deleted-item | n/a: a deleted project has no board |
