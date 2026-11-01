---
id: dec.2026-11-01.a-needed-by-on-a-day-off-moves-back
kind: decision
title: A needed-by date that lands on a day off moves back to the working day before it
status: agreed
---

# A needed-by date that lands on a day off moves back to the working day before it

## 1. Question
The rule says a phrase such as next week is settled into one definite working day. It does not say
which way to move when the phrase lands on a weekend or a holiday. RQ-1475 showed the gap: "5 weeks
from now", said on Sunday 1 Nov, was kept as Sunday 6 Dec.

## 2. Choice

```decision
id: dec.2026-11-01.a-needed-by-on-a-day-off-moves-back
question: When the date a person asks for lands on a non-working day or a holiday, which working day is kept?
options: [the working day before it, because needed-by is a deadline (recommended) | the working day after it, as the routing count moves past days off]
chosen: the working day before it, because needed-by is a deadline (recommended)
reason: needed-by reads as a deadline, so delivering on the working day before still meets it; the rule's floor still stops the due date going under the matched rule's days
door: two-way
decided_by: Vinay Khatri (in chat, LB-94, 2026-11-01)
date: 2026-11-01
answers: []
changes: [legal-intake-settings.legal-intake-create-request.r.the-date-the-person-asked-for-is-resolved-kept-and-floored]
may_change_if: the PM team wants the later working day instead
```

## 3. Why
A person who says "by" a day means the work must be done by then. When that day is a weekend or a
holiday, the last working day before it is the latest moment the team can still deliver, so moving
back keeps the promise and moving forward would break it. The floor is untouched: when the moved-back
date is sooner than the matched rule's working days, the due date is still the floor. Legal Intake |
Update Draft does the move, with the working days, holidays and timezone of the intake settings.
Two limits keep the move safe. A move that would land before the moment of the call keeps the date as
asked, so a needed-by is never stored in the past ("Saturday" asked on a Friday evening stays Saturday).
And a date sent as a number at midnight UTC is read as that calendar day, so a timezone west of UTC
cannot turn a Monday into the Sunday before it. This is a two-way door; the PM team may switch it to
the later working day. Whether notice deadlines follow it is asked in
q.legal-intake-settings-notice-deadline-on-a-day-off.
