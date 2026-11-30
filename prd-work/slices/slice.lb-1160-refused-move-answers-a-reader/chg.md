---
id: chg.2026-11-30.lb-1160-refused-move-answers-a-reader
kind: change
title: A change refused because the caller may not make it answers with the request, to a caller who may read it
slice: slice.lb-1160-refused-move-answers-a-reader
status: open
---

# A change refused because the caller may not make it answers with the request, to a caller who may read it

## 1. Why
`Legal Intake | Update Field` refuses in three places. The two later refusals answered with the
request as it stands; the first, the test of who may make this change, answered only its sentence,
so a refused status move came back with no request (Atlas LB-1160, QA case
qa.api.intake-work.refused-move-still-answers-with-the-request). The rule wants every refused change
to answer with the request. Engineering decided on 2026-11-30, recorded as
dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader, that the who-may refusal answers
with the request only to a caller who may read it, by the test `Legal Intake | Get Request (gated)`
uses, and with the sentence alone to anybody else. The fix is in the QA automation only; no app code
changes.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the rule's sentence gains the who-may refusal and who gets the request back; status today becomes decided; why: rule-differs:legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request.lb-1160, d.01, t.02 |
| legal-activity.legal-intake-update-field.x.a-refused-move-answers-a-reader-only | changed | part-4-requests/legal-activity/legal-intake-update-field.md | the example of a refused move for a reader and for somebody who may not read the request; why: d.01, t.02 |

## 3. New and changed rows in full

```change
id: chg.2026-11-30.lb-1160-refused-move-answers-a-reader
why: the who-may refusal of Update Field answered no request; the rule now says it answers with the request to a caller who may read it, and the automation follows it
decisions: [dec.2026-11-30.a-refused-change-answers-with-the-request-to-a-reader]
added: []
changed: [legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request, legal-activity.legal-intake-update-field.x.a-refused-move-answers-a-reader-only]
removed: []
```

### part-4-requests/legal-activity/legal-intake-update-field.md, 2. Rules

#### legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request · A refused change writes nothing, and the run still answers with the request as it stands
**If** the run gathers any fault at all, or refuses the caller because they may not make this change, **then the system shall** write neither the change nor the activity line, **shall** not touch the last-activity moment, and **shall** still answer with the request as it stands beside the faults, so a caller that is refused gets the record back rather than nothing; **where** the caller is refused because they may not make this change, **the system shall** answer with the request only when the caller may read it under legal-request.r.who-may-read-a-request and legal-request.r.roles-widen-who-may-read (an Admin, for a request that is not deleted; its requester; and, once it is submitted, the person it is assigned to or somebody on its deal team), without its portal token, and **shall** answer anybody else with the faults alone, so they learn nothing of the request.

### part-4-requests/legal-activity/legal-intake-update-field.md, 3. Examples

```example
id: legal-activity.legal-intake-update-field.x.a-refused-move-answers-a-reader-only
rules: [legal-activity.legal-intake-update-field.r.a-refused-change-writes-nothing-and-still-answers-with-the-request]
case: who-may
states: [legal-request.s.new]
given:
  - RQ-1052 is New, was raised by Roger in sales and is assigned to Aisha Rahman, a lawyer
  - Matt Rivera is a lawyer who is not on RQ-1052; neither Roger nor Matt is an Admin
when: Roger, and then Matt, each send a move of RQ-1052 to Negotiation by hand
then:
  - both are refused with "Only the assignee or a legal admin can change the status, so nothing was changed."
  - Roger's answer carries RQ-1052 as it stands, New and with Aisha as its owner, because he raised it and may read it
  - Matt's answer carries the sentence and no request, because he may not read RQ-1052
  - neither answer carries the request's portal token
  - read back: RQ-1052 is still New, its thread has no new line and its last-activity moment has not moved
proof: none
```
