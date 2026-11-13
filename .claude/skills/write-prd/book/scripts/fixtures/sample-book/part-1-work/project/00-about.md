---
id: project
kind: thing
title: Project
part: part-1-work
features: [feat.tasks]
stored_as: projects
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Project

## 1. What it is
One piece of shared work that groups tasks. A project is never deleted. When the work ends, a member archives it.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| project.f.name | name | `name` | text | yes | no | n/a: not an id | the name people see on the board | app:server/projects.py "if not name.strip():" |
| project.f.owner-name | owner name | `owner_name` | text | yes | yes | n/a: not an id | the name of the person who made it | app:server/projects.py "owner_name" |
| project.f.status | status | `status` | choice | yes | no | n/a: not an id | active or archived | app:server/projects.py "archived" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| project.s.active | Active | tasks can be added | `status = active` | project.create | project.archive | no | app:server/projects.py "active" |
| project.s.archived | Archived | the work has ended; no new tasks | `status = archived` | project.archive | n/a: nothing brings a project back (q.project-restore) | yes | app:server/projects.py "archived" |

## 4. Part-way states
None: a project holds no people waiting. The waiting people are task owners; their state is on [task/00-about.md](../task/00-about.md).

## 5. Part-way things that reach it
| id | part-way states | through link | source |
|---|---|---|---|
| project.reach.open-reminders | task.s.reminder-due | task.l.project | app:server/projects.py "reminder_state" |

## 6. Links it stores
None: a project stores no other record's id.

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Archive a project](../../answers/project-archive.md), [Create a project](../../answers/project-create.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| label.l.scope-project | [label](../../part-2-labels/label/00-about.md) | id only | n/a: projects are never deleted | unknown q.label-scope-archived | n/a: projects are never merged |
| task.l.project | [task](../task/00-about.md) | project.f.status | n/a: projects are never deleted | keep project.archive.r.tasks-stay | n/a: projects are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (task). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| task.create (Add a task) | task.l.project | block | an archived project refuses the new task | task.create.r.project-active | [open](../../answers/task-create.md) |
| task.complete (Mark a task done) | task.s.reminder-due | clear | the reminder is cancelled | task.complete.r.cancel-reminder | [open](../../answers/task-complete.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by several rules.

## 9. Always-true rules

#### project.r.who-may · Only people with the write permission change work
**The system shall** let a person change projects, tasks and labels only when their role holds `project.write`, and shall check this on the server for every call.

```rule
id: project.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
status: today
decision: none
questions: []
examples: [project.x.outsider-refused, project.x.member-allowed]
proofs: []
sources:
  - app:server/store.py "Every write checks the caller's permission on the server."
```

```example
id: project.x.outsider-refused
rules: [project.r.who-may]
case: who-may
states: []
given:
  - Sam's role has no `project.write`
  - actor.outsider is Sam, calling the archive endpoint directly
when: Sam asks to archive project P1
then:
  - the call is refused
  - P1 stays active
proof: none
```

```example
id: project.x.member-allowed
rules: [project.r.who-may]
case: who-may
states: []
given:
  - Ana's role holds `project.write`
when: Ana archives project P1
then:
  - P1 is archived
  - read back: the project list shows P1 as archived
proof: none
```

#### project.r.lost-answer-looks-again · A lost answer looks again before a retry
**When** the answer to New project or Add task is lost (a timeout, a 502 or a 504), **the system shall** look for the new record every 2 seconds for 10 seconds before it lets the person try again, and shall show the record once if it lands in that time.

```rule
id: project.r.lost-answer-looks-again
ears: event
uses: []
cases: [lost-answer]
states: []
status: today
decision: none
questions: []
examples: [project.x.lost-answer-lands-late]
proofs: []
sources:
  - app:web/ProjectList.tsx "look again every 2 seconds for 10 seconds before the person may try again"
```

```example
id: project.x.lost-answer-lands-late
rules: [project.r.lost-answer-looks-again]
case: lost-answer
states: []
given:
  - Ana types "Call Bo" and clicks Add task on project P1
  - the server answers 504, and the task lands 4 seconds later
when: the screen looks again
then:
  - Add task stays off until the look ends
  - the board shows "Call Bo" once
  - read back: P1 holds 1 task called "Call Bo"
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | project.create | app:web/ProjectList.tsx "New project" |
| update | n/a: a project's name cannot be changed in this app | app:server/projects.py "Projects: create and archive." |
| delete | n/a: projects are never deleted | app:server/projects.py "There is no delete." |
| archive | project.archive | app:web/ProjectList.tsx "Archive this project?" |
| restore | n/a: nothing brings an archived project back; see q.project-restore | app:server/projects.py "Projects: create and archive." |
| move | n/a: projects sit in one flat list | app:web/ProjectList.tsx "The list of projects." |
| copy | n/a: projects cannot be copied | app:server/projects.py "Projects: create and archive." |
| merge | n/a: projects are never merged | app:server/projects.py "Projects: create and archive." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| project.history.log | project.create, project.archive | one log row per change; the create row also keeps the owner name | project.f.name, project.f.owner-name | yes: the row keeps the name it copied | no limit | app:server/projects.py "log(" · app:server/projects.py "the log keeps the owner name too" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| project.keep.forever | Projects and their log rows are kept with no time limit. | n/a: no duty names projects | app:server/projects.py "There is no delete." |

## 13. Conflicts
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| project.conflict.log-copies-owner | the owner name is marked personal | the create log row (project.history.log) copies the owner name | q.project-history-personal | app:server/projects.py "owner_name" · app:server/projects.py "the log keeps the owner name too" |

## 14. Open questions

```question
id: q.project-restore
blocks: [project.s.archived]
ask: Should a member be able to bring an archived project back?
options: [no, archive is final (today); yes, with a Restore button]
default_if_no_answer: no, archive is final (today)
door: two-way
level: main
who: product owner
status: open
answer: none
```

```question
id: q.project-history-personal
blocks: [project.conflict.log-copies-owner, project.history.log]
ask: The create log row keeps the owner's name, which is personal. Should it?
options: [keep the name (today); keep only the owner's id (recommended)]
default_if_no_answer: keep the name (today)
door: one-way
level: main
who: privacy owner
status: open
answer: none
```
