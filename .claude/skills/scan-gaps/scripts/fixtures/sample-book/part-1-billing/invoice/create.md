---
id: invoice.create
kind: action
thing: invoice
verb: create
title: Make an invoice
feature: feat.billing.scope.invoices
who_may: [actor.clerk]
started_from: [screen.invoice-list.new-invoice]
touches: [invoice.l.customer]
writes_fields: [invoice.f.customer, invoice.f.amount, invoice.f.status]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Make an invoice

## 1. What it does
A clerk chooses New invoice, picks a customer and types an amount. The invoice starts open.

## 2. Rules

#### invoice.create.r.due-in-30 · An invoice is due in 30 days
**When** an invoice is made, **the system shall** set it due 30 days later.

```rule
id: invoice.create.r.due-in-30
ears: event
uses: [invoice.f.status]
cases: []
states: []
status: today
decision: none
questions: []
examples: [invoice.create.x.due-date]
proofs: []
sources:
  - app:server/billing.py "due_days = 30"
```

## 3. Examples

```example
id: invoice.create.x.due-date
rules: [invoice.create.r.due-in-30]
case: time
states: []
given:
  - today is 1 March
when: Ana makes an invoice
then:
  - it is due on 31 March
proof: none
```

## 4. Ripple
| id | link | answer | what happens to the linked thing | rule | status | source |
|---|---|---|---|---|---|---|
| invoice.create~invoice.l.customer | invoice.l.customer | block | a missing customer refuses the invoice | n/a: no rule block yet | today | app:server/billing.py "no such customer" |

## 5. People part way through
None: nobody waits on an invoice.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| invoice.create.k.time | time | invoice.create.x.due-date |

## 7. Screen text that must match
None: the button says New invoice and nothing more.

## 8. Open questions
None: nothing is open.
