---
slice: slice.legal-review-chat-answer-which-ones
kind: decision-review
round: 1
reviewer: lb-build
judged: 0b7a2ae023a2ffc42ccfb7d5ccc18192feb6c6155d66096484bb3b219bf1d704
---

# Decision review, round 1: slice.legal-review-chat-answer-which-ones

| measure | count |
|---|---|
| outcomes checked | 0 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 0 |

## Blind door tests
None: the slice has no decision and no question of its own. The eight rules it builds are the book's own,
decided by dec.2026-10-27.pm-is-the-reference and dec.2026-12-02.seven-answer-types-with-yes-no, and the
page's two questions are both answered.

## Findings
None: no outcome of this slice is a one-way door. It counts a table's cells in the app's own sample store and
draws the answer in the chat column: nothing is stored on the platform, no message is sent, nothing is deleted
and no permission changes. The filter a Filter the table press makes is the asker's own view only
(legal-review-view.change-from-chat), which kind.review-chat-change.view-only already carries as a view change
at once with Undo.

## Pre-mortems
It is 3 months later and the which ones answer failed. The likely reason: the count read a copy of the table's
rows or answers rather than the one sample store, so the chat said a number the table did not show. The slice
already guards against it: every read goes through `app/src/data/reviewTables.ts` (`hp.one-store`), and its
unit test reads the table back after a counted answer.
