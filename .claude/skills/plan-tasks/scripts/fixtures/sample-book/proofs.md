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
| proof.archive-stops-reminder | project.archive.r.stop-reminders | "project P1 has 250 tasks, each waiting for a reminder" | "actor.member archives P1 on screen.project-list" | "stored: no task of P1 is still waiting for a reminder; fail if: a reminder email goes for a task of P1" | stored | agreed | not run | none yet | n/a: written from the book; agreed hash 4db6798edcc4b293 |
| proof.archive-keeps-project | project.archive~task.l.project | "project P1 has 3 open tasks" | "actor.member archives P1 on screen.project-list" | "screen: screen.task-board of P1 lists its 3 tasks; fail if: a task of P1 is missing from the board" | screen | agreed | not run | none yet | n/a: written from the book; agreed hash 18aa40422dd9cdf4 |

## Screen states

| screen | state | rows |
|---|---|---|
| screen.project-list | normal | proof.archive-stops-reminder, proof.archive-keeps-project |
| screen.project-list | empty | n/a: a member who archives a project has at least one project |
| screen.project-list | error | n/a: no row reaches a refusal on this screen |
| screen.project-list | deleted-item | n/a: a deleted project is not on the list |
