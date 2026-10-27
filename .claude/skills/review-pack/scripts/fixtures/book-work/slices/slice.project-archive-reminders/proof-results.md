---
id: proof-results.project-archive-reminders
kind: proof-results
slice: slice.project-archive-reminders
status: draft
---

# Proof results: slice.project-archive-reminders

| proof | round | result | evidence | kind | rule | bug |
|---|---|---|---|---|---|---|
| proof.archive-stops-reminder | 1 | fail | evidence/r1-proof.archive-stops-reminder.md | new | project.archive.r.check-before-send | the job read the project before the archive |
| proof.archive-stops-reminder | 2 | pass | evidence/r2-proof.archive-stops-reminder.md | new | project.archive.r.check-before-send | none |
| proof.archive-keeps-tasks | 1 | pass | evidence/r1-proof.archive-keeps-tasks.md | ripple | project.archive.r.keep-tasks | none |
| proof.remind-once-still | 1 | fail | evidence/r1-proof.remind-once-still.md | ripple | task.remind.r.send-once | the job ran twice: 2 emails |
| proof.remind-skips-done-task | 1 | pass | evidence/r1-proof.remind-skips-done-task.md | ripple | task.remind.r.skip-done | none |
