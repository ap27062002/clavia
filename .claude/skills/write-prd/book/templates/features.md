---
id: book.features
kind: front
title: Features
status: draft
---
<!-- TEMPLATE for part-0-front/features.md.
     depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action), or unknown (q.<id>).
     The book is written whole at every depth. Depth says which questions are asked: small asks only main ones, medium and full ask edge ones too (CONTRACT.md K79).
     The "Not written" table is the one home for things and actions the code has and the book leaves out.
     The build copies it into generated/coverage.md. Each reason starts with "not-written: ".
     Code the app has and nothing calls is no scope choice: write "not-written: no caller: <why>". Report R41 lists
     each one every run, as code to wire up or take out.
     A feature is an area of the app a person would name: a menu item or a big part of one. Its name is the
     word the screen shows, at most 5 words, no sentence, no date or ticket (K112). A job or one request is a
     scope row of the feature it belongs to. This page holds no history: who asked and when go in CHANGES.md. -->

# Features

Every feature of the app, with its depth and whether it is in. Depth: small (the happy path), medium (plus refusals and links), full (every case answered for every action).

<!-- EXAMPLE ROW below (made-up projects-and-tasks app). Replace it. -->
| feature | name | part | depth | in or out | chapter | one-line job | why this depth |
|---|---|---|---|---|---|---|---|
| feat.tasks | Projects and tasks | part-1-work | full | in | [feature-tasks.md](../part-1-work/feature-tasks.md) | group work and remind people | a reminder is an email that cannot be taken back |

## Not written
Things and actions the code has that this book leaves out on purpose.

<!-- EXAMPLE ROW below. The inventory id is a thing id or an action id from inventory.json. -->
| inventory id | what | reason |
|---|---|---|
| label.create | make labels | not-written: labels come from an import job with no screen |

## Open questions
None: open questions live on the pages they block.
