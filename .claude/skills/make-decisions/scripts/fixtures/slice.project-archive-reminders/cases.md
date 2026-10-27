---
id: cases.project-archive-reminders
kind: cases
slice: slice.project-archive-reminders
change: chg.2026-10-18.project-archive-reminders
status: draft
---

# Cases: slice.project-archive-reminders

## 1. What changes
A user archives a project. Its open tasks stay, and their waiting reminders are cancelled.

## 2. Actions the change touches
| action | thing | verb | why it is touched | in book |
|---|---|---|---|---|
| project.archive | project | archive | chg names project.archive.r.stop-reminders | yes |

## 3. Ripple rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.l.project | ripple | task.l.project | keep | keep | each task keeps its project | none | two-way | see project.archive.r.tasks-stay |

## 4. Part-way rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | part-way | task.s.reminder-due | clear | clear | the book cancels the reminder; sending it instead is a choice for the person | q.task-reminder-after-archive | one-way | see project.archive~task.s.reminder-due |

## 5. Step kind rows
None: project archive edits no list of kinds.

## 6. History rows
None: no history rule names project.archive.

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| project.archive.k.same-time | other | task.s.reminder-due | unknown | block | an archive while the reminder job sends has no lock. Decided: dec.2026-10-18.archive-send-race. | q.archive-while-sending | two-way | see project.archive.k.same-time |
| project.archive.t.confirm | other | screen.project-list.archive | no | keep | the dialog does not say reminders are cancelled. Decided: dec.2026-10-18.archive-dialog-count. | q.project-archive-dialog | two-way | see project.archive.t.confirm |

## 8. Questions

```question
id: q.task-reminder-after-archive
blocks: [project.archive~task.s.reminder-due]
ask: When a project is archived, should the reminders of its open tasks still go out?
options: [cancel waiting reminders; still send waiting reminders]
default_if_no_answer: cancel waiting reminders
door: one-way
who: product owner
status: open
answer: none
```

```question
id: q.archive-while-sending
blocks: [project.archive.k.same-time]
ask: What happens when a project is archived at the moment the reminder job sends?
options: [the job reads the archive state just before each send; no lock]
default_if_no_answer: the job reads the archive state just before each send
door: two-way
who: product owner
status: answered
answer: the job reads the archive state just before each send (dec.2026-10-18.archive-send-race)
```

```question
id: q.project-archive-dialog
blocks: [project.archive.t.confirm]
ask: Should the archive dialog say how many waiting reminders it will cancel?
options: [say the number of reminders it cancels; keep the dialog as it is]
default_if_no_answer: say the number of reminders it cancels
door: two-way
who: product owner
status: answered
answer: say the number of reminders it cancels (dec.2026-10-18.archive-dialog-count)
```
