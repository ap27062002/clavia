---
id: release.project-archive-reminders
kind: release
slice: slice.project-archive-reminders
released_to: test-tenant
released_at: 2026-01-22 10:00
undo_tested: yes
status: draft
---

# Release: slice.project-archive-reminders

## 1. What was released
| what | kind | before | after |
|---|---|---|---|
| Reminder job | automation | version 6 | version 7 |

## 2. Old data moved
None: no stored row changes shape; the 1,240 queued reminders wait for q.project-archive-delete-old-reminders.

## 3. How to undo
1. Deploy Reminder job version 6 again.
2. Run proof.remind-once-still to see reminders go out again.

## 4. Watch after release
| what | alarm when | who looks |
|---|---|---|
| reminders sent per hour | drops below half of last week's hour | the on-call engineer |

## 5. Run log
| when | brief | agent | result | report |
|---|---|---|---|---|
| 2026-01-22 09:40 | rb.1 | nebula:automation-agent | ok | release/rb.1.json |
