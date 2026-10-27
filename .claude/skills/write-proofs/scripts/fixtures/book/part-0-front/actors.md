---
id: book.actors
kind: front
title: Actors
status: draft
---

# Actors

| id | name | type | wants | may | must not | starts actions | source |
|---|---|---|---|---|---|---|---|
| actor.admin | Course admin | person | keep courses tidy | delete lessons | delete a lesson a quiz needs | n/a: starts its actions from screens | app:server/lessons.py:1 "admins only" |
| actor.learner | Learner | person | finish a course | open lessons | change lessons | n/a: starts its actions from screens | app:server/lessons.py:1 "admins only" |
