---
id: proofs.<slug>
kind: proofs
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
status: locked
---
<!-- The shape of <work>/slices/<slice-id>/proofs.md that prove reads. write-proofs (S4) writes it.
     prove never edits this file.
     kind: new (a rule the change adds or changes) or ripple (an old rule the change could break).
     oracle: stored, screen, api or run. Two or more are joined with ", ". A pass needs evidence of each.
     rule: the rule id the proof proves. It exists in the book, or in chg.md as added or changed.
     The lock: python3 <prove>/scripts/lock.py <this file> prints one hash per proof. write-proofs copies
     them into section 2 when it locks. A proof changed after that needs a row in section 3.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Proofs: slice.<thing>-<slug>

## 1. Proofs
<!-- EXAMPLE ROWS below. -->
| id | rule | kind | oracle | setup | action | expected |
|---|---|---|---|---|---|---|
| proof.label-delete-refused | label.delete.r.in-use | new | api, stored | label L1 is on open task T1 | a member deletes L1 | the reply is in_use naming T1; L1 is still stored |
| proof.task-delete-keeps-history | task.delete.r.history-kept | ripple | stored | task T2 has 2 history rows | a member deletes T2 | both history rows are still stored, with the task title |

## 2. Lock
| proof | hash | locked at | locked by |
|---|---|---|---|
| proof.label-delete-refused | 1a2b3c4d5e6f7a8b | 2026-01-20 | proofs-writer-1 |
| proof.task-delete-keeps-history | 8b7a6f5e4d3c2b1a | 2026-01-20 | proofs-writer-1 |

## 3. Changed after lock
<!-- One row per proof whose hash changed after the lock. reason: why, in plain words. decided by: a
     person, or the decision id. With no rows, write one line: "None: no proof changed after the lock." -->
None: no proof changed after the lock.
