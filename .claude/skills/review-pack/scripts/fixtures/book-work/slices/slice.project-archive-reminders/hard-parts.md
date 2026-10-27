---
id: hard-parts.project-archive-reminders
kind: hard-parts
slice: slice.project-archive-reminders
status: draft
---

# Hard parts: slice.project-archive-reminders

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.job-mid-send | the job is sending when the archive lands | the job read the project 5 minutes ago | code.1 | app:server/reminders.py:22 "for task in due_tasks(batch)" | proof: archive during a send | kept |
| hp.restore-sends-late | a restored project sends all missed reminders at once | nothing stores which reminders were skipped | book.1 | see project.archive.r.stop-reminders | out of slice: slice.project-restore | kept |
