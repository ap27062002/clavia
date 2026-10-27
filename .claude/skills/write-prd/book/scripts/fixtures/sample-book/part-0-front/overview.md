---
id: book.overview
kind: front
title: What Taskboard is
status: draft
---

# What Taskboard is

## In one paragraph
Taskboard lets a team put its work in projects. Each task belongs to one project and one person. A task with a due date sends its person one reminder email when the date comes.

## The main flow
Members make **projects**, add **tasks**, tag them with **labels**, and mark them done. A **reminder job** emails people about due tasks.

```mermaid
flowchart LR
  project[Project] --> task[Task]
  label[Label] --> task
  task --> reminder[Reminder email]
```

## Features
| feature | one line | depth | in or out |
|---|---|---|---|
| feat.tasks | group work and remind people | full | in |
| feat.labels | tag tasks | small | in |

The full list, with the parts left out, is on [features.md](features.md).

## What it is not
| not doing | reason |
|---|---|
| chat or comments | the comments table exists, but no screen uses it |
| time tracking | out of scope: nothing records hours against a task |
