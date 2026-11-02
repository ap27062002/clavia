---
slice: slice.project-archive-reminders
kind: decision-review
round: 1
reviewer: decision-reviewer-1
judged: 6035bb869f7ae6fe9efbd9cce67a56754ef897d0ea0b2dc291e678ad3506f637
---

# Decision review, round 1: slice.project-archive-reminders

| measure | count |
|---|---|
| outcomes checked | 3 |
| reference quotes opened | 2 |
| two-way doors re-tested | 2 |
| pre-mortems written | 3 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-10-18.archive-dialog-count | no, the dialog only reads a count | no | no | no, the same reminders go | no | no | no |
| dec.2026-10-18.archive-send-race | no | no, the job already stops at archive in the book | no | no, it stops only sends the book says must not go | no | no | no |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| rv1.01 | dec.2026-10-18.archive-send-race | weak-proof | step 10 first had no Given line | yes | fixed |

## Pre-mortems
- dec.2026-10-18.archive-dialog-count failed because the count was wrong for archived tasks. Guarded: the count reads the same tasks the cancel reads. yes.
- dec.2026-10-18.archive-send-race failed because the job read in pages and missed one. Guarded: no; the proof covers one task only. Not blocking for a sample.
- q.task-reminder-after-archive failed because the person never answered. Guarded: the default keeps today. yes.
