---
id: book.slices
kind: slices
title: Slices
status: draft
---

# Slices

A slice is one trigger, one actor, and one result a person can see. It is ready only when none of its rows is unknown.

| id | trigger | actor | result you can see | rows | blocked by | status |
|---|---|---|---|---|---|---|
| slice.add-and-remind | task.create | actor.member | a task added with a due date in the past brings one email within 5 minutes | task.create.r.reminder-set, task.remind.r.send-once | q.remind-retry | not ready |
