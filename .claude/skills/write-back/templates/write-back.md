---
id: wb.<slice slug>
slice: slice.<thing>-<slug>
change: chg.<yyyy-mm-dd>.<slug>
book: <book-dir>
gaps: data/gaps.json, or none
as_built: <as-built>, or none
status: open
---
<!-- TEMPLATE for <work>/slices/<slice-id>/write-back.md. start.py writes it; agents fill the "todo" cells;
     finish.py sets status to done. check.py reads every table below by its exact header.
     Lines after an "EXAMPLE" note are made up (a projects-and-tasks app). Replace them. -->

# Write-back: <slice id>

## 1. Rules now in code
<!-- One row per rule whose every proof that ran passed. "was" is the status at start. "now" must be today,
     or "not moved: made up run" when release.md says made_up: yes.
     source: the code quote now in the rule block, from the newest saved version. EXAMPLE ROW below. -->
| rule | proof | was | now | source | page |
|---|---|---|---|---|---|
| task.remind.r.send-once | proof.remind-once | decided | today | app:server/automations/send-reminders_3.json "marks the reminder sent in the same write" | part-1-work/task/remind.md |

## 2. Bugs
<!-- One row per row of bugs.md, and one per proof that failed in any round (bug id fail:<proof id>).
     A bugs.md row that a fail row names (same bug. id) is listed once, as fail:<proof id>.
     A check in a skill this run may not edit: where and test are "proposed: <skill>".
     becomes: check, proof or rule. A proof is a new draft row in the book's data/proofs.json. new id: the check id, proof id or rule id that now exists.
     where: the skill script that holds the check, or the book page that holds the proof or rule.
     test: for a check, the test file that plants the fault; otherwise "n/a: <reason>". EXAMPLE ROWS below. -->
| bug | what | becomes | new id | where | test |
|---|---|---|---|---|---|
| bug.remind-retry-twice | a failed send was retried and a second reminder went out | proof | proof.remind-retry-once | data/proofs.json | n/a: a proof is its own test |
| fail:proof.remind-once | the build marked the reminder sent before the email went | check | S9X1 | skills/fixture-skill/scripts/check.py | skills/fixture-skill/scripts/test_check.py |

## 3. Gaps closed
<!-- One row per gap row whose every proof passed. start.py writes "finish.py writes it" in "reason written";
     finish.py writes the reason there and into the gap list. No agent fills this cell.
     EXAMPLE ROW below. -->
| gap | book id | proof | reason written |
|---|---|---|---|
| rule-differs:task.remind.r.send-once | task.remind.r.send-once | proof.remind-once | fixed: proof.remind-once (chg.2026-01-21.remind-once) |

## 4. Rows re-checked
<!-- recheck.py adds rows from generated/recheck.md: row = the id to re-read, changed = the id this change touched.
     result: ok, or changed: <the id you changed>. EXAMPLE ROW below. -->
| row | changed | result | note |
|---|---|---|---|
| task.c.can-remind | task.remind.r.send-once | ok | the condition still matches the code: a done task or a paused project is passed over |

## 5. As-built book
<!-- One row per book folder this change touched, after the code reader and the from-code owners ran again.
     Write "None: <reason>" instead of a table when there is no as-built book yet. EXAMPLE ROW below. -->
| folder | reader run at | owners run | result |
|---|---|---|---|
| part-1-work/task | 2026-01-21T10:00:00Z | action-page-writer | task.remind.r.send-once now cites send-reminders_3.json |
