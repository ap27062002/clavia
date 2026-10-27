---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---

# Proofs

Each proof is a locked expected result that a test can check. An agent that does not build the change wrote it.
The full proof (setup, action, expected and what counts as fail) is in the slice file named in "source".

| id | proves | setup | action | oracle | status | last run | source |
|---|---|---|---|---|---|---|---|
| proof.remind-once | task.remind.r.send-once | "task T1 is due at 09:00 and waits for its reminder" | "the reminder job runs at 09:05" | stored, screen | locked | not run; test case: none yet | app:server/reminders.py:1 "Sends one reminder email per due task." |
