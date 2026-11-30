---
id: dec.2026-11-30.clavia-opens-every-thread
kind: decision
title: The gated submit keeps Clavia's opening line and gives it Route Request's outcome, and the routing line is always recorded as Clavia
status: agreed
---

# The gated submit keeps Clavia's opening line and gives it Route Request's outcome, and the routing line is always recorded as Clavia

## 1. Question
The book wants every new request to open its thread with two lines, the second one from Clavia with
the routing sentence (legal-intake-settings.legal-intake-create-request.r.writes-two-lines). On QA a request made from the form had no Clavia line:
`Legal Intake | Create Request` wrote it, `Legal Intake | Create Request (gated)` deleted it, and
the routing run then wrote a line of its own under the asker's name and key (Atlas LB-1157, LB-1158,
LB-1325). How does the thread get its one Clavia line?

## 2. Choice

```decision
id: dec.2026-11-30.clavia-opens-every-thread
slice: slice.lb-1157-gated-submit-and-route-fixes
question: How does a request made through the gated submit get the one Clavia line the book asks for, with the routing sentence and no person's key?
options: [the gated run stops deleting Clavia's opening line and writes Route Request's outcome into that line's words and rule, and Route Request's own line is always recorded as Clavia with no user id and the asker in onBehalfOf; Route Request writes the first Clavia line itself when the gated run calls it, and the gated run keeps deleting the provisional one; leave it as it is and let the thread open with a line recorded as the asker]
chosen: the gated run stops deleting Clavia's opening line and writes Route Request's outcome into that line's words and rule, and Route Request's own line is always recorded as Clavia with no user id and the asker in onBehalfOf
reason: engineering, Harshal Kotti, 2026-11-30, on Atlas LB-1157 and LB-1325, the first option of the ones he listed. It keeps the line the book already reads (legal-intake-settings.legal-intake-create-request.r.writes-two-lines), so the thread opens with the submitted line and one Clavia line carrying the routing sentence. Route Request's line is recorded as Clavia on every call, not only an agent call, so no line reads as the person who asked. Built and deployed on QA on 2026-11-30 (Create Request (gated) v74, Route Request v31); test run 6b0c92e991f33f70ab7e29a1 (RQ-2750) shows the submitted line, then Clavia's line saying no routing rule fits, with the assign line recorded as Clavia.
door: two-way
decided_by: engineering (Harshal Kotti)
date: 2026-11-30
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.writes-two-lines, legal-intake-settings.legal-intake-create-request~legal-activity.l.who]
may_change_if: the PM wants the routing line shown as its own row beside Clavia's opening line, or recorded as the person who asked
```

## 3. Why
Two-way: it is which automation writes a line's words and who it is recorded as; no stored field
changes shape and no message goes to a person. A request legal raises now also gets Clavia's opening
line ("gave this to <name>, who raised it"), which the PM's
legal-intake-settings.legal-intake-create-request.r.what-else-a-legal-raised-request-gets-from-routing does not allow ("no routing line is written
to its thread"). That clash is not decided here: it is
q.legal-intake-settings-create-request-a-legal-raised-request-gets-clavias-opening-line, for the PM.
