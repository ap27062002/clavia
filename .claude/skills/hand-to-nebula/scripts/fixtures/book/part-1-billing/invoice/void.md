---
id: invoice.void
kind: action
thing: invoice
verb: update
title: Void an invoice
who_may: []
started_from: [screen.invoice-list.void]
touches: [payment.l.invoice]
writes_fields: [invoice.f.status]
writes_history: [invoice.history.voided]
edits_kinds: []
status: draft
old_ids: []
---

# Void an invoice

## 1. What it does
A clerk voids an open invoice. Its payment reminders stop.

## 2. Rules

#### invoice.void.r.paid-refused · A paid invoice cannot be voided
**If** the invoice is paid, **then the system shall** refuse with `already_paid` and change nothing.

```rule
id: invoice.void.r.paid-refused
ears: unwanted
status: decided
examples: [invoice.void.x.paid]
sources:
  - app:server/billing.py:22 "if inv.status == 'paid':"
```

#### invoice.void.r.reminders-stop · Voiding stops the reminders
**When** a clerk voids an invoice, **the system shall** cancel every reminder still waiting for it.

```rule
id: invoice.void.r.reminders-stop
ears: event
status: decided
examples: [invoice.void.x.reminder]
sources:
  - app:server/billing.py:27 "cancel_reminders(inv.id)"
```

## 3. Examples

```example
id: invoice.void.x.paid
rules: [invoice.void.r.paid-refused]
given:
  - invoice I1 is paid
when: a clerk voids I1
then:
  - the answer is already_paid
```

```example
id: invoice.void.x.reminder
rules: [invoice.void.r.reminders-stop]
given:
  - invoice I2 is open and Ana's reminder for it waits until Friday
when: a clerk voids I2
then:
  - Ana's reminder is cancelled
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| invoice.void~payment.l.invoice | payment.l.invoice | block | a paid invoice is refused, so no payment points at a void invoice | invoice.void.r.paid-refused | decided | see invoice.void.r.paid-refused |

## 5. People part way through
| id | state or kind | answer | what happens to the person | rule | status | source |
|---|---|---|---|---|---|---|
| invoice.void~reminder.s.waiting | reminder.s.waiting | clear | the waiting reminder is cancelled; the customer gets no reminder for a void invoice | invoice.void.r.reminders-stop | decided | see invoice.void.r.reminders-stop |

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| invoice.void.k.same-time | same-time | unknown q.invoice-void-pay-same-time |

## 7. Screen text that must match
| id | screen control | text shown | what really happens | rule | match |
|---|---|---|---|---|---|
| invoice.void.t.confirm | screen.invoice-list.void | Void this invoice? | the invoice is void and its reminders stop | invoice.void.r.reminders-stop | no |

## 8. Open questions
None: none.
