---
id: project
kind: thing
title: Project
status: draft
---

# Project

## 1. What it is
A project holds tasks and a list of reminder steps.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| project.f.steps | steps | `steps` | json | no | no | n/a: not an id | the reminder steps | app:server.py:11 "project.steps = steps" |

## 5. Part-way things that reach it
| id | part-way states | through link | source |
|---|---|---|---|
| project.reach.open-reminders | task.s.reminder-due | task.l.project | app:server.py:11 "people part way through walk" |

## 10. Actions
| verb | action | source |
|---|---|---|
| update | project.edit-steps | app:server.py:10 "def save_steps" |
