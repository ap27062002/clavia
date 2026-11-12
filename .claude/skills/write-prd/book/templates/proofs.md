---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---
<!-- TEMPLATE for <book>/proofs.md: the one test store of the app. One row per expected result a test can check.
     write-proofs writes rows from the book alone, one feature at a time, as soon as the feature's main questions
     are answered (status draft, then agreed after a fresh review). Nobody edits an agreed row's expected by hand.
     prove's record_runs.py fills "last run" and "test case" for a slice. Every night, lead-loop runs every agreed row
     (prove/scripts/all_rows.py): it makes a Test Studio case for a screen row with none, and writes each "last run".
     The columns live in write-prd's book/scripts/parse.py (PROOFS_COLS); upgrade_book.py adds a new one to old books.
     proves: the book ids the row proves: rules, and the ripple or part-way rows they settle.
     setup, action, expected: in double quotes. setup: the records and people, by name, made the way a user makes
       them. action: the actor id, a name, and what they do, on which screen. id. expected: parts that start with
       screen:, stored:, api: or run:, then one "fail if:" part; at least one screen: or stored: part.
     oracle: stored, screen, api, run; exactly the kinds of parts in expected.
     status: draft, or agreed.
     last run: "not run" until a run; then "<pass or fail> <date> <evidence path or link>".
     test case: the Test Studio case id, or "none yet".
     source: n/a: written from the book (or the bug it came from); after agree, "; agreed hash <hash>" of the row's
             setup, action, expected and oracle and the rule sentences it proves.
     Screen states: for every screen. id an action names, one row per normal, empty, error, deleted-item and
       long-content (names longer than their box, more items than fit, read at 2 widths in px), naming the proof
       rows that show it or n/a: <why this screen cannot reach it>. -->

# Proofs

Each proof is an expected result that a test can check. An agent that does not build the change wrote it.

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
<!-- EXAMPLE ROWS below (a made-up projects-and-tasks app). Delete them when you make the page. -->
| proof.remind-once | task.remind.r.send-once | "task T1 is due at 09:00 and waits for its reminder" | "actor.reminder-timer runs at 09:05" | "stored: T1 has exactly 1 reminder row, state sent; screen: T1 shows Reminder sent 09:05; fail if: a second email reaches Ana" | stored, screen | agreed | not run | none yet | n/a: written from the book; agreed hash 0123456789abcdef |

## Screen states

| screen | state | rows |
|---|---|---|
| screen.task-board | normal | proof.remind-once |
| screen.task-board | empty | n/a: a project always has its board |
| screen.task-board | error | n/a: no row reaches a refusal on this screen |
| screen.task-board | deleted-item | n/a: a deleted project has no board |
| screen.task-board | long-content | n/a: no row of this feature fills the board yet |
