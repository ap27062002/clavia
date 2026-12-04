---
slice: slice.legal-review-instruction-remove
kind: decision-review
round: 1
reviewer: build-loop
judged: a59469814ae58879df2e855d3721740d60cf16de0871a03ab0c600613a5145d3
---

# Decision review, round 1: slice.legal-review-instruction-remove

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 1 |
| pre-mortems written | 0 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| the remove takes one instruction off the table and leaves every answer | no: the instruction lives in the sample store, in memory, and the book's own rule says an instruction is removed, not its answers (`legal-review-instruction.remove.r.answers-already-in-the-table-dont-change`) | no: an instruction holds nobody part way through anything, and a running reading goes on with the instructions it started with | yes: the remove ends one instruction of the table — the ticket's own decision names it, and the instruction has no other holder to ripple to (`legal-review-instruction.keep.with-its-table` answers what the table's delete does) | no: no message is sent, only the removed rule's words are said back in the chat | no: nothing is charged | no: the sample holds no personal data beyond the names the rules already quote, and a remove reads no document | yes: only the owner, Edit and Legal Admin remove; a Review or View person is refused (`legal-review-instruction.save.r.owner-edit-and-legal-admin-only`), which the book has already decided |

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | the remove ends one instruction of the table | held | the deletes-data door is held by the ticket itself: Harshal Kotti decided on 2 Dec 2026 that the Review Tables UI is built now with the backend hard coded in the app, and the book's own rule removes the instruction while every answer already in the table stays | no | fixed |
| r.02 | whoever asks a remove is allowed to | held | the who-may is the book's own decided rule `legal-review-instruction.save.r.owner-edit-and-legal-admin-only`, reaching `legal-review-table.c.may-change-columns`; the code reads it through the store's own `roleOn`, as `hp.who-may-lives-elsewhere` becomes a proof of | no | fixed |

## Pre-mortems
It is 3 months later and the remove shipped wrong. The likely reason: the remove spliced the instruction out of a
list the chat kept itself, so the table beside the chat still read the instruction it thought it removed. The slice
already guards against it: every read and write goes through the one sample store (`hp.one-store`,
`hp.one-write-that-takes-one-off`), and the store's own test re-checks that after a remove its instruction list is
one shorter in the same session.
