---
id: proofs.task-event-label-name
kind: proofs
slice: slice.task-event-label-name
status: locked
---

# Proofs: slice.task-event-label-name

## 1. Proofs
| id | rule | kind | oracle | setup | action | expected |
|---|---|---|---|---|---|---|
| proof.event-has-label-name | label.remove-from-task.r.event-names-label | new | stored | task T1 has label Urgent | a member takes Urgent off T1 | one task event for T1 with label_name Urgent |
| proof.old-events-show-name | task-event.f.label-name | new | stored | an event written before the release for label L2 | the move runs | the event's label_name is L2's name |
| proof.event-keeps-label-id | label.remove-from-task.r.event-keeps-id | ripple | stored | task T2 has label Later | a member takes Later off T2 | one task event for T2 with label_id of Later |

## 2. Lock
| proof | hash | locked at | locked by |
|---|---|---|---|
| proof.event-has-label-name | 0000000000000001 | 2026-01-19 | writer-1 |

## 3. Changed after lock
None: nothing changed.
