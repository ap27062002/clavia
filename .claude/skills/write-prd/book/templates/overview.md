---
id: book.overview
kind: front
title: What <App> is
status: draft
---
<!-- TEMPLATE for part-0-front/overview.md. Replace every <...>.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# What <App> is

## In one paragraph
<Who uses the app, what they keep in it, and what it does for them. Three to five plain sentences.>

## The main flow
<One sentence that names the main things in the order people meet them, in bold.>

<!-- EXAMPLE picture below. Draw the real main flow: one box per thing, one arrow per link. -->
```mermaid
flowchart LR
  project[Project] --> task[Task]
  label[Label] --> task
  task --> reminder[Reminder email]
```

## Features
<!-- EXAMPLE ROW below. One row per feature; the full list is on features.md. -->
| feature | one line | depth | in or out |
|---|---|---|---|
| feat.tasks | group work and remind people | full | in |

## What it is not
<!-- EXAMPLE ROW below. One row per thing people may expect that the app does not do. -->
| not doing | reason |
|---|---|
| chat or comments | the table exists, but no screen uses it |
