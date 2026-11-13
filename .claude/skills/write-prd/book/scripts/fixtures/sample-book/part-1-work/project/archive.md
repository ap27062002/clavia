---
id: project.archive
kind: action
thing: project
verb: archive
title: Archive a project
feature: feat.tasks.scope.projects
who_may: [actor.member]
started_from: [screen.project-list.archive]
touches: [task.l.project, label.l.scope-project]
writes_fields: [project.f.status]
writes_history: []
edits_kinds: []
reads: [task]
status: draft
old_ids: []
---

# Archive a project

<!-- made by build.py: start. Do not edit by hand. -->
> **Full answer:** [answers/project-archive.md](../../answers/project-archive.md) joins this page with every linked thing, person part way through, kind, trigger and question it reaches.
<!-- made by build.py: end -->

## 1. What it does
A member chooses Archive on a project and confirms. The project stops taking new tasks.
Its open tasks stay where they are, and their waiting reminders stop.

## 2. Rules

#### project.archive.r.tasks-stay · Open tasks stay in an archived project
**When** a project is archived, **the system shall** leave each of its tasks in place, with its project unchanged.

```rule
id: project.archive.r.tasks-stay
ears: event
uses: [task.l.project]
cases: [link]
states: []
status: today
decision: none
questions: []
examples: [project.archive.x.tasks-stay]
proofs: []
sources:
  - app:server/projects.py "open tasks keep their project_id"
```

#### project.archive.r.stop-reminders · Archiving cancels waiting reminders
**When** a project is archived, **the system shall** cancel the reminder of every task in it that still waits for one, so no reminder email goes out.

```rule
id: project.archive.r.stop-reminders
ears: event
uses: [task.f.reminder-state]
cases: [in-progress, outside]
states: [task.s.reminder-due]
level: edge
status: decided
decision: dec.2026-01-20.pm-is-the-reference
questions: [q.archive-while-sending]
examples: [project.archive.x.reminder-cancelled]
proofs: []
sources:
  - app:server/projects.py "cancelled"
  - pm:request-2026-01-10.md "Archiving a project must stop its reminders."
  - pm:answers.md "yes, one email may still go"
```

#### project.archive.r.asks-first · Archive asks before it acts
**When** a member chooses Archive on a project, **the system shall** ask "Archive this project?" first, and archive it only after the member confirms; Cancel leaves the project as it was.

```rule
id: project.archive.r.asks-first
ears: event
uses: [project.f.status]
cases: [confirm-first]
states: []
status: today
decision: none
questions: []
examples: [project.archive.x.asks-first]
sources:
  - app:web/ProjectList.tsx "confirm: "
```

## 3. Examples

```example
id: project.archive.x.tasks-stay
rules: [project.archive.r.tasks-stay]
case: link
states: []
given:
  - project P1 holds open tasks T1 and T2
when: a member archives P1
then:
  - T1 and T2 still belong to P1
  - read back: the project list, after the member leaves P1, shows P1 as archived, and its board still lists T1 and T2
proof: none
```

```example
id: project.archive.x.reminder-cancelled
rules: [project.archive.r.stop-reminders]
case: in-progress
states: [task.s.reminder-due]
given:
  - task T1 in project P1 is due tomorrow and waits for its reminder
when: a member archives P1 today
then:
  - the reminder of T1 is cancelled
  - Ana, who owns T1, gets no email tomorrow
  - read back: the reminder job's run tomorrow finds no reminder due for T1
proof: none
```

```example
id: project.archive.x.asks-first
rules: [project.archive.r.asks-first]
case: confirm-first
states: []
given:
  - project P1 is active
when: a member chooses Archive on P1, then Cancel
then:
  - the screen asked "Archive this project?" first
  - P1 is still active
  - read back: the project list, opened again, shows P1 as active
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| project.archive~task.l.project | task.l.project | keep | each task keeps its project; the board shows the project as archived | project.archive.r.tasks-stay | today | see project.archive.r.tasks-stay |
| project.archive~label.l.scope-project | label.l.scope-project | unknown | labels made from the project's filters: not known yet | q.label-scope-archived | unknown | n/a: the code does not say |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| project.archive~task.s.reminder-due | task.s.reminder-due | clear | the reminder is cancelled; no email goes | project.archive.r.stop-reminders | today | see project.archive.r.stop-reminders |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| project.archive.k.same-time | same-time | q.archive-while-sending |
| project.archive.k.copy | copy | n/a: projects cannot be copied |
| project.archive.k.outside | outside | project.archive.x.reminder-cancelled |
| project.archive.k.who-may | who-may | project.r.who-may |
| project.archive.k.time | time | n/a: the archive takes effect at once |
| project.archive.k.changed-while-open | changed-while-open | n/a: the project list reloads the row after any write, and the row has no edits to lose |
| project.archive.k.input-while-busy | input-while-busy | n/a: Archive turns off until the call ends |
| project.archive.k.empty-input | empty-input | n/a: Archive takes no input; it acts on the open project |
| project.archive.k.deleted-link | deleted-link | n/a: a task deleted before the archive has no reminder left to cancel |
| project.archive.k.read-cap | read-cap | n/a: the archive cancels reminders with one update over the project's tasks; no read returns rows |
| project.archive.k.server-check | server-check | project.r.who-may |
| project.archive.k.outside-value | outside-value | n/a: the archive cancels reminders and sends no value out |
| project.archive.k.outside-must-not-hold | outside-must-not-hold | n/a: the archive cancels reminders and sends nothing out |
| project.archive.k.confirm-first | confirm-first | project.archive.r.asks-first |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| project.archive.t.confirm | screen.project-list.archive | Archive this project? | waiting reminders are cancelled too, and the dialog does not say so | project.archive.r.stop-reminders | no |

## 8. Open questions

```question
id: q.archive-while-sending
blocks: [project.archive.r.stop-reminders]
ask: If the reminder job is sending for a task at the moment its project is archived, may that one email still go?
options: [yes, one email may still go (today, as far as the code shows); no, the job checks the project again just before it sends]
default_if_no_answer: yes, one email may still go (today, as far as the code shows)
door: two-way
level: edge
who: product owner
status: answered
answer: yes, one email may still go (pm:answers.md "yes, one email may still go")
```
