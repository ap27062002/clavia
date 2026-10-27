---
id: book.actors
kind: front
title: Actors
status: draft
---
<!-- TEMPLATE for part-0-front/actors.md.
     type is one of: person, role, program, timer, agent, outside, attacker.
     "starts actions" lists action ids this actor starts with no screen control, or "n/a: <reason>".
     Every attacker must appear in at least one who-may example (check K27). -->

# Actors

Everyone and everything that starts an action: people by role, timers, programs, outside systems, agents and attackers.
"Starts actions" lists the actions this actor starts with no screen control. Actions started from a screen are on [screens/index.md](../screens/index.md).

<!-- EXAMPLE ROWS below (made-up projects-and-tasks app). Replace them. -->
| id | name | type | wants | may | must not | starts actions | source |
|---|---|---|---|---|---|---|---|
| actor.reminder-timer | Reminder job | timer | send reminders for due tasks | runs every 5 minutes with no user | send a second reminder for one task | task.remind | app:server/reminders.py:1 "Runs every 5 minutes." |
| actor.outsider | Outsider | attacker | change work they have no right to, by calling the server directly | nothing beyond their role | change anything without the write permission | n/a: an attacker starts nothing that is allowed | app:server/store.py:1 "Every write checks" |
