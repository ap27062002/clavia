---
id: customer.create
kind: action
thing: customer
verb: create
title: Add a customer
feature: feat.billing.scope.customers
who_may: [actor.clerk]
started_from: [screen.customer-list.new-customer]
touches: []
writes_fields: [customer.f.name, customer.f.email]
writes_history: []
edits_kinds: []
status: draft
old_ids: []
---

# Add a customer

## 1. What it does
A clerk chooses New customer and types a name and an email.

## 2. Rules

#### customer.create.r.email-needed · A customer needs an email
**If** the email is empty, **the system shall** refuse to add the customer.

```rule
id: customer.create.r.email-needed
ears: unwanted
uses: [customer.f.email]
cases: []
states: []
status: today
decision: none
questions: []
examples: [customer.create.x.no-email]
proofs: []
sources:
  - app:server/billing.py "a customer needs an email"
```

## 3. Examples

```example
id: customer.create.x.no-email
rules: [customer.create.r.email-needed]
case: outside
states: []
given:
  - Ana leaves the email empty
when: Ana chooses New customer
then:
  - no customer is added
proof: none
```

## 4. Ripple
None: adding a customer changes no link.

## 5. People part way through
None: nobody waits on a customer.

## 6. Other cases
| id | case | rule, example or reason |
|---|---|---|
| customer.create.k.who-may | who-may | n/a: every clerk may add a customer |

## 7. Screen text that must match
None: the button says New customer and nothing more.

## 8. Open questions
None: nothing is open.
