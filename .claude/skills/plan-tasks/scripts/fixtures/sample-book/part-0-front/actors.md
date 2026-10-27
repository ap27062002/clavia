---
id: book.actors
kind: front
title: Actors
status: draft
---

# Actors

Everyone and everything that starts an action: people by role, timers, and attackers.
"Starts actions" lists the actions this actor starts with no screen control. Actions started from a screen are on [screens/index.md](../screens/index.md).

| id | name | type | wants | may | must not | starts actions | source |
|---|---|---|---|---|---|---|---|
| actor.member | Member | person | plan and finish shared work | roles holding `project.write` change projects, tasks and labels | change work without `project.write` | n/a: starts its actions from screens | app:server/store.py:1 "Every write checks the caller's permission on the server." |
| actor.reminder-timer | Reminder job | timer | send reminders for due tasks | runs every 5 minutes with no user | send a second reminder for one task | task.remind | app:server/reminders.py:1 "Runs every 5 minutes." |
| actor.outsider | Outsider | attacker | change work they have no right to, by calling the server directly | nothing beyond their role | change anything without `project.write` | n/a: an attacker starts nothing that is allowed | app:server/store.py:1 "Every write checks" |
