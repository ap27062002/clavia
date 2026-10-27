---
id: proof-results.label-delete-in-use
kind: proof-results
slice: slice.label-delete-in-use
change: chg.2026-01-20.label-delete-in-use
tenant: test.example.com
run_by: prover-1
built_by: [brief.backend-1, brief.frontend-1]
round: 1
lock_checked_at: 2026-10-18T06:10:45Z
status: draft
---

# Proof results: slice.label-delete-in-use

## 1. Lock check

| proof | hash in lock | hash now | lock result |
|---|---|---|---|
| proof.label-delete-refused | e40d0b5bbec51ef9 | e40d0b5bbec51ef9 | match |
| proof.label-delete-names-tasks | 94896f2c9b7bc831 | 94896f2c9b7bc831 | match |

## 2. Results

| proof | round | result | evidence | kind | rule | bug |
|---|---|---|---|---|---|---|
| proof.label-delete-refused | 1 | pass | evidence/r1-label-delete-refused.md | new | label.delete.r.in-use | none |
| proof.label-delete-names-tasks | 1 | fail | evidence/r1-label-delete-names-tasks.md | new | label.delete.r.names-tasks | bug: bug.label-delete-lists-no-tasks: the dialog says Can't delete "L1" but lists no tasks |
| proof.task-labels-kept | 1 | pass | evidence/r1-task-labels-kept.md | ripple | task.r.labels-kept | none |

## 3. Rules reached with no proof

| rule | reached by |
|---|---|
| task.r.open-keeps | label.delete~task.s.open |

## 4. Result checker

| proof | verdict | what was read again | finding |
|---|---|---|---|
| proof.label-delete-names-tasks | agree | fetch_test_case_last_execution tc_201: FAILED at step 7 | none |
| proof.label-delete-refused | agree | get_records app_label lbl_p1_0120: total 1 | none |
| proof.task-labels-kept | agree | get_records app_task tsk_p1_0120: label_ids ["lbl_p1_0120"] | none |
