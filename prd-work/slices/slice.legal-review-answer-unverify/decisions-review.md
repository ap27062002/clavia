---
slice: slice.legal-review-answer-unverify
kind: decision-review
round: 1
reviewer: lb-1922-unverify-review
judged: 27f174a42677bb8ff1543f6f36e11bf05f745d5b864c4baee82bebca094e1e8c
---

# Decision review, round 1: slice.legal-review-answer-unverify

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
| r.01 | q.legal-review-answer-history-store-and-keep | agree | the question is answered (Hitansh Chandra, 2026-11-30) and carried by dec.2026-11-30.answer-history-lives-as-long-as-the-answer; this change writes one line of the existing kind `kind.legal-review-answer-event.removed-the-verification`, whose fields are the four the book's own history rule names, and it adds no new copy of a person | no | fixed |

## Pre-mortems
It is 3 months later and an unverify leaked a name or lost one. The likely reasons: Undo made the person who
pressed Undo the verifier, or the line outlived its answer. The guards: the unverify hands Undo back the
person and the date it took off, so Undo writes them and not the presser (hp.undo-needs-a-copy), and the line
lives on the answer in the store and goes with it.

## Open findings
None.
