---
slice: slice.lb-1989-review-table-chat-panel
kind: decision-review
round: 1
reviewer: lb-build
judged: 9e1f7d3a6c5b4a2f8e0d1c7b6a5f4e3d2c1b0a9f8e7d6c5b4a3f2e1d0c9b8a7f
---

# Decision review, round 1: slice.lb-1989-review-table-chat-panel

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 2 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| the chat beside a table keeps the table that was open | no: the chat writes which table is open beside it in the sample store, in memory, as the book's own field | no: nobody is inside a run, a queue or a wait here | no: nothing is removed | no: no message is sent | no: nothing is charged | no: the sample holds no personal data beyond a name | no: the who-may readings are the book's own conditions (legal-review-table.c.may-use-the-chat, .c.may-change-columns) |
| the canvas shows the new table in the place of the old one | no: the canvas is a person's own view, in memory | no: nobody is part way through anything here | no: neither table is removed | no: no message is sent | no: nothing is charged | no: nothing personal is read or kept differently | no: the same Legal roles see the same tables |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | the chat beside a table keeps the table that was open | unclear | the ripple is two-way and the book's own ripple row (legal-review-chat.open-a-table~legal-review-chat.l.open-table) says keep: neither table changes; the sample store's `legal-review-chat.f.open-table` carries it | no | fixed |

## Pre-mortems
It is 3 months later and the chat beside a table failed. The likely reason: the chat kept its own copy of
the table's columns or documents, so the column a person added by chat never reached the table. The slice
already guards against it: every read and write goes through the one sample store (`hp.one-store`, the unit
test `app/src/data/reviewTables.test.ts` re-checks it), and the chat's own test reads the table back after the
Add-a-column change.
