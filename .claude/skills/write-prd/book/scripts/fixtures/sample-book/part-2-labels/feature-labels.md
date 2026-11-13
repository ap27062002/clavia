---
id: feat.labels
kind: feature
title: Labels
part: part-2-labels
depth: small
status: draft
actors: [actor.member]
load: n/a: an import job makes labels, and a person deletes one now and then
cost: n/a: a delete is one update, with no outside service
---

# Labels

## 1. Job
When tasks pile up, I want to tag them with labels, so I can find related work.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.labels.scope.delete | in | delete a label | old labels clutter the board | app:web/LabelAdmin.tsx "Delete" · pm:request-2026-01-10.md "may delete a label they no longer need." |
| feat.labels.scope.create | out | make labels by hand | an import job makes them | app:server/labels.py "Labels are made by an import job." |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.labels.step.delete | delete a label | screen.label-admin.delete | label.delete |

## 4. Work with no screen
None: the label import job is not written in this book.

## 5. Targets
None: no target names labels.

## 6. Slices
None: no slice is planned for labels.

## 7. Questions about scope
None: nothing about scope is open.
