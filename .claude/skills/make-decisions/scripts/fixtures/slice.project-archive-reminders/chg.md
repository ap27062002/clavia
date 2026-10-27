---
id: chg.2026-10-18.project-archive-reminders
kind: change
title: Sample change note for slice.project-archive-reminders
slice: slice.project-archive-reminders
status: open
---
<!-- SAMPLE INPUT. check-today (S1) writes this file. make-decisions fills the decisions: line, writes each decision into the rows it changes, and writes each changed rule's new sentence (rule_text) into section 3, with scripts/name_decisions.py. -->

# Sample change note for slice.project-archive-reminders

## 1. Why
A sample, so the worked example and the test show the decisions line being filled.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| project.archive.r.stop-reminders | changed | part-1-work/project/archive.md | sample row; why: request; decided: dec.2026-10-18.archive-send-race: the job reads the archive state just before each send |
| project.archive.t.confirm | changed | part-1-work/project/archive.md | decided: dec.2026-10-18.archive-dialog-count: say the number of reminders it cancels |
| project.archive.k.same-time | changed | part-1-work/project/archive.md | decided: dec.2026-10-18.archive-send-race: the job reads the archive state just before each send |

## 3. New and changed rows in full

```change
id: chg.2026-10-18.project-archive-reminders
why: sample
decisions: [dec.2026-10-18.archive-dialog-count, dec.2026-10-18.archive-send-race]
added: []
changed: [project.archive.r.stop-reminders, project.archive.t.confirm, project.archive.k.same-time]
removed: []
```

### part-1-work/project/archive.md, 2. Rules

#### project.archive.r.stop-reminders · Archiving cancels waiting reminders
**When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, and the reminder job shall read the archive state just before each send, so no reminder email goes out after the archive.
