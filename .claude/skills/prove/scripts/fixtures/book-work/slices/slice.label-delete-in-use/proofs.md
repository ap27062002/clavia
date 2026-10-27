---
id: proofs.label-delete-in-use
kind: proofs
slice: slice.label-delete-in-use
change: chg.2026-01-20.label-delete-in-use
status: locked
---

# Proofs: slice.label-delete-in-use

## 1. Proofs
| id | rule | kind | oracle | setup | action | expected |
|---|---|---|---|---|---|---|
| proof.label-delete-refused | label.delete.r.in-use | new | api, stored | label L1 is on open task T1 | a member deletes L1 | the reply is in_use; L1 is still stored |
| proof.label-delete-names-tasks | label.delete.r.names-tasks | new | screen | label L1 is on open tasks T1 and T2 | a member deletes L1 on the Labels page | the dialog says Can't delete "L1" and lists T1 and T2 |

## 2. Lock
| proof | hash | locked at | locked by |
|---|---|---|---|
| proof.label-delete-refused | e40d0b5bbec51ef9 | 2026-01-20 | proofs-writer-1 |
| proof.label-delete-names-tasks | 94896f2c9b7bc831 | 2026-01-20 | proofs-writer-1 |

## 3. Changed after lock
None: no proof changed after the lock.
