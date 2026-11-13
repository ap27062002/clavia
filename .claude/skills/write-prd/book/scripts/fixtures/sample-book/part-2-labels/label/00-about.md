---
id: label
kind: thing
title: Label
part: part-2-labels
features: [feat.labels]
stored_as: labels
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Label

## 1. What it is
A short word with a color, put on tasks to group them. An import job makes labels; people can only delete them.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| label.f.name | name | `name` | text | yes | no | n/a: not an id | the word shown on the task | app:server/labels.py "name" |
| label.f.color | color | `color` | text | no | no | n/a: not an id | the label's color; grey when the import gives none | app:server/labels.py "grey" |
| label.f.scope | scope | `scope` | json | no | no | label.l.scope-project, label.l.scope-task, label.l.source | where a label made from a filter came from: its owner, a project or a task, and a source id | app:server/labels.py "owner_kind" |

## 3. States
None: a label has no states.

## 4. Part-way states
None: a label holds no people.

## 5. Part-way things that reach it
None: no person waits on a label.

## 6. Links it stores
One stored id, `scope.owner_id`, names a project or a task, so it has one row per target. The code does not say what `scope.source_id` names, so its row says unknown and names the question.

| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| label.l.scope-project | project | `scope.owner_id` when `scope.owner_kind` is project | one | nothing | id only | n/a: projects are never deleted | unknown q.label-scope-archived | n/a: projects are never merged | n/a: labels cannot be copied | app:server/labels.py "owner_id" |
| label.l.scope-task | task | `scope.owner_id` when `scope.owner_kind` is task | one | nothing | id only | n/a: tasks are never deleted | n/a: tasks have no archive | n/a: tasks are never merged | n/a: labels cannot be copied | app:server/labels.py "owner_id" |
| label.l.source | unknown | `scope.source_id` | one | nothing | id only | unknown q.label-source | unknown q.label-source | unknown q.label-source | n/a: labels cannot be copied | app:server/labels.py "Nothing says what source_id names" |

## 7. Points at me
Made by the script into [generated/points-at-me.md](../../generated/points-at-me.md). Not written here.

<!-- made by build.py: start. Do not edit by hand. -->
**What happens when someone acts on it:** [Delete a label](../../answers/label-delete.md).

**Links that store my id.** Each row is defined on the holder's page, with its answers when I am deleted, archived or merged.

| link | held by | depends on | if I am deleted | if I am archived | if I am merged |
|---|---|---|---|---|---|
| task.l.labels | [task](../../part-1-work/task/00-about.md) | id only | clear label.delete.r.untag | n/a: labels have no archive | n/a: labels are never merged |

**Everything that reaches me.** Every action on another thing that changes this thing or its members (task). The answer and its rule live on the page in the last column.

| when someone does | through | answer | what happens | decided by | full answer |
|---|---|---|---|---|---|
| project.archive (Archive a project) | label.l.scope-project | unknown | When a project is archived, what happens to the labels made from its filters? | q.label-scope-archived | [open](../../answers/project-archive.md) |
| project.archive (Archive a project) | label.l.scope-project | unknown | labels made from the project's filters: not known yet | q.label-scope-archived | [open](../../answers/project-archive.md) |
| task.create (Add a task) | task.l.labels | keep | each label is only pointed at and does not change | n/a: nothing changes on the label | [open](../../answers/task-create.md) |
| project.archive (Archive a project) | task.s.reminder-due | clear | the reminder is cancelled; no email goes | project.archive.r.stop-reminders | [open](../../answers/project-archive.md) |
| task.complete (Mark a task done) | task.s.reminder-due | clear | the reminder is cancelled | task.complete.r.cancel-reminder | [open](../../answers/task-complete.md) |

<!-- made by build.py: end -->

## 8. Conditions
None: no test is shared by several rules.

## 9. Always-true rules

#### label.r.owner-by-kind · The owner kind says what the owner id names
**The system shall** read `scope.owner_kind` to tell whether `scope.owner_id` names a project or a task, and shall treat a scope with no owner kind as a label with no owner.

```rule
id: label.r.owner-by-kind
ears: ubiquitous
uses: [label.l.scope-project, label.l.scope-task]
cases: []
states: []
level: edge
status: today
decision: none
questions: []
examples: [label.x.owner-by-kind]
sources:
  - app:server/labels.py "owner_kind"
```

```example
id: label.x.owner-by-kind
rules: [label.r.owner-by-kind]
case: link
states: []
given:
  - label L1 has owner kind task and owner id T1
  - label L2 has owner id P1 and no owner kind
when: a member opens the label settings
then:
  - L1 shows task T1 as its owner
  - L2 shows no owner
proof: none
```

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: labels come from an import job; not written here, see the Not written list on the features page | app:server/labels.py "Labels are made by an import job." |
| update | n/a: labels cannot be renamed | app:server/labels.py "People can only delete them." |
| delete | label.delete | app:web/LabelAdmin.tsx "Delete" |
| archive | n/a: labels have no archive | app:server/labels.py "People can only delete them." |
| restore | n/a: a deleted label is gone | app:server/labels.py "db.delete(" |
| move | n/a: labels sit in one flat list | app:server/labels.py "People can only delete them." |
| copy | n/a: labels cannot be copied | app:server/labels.py "People can only delete them." |
| merge | n/a: labels are never merged | app:server/labels.py "People can only delete them." |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| label.history.log | label.delete | one log row | label.f.name | yes: the row keeps the name it copied | no limit | app:server/labels.py "deleted" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| label.keep.until-deleted | A label is kept until someone deletes it. Its log row stays after that. | n/a: no duty names labels | app:server/labels.py "db.delete(" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions

```question
id: q.label-source
blocks: [label.l.source]
ask: What record does the source id of a label made from a filter name?
options: [a saved filter; an import row; nothing, it is a leftover]
default_if_no_answer: nothing, it is a leftover
door: two-way
level: edge
who: product owner
status: open
answer: none
```

```question
id: q.label-scope-archived
blocks: [label.l.scope-project]
ask: When a project is archived, what happens to the labels made from its filters?
options: [they stay as they are; they are deleted with the project's work]
default_if_no_answer: they stay as they are
door: two-way
level: edge
who: product owner
status: open
answer: none
```
