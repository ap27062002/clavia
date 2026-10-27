---
id: quiz
kind: thing
title: Quiz
status: draft
---

# Quiz

## 1. What it is
A quiz whose rules say which lessons a learner must finish first.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| quiz.l.lesson | lesson | `rules[].lesson_id` | many | nothing | id only | clear lesson.delete.r.removes-lesson | n/a: no archive | n/a: no merge | n/a: no copy | app:server/quiz.py:4 "lesson_id" |
