---
id: project
kind: thing
title: Project
part: part-1-work
stored_as: projects
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Project

## 1. What it is
A group of tasks.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| project.f.pinned | pinned | `pinned.task_ids` | json | no | no | project.l.pinned-task | tasks shown at the top | app:server/tasks.py:3 "pinned.task_ids" |

## 3. States
None: a project has no states.

## 4. Part-way states
None: nobody waits on a project.

## 5. Part-way things that reach it
None: nothing reaches it.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| project.l.pinned-task | task | `pinned.task_ids[]` | many | nothing | id only | keep | n/a: tasks have no archive | n/a: tasks are never merged | copy | app:server/tasks.py:3 "pinned.task_ids" |

## 7. Points at me
Made by the script.

## 8. Conditions
None: no shared tests.

## 9. Always-true rules
None: no rules.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | n/a: not in this sample | app:server/tasks.py:2 "PROJECTS = " |

## 11. History rule
None: no history.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| project.keep.forever | kept until deleted | n/a: no duty | app:server/tasks.py:2 "PROJECTS = " |

## 13. Conflicts
None: none.

## 14. Open questions
None: none.
