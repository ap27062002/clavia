---
slice: slice.lb-1160-refused-move-answers-a-reader
kind: decision-review
round: 1
reviewer: lb-build
status: done
---

# Decision review, round 1: slice.lb-1160-refused-move-answers-a-reader

| measure | count |
|---|---|
| outcomes checked | 1 |
| two-way doors re-tested | 1 |

The one decision is engineering's own on Atlas (Harshal Kotti, 2026-11-30, LB-1160): answer with the request only when the caller may read it. It carries out a rule the book already had (a refused change answers with the request) and reads who may read a request from rules the PM decided (legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read). It widens nobody's reading: re-tested on QA, the caller not on the request gets no request key.

## Findings
| id | outcome | kind | evidence | blocking |
|---|---|---|---|---|
| r.01 | the QA case's lawyer who is neither owner nor on the request gets no request | expected by the decision | QA run 6b0daefec7327230107e079f | no: the QA case must use a reader (the requester, the deal team or an Admin) to see the request |
| r.02 | a Legal-side caller who is not on a request may still change its free fields (title and the rest) through this run | pre-existing, out of scope | the gate's last branch lets onLegalSide act | no: listed for the caller |
