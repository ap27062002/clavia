---
id: proofs.project-archive
kind: proofs
slice: slice.project-archive
status: locked
---

# Proofs: slice.project-archive

## 1. Proofs
| id | rule | kind | oracle | setup | action | expected |
|---|---|---|---|---|---|---|
| proof.archive-stops-reminder | project.archive.r.stop-reminders | new | stored | project P1 has 250 tasks, each waiting for a reminder | a member archives P1 | no task of P1 is still waiting for a reminder, and no reminder email goes |
| proof.archive-keeps-project | project.archive~task.l.project | ripple | screen | project P1 has 3 open tasks | a member archives P1 | each of the 3 tasks still names P1 |

## 2. Lock
| proof | hash | locked at | locked by |
|---|---|---|---|
| proof.archive-stops-reminder | 1a2b3c | 2026-02-01 | proof-writer-1 |
| proof.archive-keeps-project | 4d5e6f | 2026-02-01 | proof-writer-1 |

## 3. Changed after lock
None: nothing changed after the lock.
