---
who: Harshal Kotti
date: 2026-11-29
kind: engineering decision
authority: final for this case; no PM answer needed
source: Atlas LB-1348, decided by engineering on 2026-11-29
---

# Engineering decision, 2026-11-29: the requester's tracker on a cancelled request

Atlas LB-1348 asked what the requester's progress tracker shows for a cancelled request. Engineering
decided it on 2026-11-29, since it is a display branch in the requester view and moves no stored
data, deletes nothing, sends nothing and changes who may do anything.

## The words

> once a request is cancelled, the requester's view hides the five-step tracker. It shows one line,
> This request was cancelled. It no longer says legal has it.

> in the requester view's progress tracker, when status is cancelled, show that line. It replaces the
> steps and the has this line.

## What it means in the book

The requester view draws its progress tracker and the line naming who has the request only while the
request is not Cancelled. On a request whose status is Cancelled it draws one line saying the request
was cancelled instead, and neither the tracker nor the who-has-it line. Nothing is stored
differently: the status is already `cancelled` (`legal-request.s.cancelled`), reached through
`Legal Intake | Update Field` (legal-activity.legal-intake-update-field.r.cancelled-from-open-only).

Carried by dec.2026-11-29.a-cancelled-request-hides-the-tracker.
