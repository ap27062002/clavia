---
id: book.proofs
kind: front
title: Proofs
status: draft
---

# Proofs

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
| proof.label-delete-refused | label.delete.r.in-use | "label L1 is on open task T1" | "actor.member Ben opens screen.labels and deletes L1" | "api: the reply is in_use; stored: L1 is still stored; fail if: L1 is gone" | api, stored | agreed | not run | none yet | n/a: written from the book |
| proof.label-delete-names-tasks | label.delete.r.names-tasks | "label L1 is on open tasks T1 and T2" | "actor.member Ben opens screen.labels and deletes L1" | "screen: the dialog says Can't delete L1 and lists T1 and T2; fail if: the dialog names no task" | screen | agreed | not run | none yet | n/a: written from the book |
| proof.task-labels-kept | task.r.labels-kept | "task T1 names label L1" | "actor.member Ben opens screen.labels and deletes L1" | "stored: T1 still names L1; fail if: T1 loses L1" | stored | agreed | not run | none yet | n/a: written from the book |
| proof.task-open-keeps | task.r.open-keeps | "open task T1 names label L1" | "actor.member Ben opens screen.labels and deletes label L2" | "stored: T1 still names L1; fail if: T1 loses L1" | stored | agreed | not run | none yet | n/a: written from the book |
