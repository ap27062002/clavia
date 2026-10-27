---
id: cases.project-archive
kind: cases
slice: slice.project-archive
change: chg.2026-02-01.archive-cancels-all
status: draft
---

# Cases: slice.project-archive

## 1. What changes
Archiving a project cancels the reminder of every waiting task. Today it reads only the first 200 tasks.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| project.archive | project | archive | chg names project.archive.r.stop-reminders | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.l.project | end-of-life | task.l.project | keep | keep | tasks keep their project after an archive | none | two-way | see project.archive~task.l.project |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | clear | clear | every waiting reminder is cancelled, past the first 200 tasks too | none | two-way | see project.archive~task.s.reminder-due |

## 5. Step kind rows
None: a project has no flow steps.

## 6. History rows
None: the archive writes no history row.

## 7. Other rows
None: no other rows.

## 8. Questions
None: no questions.
