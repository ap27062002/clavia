---
slice: slice.legal-review-row-upload-a-better-copy
kind: decision-review
round: 1
reviewer: lb-build
judged: dc5f2ffb7a37079f8ef542c547c9c77b81ec757302d52650cc885761ae1fe7a2
---

# Decision review, round 1: slice.legal-review-row-upload-a-better-copy

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 2 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| the table keeps its rows and columns; only this row's file and answers change | no: the row's file, its kind and its unreadable mark are sample store state, in memory, exactly the fields the book names (legal-review-row.f.file, .f.file-kind, .f.unreadable) | no: nobody is inside a run, a queue or a wait here; the row's own reading waits behind one already running and the book's ripple row says keep | no: nothing is removed; a better copy replaces a file, and the row's answers are re-read | no: no message is sent | no: nothing is charged | no: the sample holds no personal data beyond a name, and no personal field is copied into history (the page's `writes_history` is empty) | no: the who-may readings are the book's own condition (legal-review-table.c.may-change-documents) and an archived table shows no link (legal-review-table.c.is-read-only) |
| a reading already running or waiting goes on; the row's new reading waits behind it | no: a reading is sample store state, in memory | no: nobody is part way through a step here; the reading simply goes on | no: nothing is removed | no: no message is sent | no: nothing is charged | no: nothing personal is read or kept differently | no: the same Legal roles see the same reading |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | the table keeps its rows and columns | unclear | the ripple is two-way and the book's own ripple row (legal-review-row.upload-a-better-copy~legal-review-row.l.table) says keep: the table and its other rows and columns are not changed | no | fixed |

## Pre-mortems
It is 3 months later and the better copy failed. The likely reason: the dialog appended a row instead of
replacing the row's file, so the table grew a row and the unreadable one stayed. The slice already guards
against it: `hp.replace-write` requires one write that replaces the row's own file and keeps its name, place and
assignee, and the store's write goes through the one sample store (`hp.one-who-may`, `hp.unreadable-mark`),
which the unit test `app/src/data/reviewTables.test.ts` re-checks after the change.
