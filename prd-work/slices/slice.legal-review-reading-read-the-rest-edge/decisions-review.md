---
slice: slice.legal-review-reading-read-the-rest-edge
kind: decision-review
round: 1
reviewer: lb-build
judged: 217936b408f5a61768ccc421d7510ddc9935cf3e
---

# Decision review, round 1: slice.legal-review-reading-read-the-rest-edge

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 5 |
| pre-mortems written | 1 |

## Blind door tests
| outcome | stored data | people part way | deletes data | sends to real people | money | law or privacy | permissions |
|---|---|---|---|---|---|---|---|
| the rest of a stopped reading is read once, leaving out what is gone or read since | no: the new reading lives in the sample store's readings array, in memory, as the book's own field list has it | no: a reading that waits or runs goes on, and the new reading waits its turn (legal-review-reading.start.r.one-reading-at-a-time-per-table); the stopped reading stays Stopped | no: nothing is removed; the 2 removed rows are only left out of the count | no: no message is sent | no: nothing is charged | no: the sample holds no personal data beyond a name | no: who may press it is legal-review-reading.read-the-rest.r.for-those-who-may-run-a-reading, which this slice does not build |
| a second press starts no second reading and the button goes once its rest is read | no: the only stored thing is the new reading's kind and the stopped reading it continues, both in memory | no: the second press is refused by reading the store, and nobody is left waiting | no: nothing is removed | no: no message is sent | no: nothing is charged | no: nothing personal is read or kept differently | no: the same Legal roles see the same row |

The other three two-way rows cases.md carries are the book's own ripple rows (table, columns, rows, started-by) and
the part-way row over legal-review-reading.s.running; all five answer `keep` and the book already answers them.

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| r.01 | the rest of a stopped reading is read once | unclear | the recipe's two rules are decided with their question answered, and the book's own ripple rows say keep; the sample store's readings array carries it (legal-review-reading.f.kind, legal-review-reading.f.state) | no | fixed |

## Pre-mortems
It is 3 months later and Read the other N failed. The likely reason: the second press was guarded by "a reading of this
table is already running" alone, so once the rest was Done a press read every document of the table again. The slice
already guards against it: the guard is a stored reading of kind read-the-rest for the same stopped reading, running or
done (`hp.the-guard-is-not-the-rule`), and the unit test re-presses the button after the rest is Done and reads the
table back to see one reading per document.
