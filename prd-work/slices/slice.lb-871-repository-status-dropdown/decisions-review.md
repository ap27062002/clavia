---
slice: slice.lb-871-repository-status-dropdown
kind: decision-review
round: 1
reviewer: lb-871-app-builder
status: done
---

# Decision review, round 1: slice.lb-871-repository-status-dropdown

| measure | count |
|---|---|
| outcomes checked | 4 |
| reference quotes opened | 0 |
| two-way doors re-tested | 0 |
| pre-mortems written | 1 |

The four outcomes are the PM's own answers on Atlas LB-871 (17 Nov 2026), not agent decisions. The
page follows each one: the dropdown is shown to editors only (answer 1), the page draws the server's
`status` and never works it out (answer 2), an End date save on a hand-set document is asked about
with the server's warning naming Status (answer 3), and the erase clock is server side (answer 4).

## Findings
| id | outcome | kind | evidence | blocking | status |
|---|---|---|---|---|---|
| f.renewal-no-row | PM answer 3, Renewal | gap | the document page has no Renewal row | no | out of slice: a Renewal row is its own book row |
| f.answers-not-copied | PM answers 1 to 4 | book | not yet in prd-work/pm/answers.md on main | no | the book PR #758 copies them |
| f.field-name | legal-repository-document.f.status-by-hand | book vs contract | the book PR #758 names the stored field `statusByHand`; the backend contract stores and returns `statusSet` (with statusSetOn, statusSetBy) | no | the page reads `statusSet` as the contract says; the book PR or the backend should align the name |

## Pre-mortems
It is 3 months later and this slice failed. The likely reason: the app and the backend disagree on
the answer shape (`confirmFor`, `statusSet`). Guarded: the reader tolerates every field being absent,
and an old answer still shows the erase dialog; a browser test on QA runs once the backend is there.
