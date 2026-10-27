---
id: brief-review.<thing>-<slug>
kind: brief-review
slice: slice.<thing>-<slug>
round: 1
status: draft
---
<!-- TEMPLATE for <work>/slices/<slice-id>/brief-review.md. The brief reviewer writes it.
     One row per finding. id: rv<round>.<nn>. kind: missing-care, wrong-quote, wrong-side, missing-row,
     missing-proof, cannot-build, unclear. blocking: yes or no. status: open, fixed (a reviewer re-checked it),
     fixed by writer: <brief, row, what changed> (no round 2 runs), or sent to <step>: <why>.
     check.py counts every other "yes" row as R04. Done needs R04 = 0.
     Lines after an "EXAMPLE" note are made up (a billing app). Replace them. -->

# Brief review: slice.<thing>-<slug>, round 1

## Counts

| what | count |
|---|---|
| briefs read | 3 |
| build and move briefs built in the head, step by step | 2 |
| test briefs built in the head (of all test briefs) | 1 of 1 |
| code quotes opened | 4 |
| cares tested against the code | 18 |

## Findings

<!-- EXAMPLE ROW below. evidence: a path and a quote a script can find, or a brief id and row id. -->
| id | brief | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | brief.1 | missing-care | read-limit says n/a, but app:server/billing.py:26 "reminders.list(inv.id, limit=100)" | yes | open |
