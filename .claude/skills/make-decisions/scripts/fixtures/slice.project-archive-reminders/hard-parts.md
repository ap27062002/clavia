---
id: hard-parts.slice.project-archive-reminders
kind: hard-parts
slice: slice.project-archive-reminders
change: chg.2026-10-18.project-archive-reminders
status: draft
---

# Hard parts: slice.project-archive-reminders

## 1. Finders
| finder | source read | file | rows |
|---|---|---|---|
| code | the code of project.archive | finders/code.md | 2 |

## 2. Hard parts
| id | hard part | why it is hard for this change | found by | evidence | becomes | status |
|---|---|---|---|---|---|---|
| hp.archive-during-send | archive and send at the same moment | the reminder job reads tasks, then sends; an archive in between still sends | code.1 | app:server/projects.py:18 "cancelled" | q.archive-while-sending | kept |
| hp.reminder-row-name | cancelled reminder history | the history row must keep the task title after the task is deleted | code.2 | app:server/projects.py:18 "cancelled" | proof: the cancelled reminder row shows the task title after delete | kept |

## 3. Prompt list
| prompt | hard parts it led to, or why it does not apply |
|---|---|
| Two things at the same time | hp.archive-during-send |
