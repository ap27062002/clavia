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
| proof.event-has-label-name | label.remove-from-task.r.event-names-label | "task T1 has label Urgent" | "actor.member takes Urgent off T1 on screen.task" | "stored: one task event for T1 with label_name Urgent; fail if: the event has no label_name" | stored | agreed | not run | none yet | n/a: written from the book |
| proof.old-events-show-name | label.remove-from-task.r.event-names-label | "an event written before the release for label L2" | "actor.member opens the history of the task on screen.task after the move runs" | "stored: the event's label_name is L2's name; fail if: the event's label_name is empty" | stored | agreed | not run | none yet | n/a: written from the book |
| proof.event-keeps-label-id | label.remove-from-task.r.event-keeps-id | "task T2 has label Later" | "actor.member takes Later off T2 on screen.task" | "stored: one task event for T2 with label_id of Later; fail if: the event has no label_id" | stored | agreed | not run | none yet | n/a: written from the book |

## Screen states

| screen | state | rows |
|---|---|---|
| screen.task | normal | proof.event-has-label-name, proof.old-events-show-name, proof.event-keeps-label-id |
| screen.task | empty | n/a: a task that has a label to take off is not empty |
| screen.task | error | n/a: no row reaches a refusal on this screen |
| screen.task | deleted-item | n/a: a deleted task has no history |
