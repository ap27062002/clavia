---
id: kind.<list>
kind: kinds
title: <List name>
of: <the field or column that stores the value>
closed: yes
status: draft
---
<!-- TEMPLATE for part-<n>-<menu area>/kinds-<list>.md. A closed list: step kinds, filter kinds, history types.
     A kind never owns an action; it calls action ids, or says "n/a: <reason>".
     status: built, unsupported, gated, removed, planned. outside effect: yes or no.
     "listens to" names the history kind a trigger kind listens to, or "n/a: <reason>".
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# <List name>

## 1. What the list is
<Where the value is stored, who reads it, and whether the list is closed.>

## 2. Kinds
<!-- EXAMPLE ROW below. -->
| id | value stored | label | status | calls actions | stores links | outside effect | listens to | source |
|---|---|---|---|---|---|---|---|---|
| kind.task-event.reminded | `reminded` | Reminder sent | built | n/a: a history row calls nothing | n/a: it names its task only | no | n/a: a history row is not a trigger | app:server/store.py:9 "HISTORY_TYPES" |

## 3. Open questions
None: the list is closed and known.
