---
id: dec.2026-11-29.a-cancelled-request-hides-the-tracker
kind: decision
title: A cancelled request's requester view shows one line and no tracker
status: agreed
---

# A cancelled request's requester view shows one line and no tracker

## 1. Question
A request that is Cancelled has no path left to walk: the stages it would draw are the stages of work nobody is doing, and "With legal" is not true of it. What does the requester see where the progress tracker and the who-has-it line sit?

## 2. Choice

```decision
id: dec.2026-11-29.a-cancelled-request-hides-the-tracker
question: What does the requester view show for a request that is Cancelled, where the tracker and the who-has-it line sit?
options: [one line saying the request was cancelled, in place of the tracker and the line naming who has it | the tracker as it is, with every stage left, and the who-has-it line | the tracker with a Cancelled step added to the path]
chosen: one line saying the request was cancelled, in place of the tracker and the line naming who has it
reason: engineering decided it on Atlas LB-1348 on 2026-11-29 (Harshal Kotti): once a request is cancelled the requester's view hides the five-step tracker and says one line, This request was cancelled. It no longer says legal has it
door: two-way
decided_by: engineering (Harshal Kotti, 2026-11-29)
date: 2026-11-29
answers: []
changes: [legal-request.r.a-cancelled-request-shows-one-line]
may_change_if: the PM wants the cancelled path drawn as its own step, or wants the who-has-it line kept beside the cancelled line
```

## 3. Why
The requester view's tracker and its who-has-it line both describe work still going on: the tracker marks where the request stands on its path, and the line names the person or Clavia holding it. A cancelled ask is nobody's work, so the tracker draws a path that will never move and the line names a holder who is not holding it.

Nothing is stored differently by this: the status is already `cancelled` (`legal-request.s.cancelled`), it is already reached through `Legal Intake | Update Field` (legal-activity.legal-intake-update-field.r.cancelled-from-open-only), and the signing chip the requester sees already goes quiet on a cancelled request.

What changes is one branch in the requester view: at `cancelled`, one line stands where the tracker and the who-has-it line are drawn, and neither of those is drawn.

Atlas LB-1348, decided by engineering on 2026-11-29 (Harshal Kotti), no PM answer needed.
