---
id: book.features
kind: front
title: Features
status: draft
---

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

| feature | name | part | depth | in or out | chapter | one-line job | why this depth |
|---|---|---|---|---|---|---|---|
| feat.tasks | Projects and tasks | part-1-work | full | in | [feature-tasks.md](../part-1-work/feature-tasks.md) | group work and remind people | a reminder is an email that cannot be taken back |
| feat.labels | Labels | part-2-labels | small | in | [feature-labels.md](../part-2-labels/feature-labels.md) | tag tasks | a label sends nothing |

## Not written
Things and actions the code has that this book leaves out on purpose. The build copies this table into generated/coverage.md, and the inventory check accepts each row in place of a page.

| inventory id | what | reason |
|---|---|---|
| task.edit | edit a task's title or due date | not-written: a plain field edit; it waits for the open change note on task edits |
| label.create | make labels | not-written: labels come from an import job with no screen |
| comment | comments on tasks | not-written: the table exists in the code but no screen uses it yet |

## Open questions
None: open questions live on the pages they block.
