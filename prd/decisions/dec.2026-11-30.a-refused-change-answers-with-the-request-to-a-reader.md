---
id: dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader
kind: decision
title: A change refused because the caller may not make it answers with the request, to a caller who may read it
status: agreed
---

# A change refused because the caller may not make it answers with the request, to a caller who may read it

## 1. Question
`Legal Intake | Update Field` refuses a change in three places. Two of them, a fault in the change
itself and a request that moved under the change, answer with the request as it stands beside the
faults. The first, the test of who may make this change, answered only the faults and no request, so
a lawyer who is not the request's owner and tries to move its status got a refusal with nothing to
redraw the request from (Atlas LB-1160, QA case
qa.api.intake-work.refused-move-still-answers-with-the-request). The rule
`legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request`
says every refusal answers with the request. Answering it to every refused caller would hand a request
to a person who may not read it, so the question was who gets it.

## 2. Choice

```decision
id: dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader
question: When Update Field refuses a change because the caller may not make it, does the answer carry the request as it stands, and for whom?
options: [answer with the request only when the caller may read it by the test the gated request read uses, and with the faults alone otherwise; answer with the request to every refused caller; keep answering the faults alone]
chosen: answer with the request only when the caller may read it by the test the gated request read uses, and with the faults alone otherwise
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1160 ("Do this only when the caller may read the request", "so a refused requester learns nothing new"). The rule already says a refused change answers with the request, and the two later refusals do; only the who-may refusal did not. Who may read a request is settled by legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read, and Legal Intake | Get Request (gated) applies it, so the refusal uses the same test and hands nobody a request that read would not.
door: two-way
decided_by: Harshal Kotti (engineering)
date: 2026-11-30
answers: []
changes: [legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request]
may_change_if: the PM wants a refused caller who may read the request to get the faults alone, or changes who may read a request (the refusal follows that rule)
```

## 3. Why
Engineering decided this for engineering on 2026-11-30 for Atlas LB-1160. Nothing about what a
refusal writes changes: a refused change still writes neither the request nor its thread, and leaves
the last-activity moment alone. What changes is what the answer carries.

**It is two-way.** Nothing new is stored, nothing is sent to anybody, no run has a person part way
inside it, and no person gains a right: the request comes back only to a caller who may already read
it through the gated read, and a caller who may not read it gets exactly the answer they got before.
Going back is an automation change with nothing lost.

**Who may read it is the gated read's test, not a new one.** An Admin of either side reads every
request that is not deleted; anyone else reads the requests they raised and, once a request is
submitted, the ones assigned to them or with them on its deal team
(legal-request.r.who-may-read-a-request, legal-request.r.roles-widen-who-may-read). A deleted
request, a caller who is not signed in, a tenant whose access setting is empty, and a channel caller
told that the request could not be read get the faults alone. The answer never carries the request's
portal token, which the gated read never hands out either.

**A lawyer who is not on the request gets the faults alone.** Being on the Legal side no longer
reads a request one is not on (LB-1023), so the QA case's lawyer who is neither its owner nor on it
is refused with no request; a lawyer on its deal team, its requester or an Admin gets it back.
