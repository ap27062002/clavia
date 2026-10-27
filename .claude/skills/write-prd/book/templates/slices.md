---
id: book.slices
kind: slices
title: Slices
status: draft
---
<!-- TEMPLATE for slices.md. A slice is one trigger (an action id), one actor, and one result a person can see.
     rows: the rule and row ids it needs. blocked by: the q. ids that block it, or "none".
     status: ready or not ready. A slice is ready only when none of its rows is unknown. -->

# Slices

A slice is one trigger, one actor, and one result a person can see. It is ready only when none of its rows is unknown.

<!-- EXAMPLE ROW below (made-up projects-and-tasks app). Replace it. -->
| id | trigger | actor | result you can see | rows | blocked by | status |
|---|---|---|---|---|---|---|
| slice.add-and-remind | task.create | actor.member | a task added with a due date in the past brings one email within 5 minutes | task.create.r.reminder-set, task.remind.r.send-once | q.remind-retry | not ready |
