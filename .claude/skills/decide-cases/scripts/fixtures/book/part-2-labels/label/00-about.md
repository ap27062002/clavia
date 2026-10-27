---
id: label
kind: thing
title: Label
status: draft
---

# Label

## 1. What it is
A tag on tasks.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| label.f.kind | kind | `kind` | choice | yes | no | n/a: not an id | what the label means | app:server.py:2 "def delete_label" |

## 10. Actions
| verb | action | source |
|---|---|---|
| delete | label.delete | app:server.py:2 "def delete_label" |
| update | label.update | app:server.py:2 "def delete_label" |
