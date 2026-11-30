---
slice: slice.lb-1324-routing-line-brothers
kind: decision-review
round: 1
reviewer: lb-build
status: done
---

# Decision review, round 1: slice.lb-1324-routing-line-brothers

| measure | count |
|---|---|
| outcomes checked | 2 |
| two-way doors re-tested | 0 |

No new decision. Both reads carry out the rule LB-1324 settled (legal-activity.r.the-routing-line-is-kept-and-not-shown,
pm:answers.md "the read for the requester view asks the server for marked rows only") with List Activity (gated) v35's test.

## Findings
| id | outcome | kind | evidence | blocking |
|---|---|---|---|---|
| r.01 | Clavia's get_request no longer tells a person outside legal about an internal Clavia note written for them that names nobody (L8) | follows the add-note rule, as in LB-1324 r.01 | c.gr-requester | no |
| r.02 | Before Turn still briefs Clavia with the routing line for the person who asked | the platform refuses the save | hp.bt-compiler | no: needs-backend, listed |
