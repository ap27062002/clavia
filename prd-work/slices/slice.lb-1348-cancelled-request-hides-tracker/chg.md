---
id: chg.2026-11-29.lb-1348-cancelled-request-hides-tracker
kind: change
title: A cancelled request shows one line where the tracker and the who-has-it line were
slice: slice.lb-1348-cancelled-request-hides-tracker
status: open
---

# A cancelled request shows one line where the tracker and the who-has-it line were

## 1. Why
Atlas LB-1348, decided by engineering on 2026-11-29 (Harshal Kotti), no PM answer needed: once a
request is cancelled the requester's view hides the five-step tracker and shows one line, "This
request was cancelled.", and no longer says legal has it. The book was silent on the case, so the
rule is added here from his own words (pm:engineering-2026-11-29-lb-1348.md) and
dec.2026-11-29.a-cancelled-request-hides-the-tracker carries it; the code follows it.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| legal-request.r.a-cancelled-request-shows-one-line | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it: a cancelled request draws one line instead of the tracker and the who-has-it line; why: rule-differs:legal-request.r.a-cancelled-request-shows-one-line.lb-1348, t.01, t.02, t.03, d.01, d.02, d.03 |
| legal-request.x.a-cancelled-request-shows-the-line | changed | part-4-requests/legal-request/00-about.md | target text kept; the code must follow it: on a cancelled request the page says the line and draws neither the tracker nor the who-has-it line; why: t.01, t.03, d.01, d.03 |

## 3. New and changed rows in full

```change
id: chg.2026-11-29.lb-1348-cancelled-request-hides-tracker
why: engineering decided on LB-1348 that a cancelled request's requester view hides the tracker and the who-has-it line, and says one line instead; the book text is kept and the code follows it
decisions: [dec.2026-11-29.a-cancelled-request-hides-the-tracker]
added: []
changed: [legal-request.r.a-cancelled-request-shows-one-line, legal-request.x.a-cancelled-request-shows-the-line]
removed: []
```

### part-4-requests/legal-request/00-about.md, 9. Always-true rules

#### legal-request.r.a-cancelled-request-shows-one-line · A cancelled request shows one line where the tracker and the who-has-it line were
**While** a request's status is Cancelled, **the system shall** show its requester view one line, "This request was cancelled.", in place of the progress tracker and the line naming who has the request, and **shall** draw neither the tracker nor that line; the request number, its title, its documents and its messages are drawn as they are on any other request.

```example
id: legal-request.x.a-cancelled-request-shows-the-line
rules: [legal-request.r.a-cancelled-request-shows-one-line]
case: state
states: [legal-request.s.cancelled]
given:
  - RQ-1052 was cancelled while legal had it, and Roger asked for it
when: Roger opens the requester view of RQ-1052
then:
  - one line says This request was cancelled.
  - the five-step tracker is not drawn, and no line says who has the request or that legal has it
proof: none
```
