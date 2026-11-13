---
id: <thing>
kind: thing
title: <Thing name>
part: part-<n>-<menu area>
features: [feat.<feature>]
stored_as: <table name>
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---
<!-- TEMPLATE for part-<n>-<menu area>/<thing>/00-about.md. The folder name is the thing id.
     A thing gets a folder if a person acts on it by itself, or another record stores its id,
     or the same JSON shape is stored in 2 or more things. Otherwise it is a field.
     parent: the thing whose JSON holds it, or none. held_by: things that store this JSON shape.
     A planned thing (status: planned) has only "## 1. What it is", and may add "## 2. Fields".
     Every section with a table needs the table or a line "None: <reason>".
     Sections 2, 10, 11 and 12 always need their table.
     Answers on a link come from one list: block, cascade, clear, keep, copy, old-for-started, new-for-all, unknown.
     An answer cell is "<answer> <rule id>", "unknown <q. id>", or "n/a: <reason>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <Thing name>

## 1. What it is
<Two or three plain sentences.>

## 2. Fields
<!-- EXAMPLE ROWS below. type: text, number, bool, date, choice, id, json, list. personal: yes or no.
     An id or json field names its link rows in "holds ids of"; any other type says "n/a: <reason>".
     required: yes, no, or `when <mode field id> = <value>` when a mode field picks this field to hold the content.
     A mode field lists every value in its type cell, `choice: <a>, <b>, <c>`, and marks a value that picks
     no field `<c> (none)`. Every value names its field, says (none), or has an open question (check K73).
     A field a rule sets to a fixed value lists its values the same way; every value a rule sets is in the list (check K93).
     A nested part the store may leave out is `no`. scan-gaps checks every reader handles every shape. -->
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| task.f.assignee-email | assignee email | `assignee_email` | text | yes | yes | n/a: not an id | where the reminder goes | app:server/tasks.py "assignee_email" |
| task.f.labels | tags | `tags` | json | no | no | task.l.labels | the labels on the task, as a list of label ids | app:server/tasks.py "label_id" |

## 3. States
<!-- Each state of one thing has its own label in "state" (check K70). When "enters by" names the state
     an action enters from, write it as "<action>, from <state label>" or name the state id. A lock rule
     (cases: [locked]) must not refuse that action in that state (check K69). EXAMPLE ROW below. -->
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| task.s.done | Done | the work is finished | `done = true` | task.complete | n/a: a done task is never opened again | yes | app:server/tasks.py "True" |

## 4. Part-way states
<!-- Only for a thing that holds people part way through something that moves on its own. EXAMPLE ROW below. -->
| id | state | place stored as | how a person enters | how a person leaves | source |
|---|---|---|---|---|---|
| task.s.reminder-due | Waiting for a reminder | `reminder_state = due` | task.create, when the task has a due date | task.remind, task.complete, project.archive | app:server/tasks.py "due" |

## 5. Part-way things that reach it
<!-- Part-way states that this thing's actions reach, and the link they go through.
     Every action on this thing then needs one part-way row per state named here (check K18). EXAMPLE ROW below. -->
| id | part-way states | through link | source |
|---|---|---|---|
| project.reach.open-reminders | task.s.reminder-due | task.l.project | app:server/projects.py "reminder_state" |

## 6. Links it stores
<!-- One row per id this thing stores, on the side that stores it. This row is the one home of what
     happens when the target is deleted, archived or merged, or this holder is copied.
     enforced by: foreign key, write check, nightly sweep, nothing. depends on: "id only" or a field id of the target.
     For a JSON link, "stored at" names the path, so the inventory check can match it.
     One stored id that can name 2 things (the inventory says "a|b"): one row per target, each naming the path,
     and one rule whose uses names every one of those rows: how a reader tells which, an empty or old value too (K108).
     A stored id whose target the code does not show: "to" is unknown, and the row names the question (q.<slug>).
     EXAMPLE ROW below. -->
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| task.l.labels | label | `tags[].label_id` | many | nothing | id only | clear label.delete.r.untag | n/a: labels have no archive | n/a: labels are never merged | n/a: tasks are never copied | app:server/tasks.py "label_id" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

## 8. Conditions
<!-- A named yes/no test that several rules use. EXAMPLE ROW below. -->
| id | name | test, in plain words | source |
|---|---|---|---|
| task.c.can-remind | can get a reminder | the task is not done, its reminder is due, its due time has come, and its project is active | app:server/reminders.py "if task.done or project.status" |

## 9. Always-true rules
<!-- EXAMPLE rule and example below. A rule is a "#### <id> · <title>" heading, one bold EARS sentence,
     then its rule block. ears: event (When), state (While), unwanted (If), optional (Where),
     ubiquitous (The system shall), complex (While/When/If/Where). status: today (needs sources),
     decided (needs a decision id), unknown or conflict (need questions), or removed (kept for its history;
     no live ripple or part-way row may name it). Every rule has an example that lists the rule back.
     level (optional): main for the happy path, what the person sees first, law or privacy; edge for the
     rest (who may, limits, links on delete, a run that stops part way, two at once, retries). No level
     means main. scan-gaps copies it onto the rule's gap rows, so edge work gets its own ticket (CONTRACT.md K79).
     feature (optional): feat.<page>.scope.<row>, when a feature adds this rule on an action page homed in
     another feature. The rule is then that feature's work: its proof rows, its level and its questions count
     there. No feature means the action's home feature (check K78). -->

#### project.r.who-may · Only people with the write permission change work
**The system shall** let a person change projects, tasks and labels only when their role holds `project.write`, and shall check this on the server for every call.

```rule
id: project.r.who-may
ears: ubiquitous
uses: []
cases: [who-may]
states: []
level: edge
status: today
decision: none
questions: []
examples: [project.x.outsider-refused]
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

## 10. Actions
<!-- One row for each of the 8 core verbs (create, update, delete, archive, restore, move, copy, merge),
     each naming an action id or "n/a: <reason>". Domain verbs follow.
     One verb may have 2 or more rows, one action each, when the actions share no started_from
     (a screen delete and a flow-step delete). EXAMPLE ROWS below. -->
| verb | action | source |
|---|---|---|
| create | task.create | app:web/TaskBoard.tsx "Add task" |
| update | n/a: editing a task is not written yet; see the Not written list on the features page | app:server/tasks.py "Tasks live in one project." |
| delete | n/a: tasks are finished, never deleted | app:server/tasks.py "Tasks live in one project." |
| archive | n/a: tasks have no archive | app:server/tasks.py "Tasks live in one project." |
| restore | n/a: nothing to restore | app:server/tasks.py "Tasks live in one project." |
| move | n/a: a task cannot move to another project | app:server/tasks.py "Tasks live in one project." |
| copy | n/a: tasks are never copied | app:server/tasks.py "Tasks live in one project." |
| merge | n/a: tasks are never merged | app:server/tasks.py "Tasks live in one project." |
| complete | task.complete | app:web/TaskBoard.tsx "Mark done" |

## 11. History rule
<!-- "copies fields" lists field ids. A field marked personal may never be copied (check F2).
     If the code does copy one, list it anyway, and add a conflict row in section 13 that names this
     history row and an open question (q.<thing>-history-personal). F2 then passes and R14 lists it.
     F2 also reads field ids named in "record written". When the record is this thing's own row (a send
     log, a login event), say "itself" there ("the send row itself"): F2 then counts every personal field
     the writing actions list in writes_fields. Only field ids count in "copies fields"; a decision id may
     sit beside them. EXAMPLE ROW below. -->
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| task.history.events | task.create, task.complete | one task history row, of a type from kind.task-event | task.f.title | yes: the row keeps the title it copied | 365 days | app:server/store.py "HISTORY_KEEP_DAYS = 365" |

## 12. Keep and erase rule
<!-- EXAMPLE ROW below. -->
| id | rule | duty | source |
|---|---|---|---|
| task.keep.with-project | Tasks are kept as long as their project. History rows go after a year. | n/a: no duty names tasks | app:server/store.py "HISTORY_KEEP_DAYS = 365" |

## 13. Conflicts
<!-- Two sources that disagree. Each row names the question that settles it. EXAMPLE ROW below. -->
| id | source a says | source b says | question | source |
|---|---|---|---|---|
| task.conflict.due-time | the code sends at the due minute | the help page says the evening before | q.reminder-time | app:server/reminders.py "due_at_before" |

## 14. Open questions

<!-- EXAMPLE question below. options are split by ";", or by " | " when an option holds a ";". door: one-way (hard to undo) or two-way.
     default_if_no_answer may be "wait" only for a one-way door. -->
```question
id: q.reminder-time
blocks: [task.conflict.due-time]
ask: Should a reminder go out at the due minute or the evening before?
options: [at the due minute (the code today); the evening before (the help page)]
default_if_no_answer: at the due minute (the code today)
door: two-way
level: main
who: product owner
status: open
answer: none
```
