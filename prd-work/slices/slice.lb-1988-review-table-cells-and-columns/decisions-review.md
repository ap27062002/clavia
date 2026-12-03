---
slice: slice.lb-1988-review-table-cells-and-columns
kind: decision-review
round: 1
reviewer: lb-build
judged: 218e99bd66fe81ece127bb9a748a65fac5f5075bc5b93b44de4a58ad9a855da8
---

# Decision review, round 1: slice.lb-1988-review-table-cells-and-columns

| measure | count |
|---|---|
| outcomes checked | 1 |
| reference quotes opened | 1 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| q.legal-review-answer-history-store-and-keep | no: no field or shape changes; the sample store writes its line in memory for the session | no: no answer already written changes meaning, and the card reads its lines fresh | no: nothing is removed; a line goes with its answer, as before | no: nothing leaves the app | no: nothing is charged | yes: each line keeps the acting person's id, a personal field, for as long as the answer | no: everyone on the table already sees every answer and its history |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | q.legal-review-answer-history-store-and-keep | agree | the question is answered (Hitansh Chandra, 2026-11-30) and carried by dec.2026-11-30.answer-history-lives-as-long-as-the-answer; this change only calls the line, and the book's own history rule names the fields it copies | no | fixed |

## Pre-mortems
It is 3 months later and the cell card's History leaked a name. The likely reason: a line outlived its answer
or copied a value the rule does not name. The guards: the line lives on the answer in the store and goes with
it, and its fields are the four the book's history rule names.

## Open findings
None.