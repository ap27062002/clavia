---
id: proofs.project-archive-reminders
kind: proofs
slice: slice.project-archive-reminders
status: draft
---

# Proofs: slice.project-archive-reminders

| id | rule | kind | expected |
|---|---|---|---|
| proof.archive-stops-reminder | project.archive.r.check-before-send | new | a task due now in an archived project gets no email in 10 minutes |
| proof.archive-keeps-tasks | project.archive.r.keep-tasks | ripple | the 3 tasks of the archived project are still listed |
| proof.remind-once-still | task.remind.r.send-once | ripple | a task in a live project still gets exactly 1 email |
