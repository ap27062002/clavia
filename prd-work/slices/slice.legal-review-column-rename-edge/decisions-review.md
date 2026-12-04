---
slice: slice.legal-review-column-rename-edge
kind: decision-review
round: 1
reviewer: lb-build
judged: 67b3f74531d5754996b1573efa25c58378d58509faa531cfaf0cff536b95b176
---

# Decision review, round 1: slice.legal-review-column-rename-edge

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 2 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| the column card's rename keeps the old name for a name the table has or no name | no: the rename writes the sample store's own column, in memory, as the book's own field | no: nobody is inside a run, a queue or a wait here | no: nothing is removed | no: no message is sent | no: nothing is charged | no: the sample holds no personal data beyond a name | no: who may rename a column (legal-review-table.c.may-change-columns) is not changed |
| a renamed column's new name shows in its header and in every prompt that mentions it | no: the mention holds the column id and nothing is copied | no: nobody is part way through anything here | no: nothing is removed | no: no message is sent | no: nothing is charged | no: nothing personal is read or kept differently | no: the same Legal roles see the same tables |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | the column card's rename keeps the old name for a name the table has or no name | unclear | both rules are decided (legal-review-column.rename.r.a-taken-or-empty-name, .r.renaming-renames-the-mention) and the slice keeps their text; the rename writes the sample store's own column | no | fixed |

## Pre-mortems
It is 3 months later and the column rename failed. The likely reason: the card kept its own copy of the
columns, so the name the store refused never reached the header, or the mention still rendered a column id.
The slice already guards against it: every read and write goes through the one sample store (`hp.one-store`,
the store's own tests), and `hp.mention-renders-from-the-column` makes the mention render from the column.
