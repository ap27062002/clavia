---
slice: slice.lb-1986-review-tables-list-foundation
kind: decision-review
round: 1
reviewer: lb-build
judged: 0c15f532c00586a02dafeba35e18e7e9e4155698ee0262b368b21342022539e7
---

# Decision review, round 1: slice.lb-1986-review-tables-list-foundation

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 1 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| dec.2026-12-02.the-review-tables-list-follows-the-prototype | no: the column order and the menu's second line are drawn from the book, and nothing new is stored | no: nobody is inside a run, a queue or a wait here | no: nothing is removed | no: no message is sent | no: nothing is charged | no: nothing personal is read or kept differently | no: the same Legal roles see the same page |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | dec.2026-12-02.the-review-tables-list-follows-the-prototype | unclear | the choice is two-way and moves only what the list draws; the prototype's own words are the source, and the PM's words still beat it where they disagree | no | fixed |

## Pre-mortems
It is 3 months later and the Review Tables list failed. The likely reason: the sample store drifted
from the book's who-may conditions. The outcome already guards against it: the who-may readings are
the book's own conditions (legal-review-table.c.may-see, .c.may-archive-and-delete) and the unit test
`app/src/data/reviewTables.test.ts` re-checks them.
