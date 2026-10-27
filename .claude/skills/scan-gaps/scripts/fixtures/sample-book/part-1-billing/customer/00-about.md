---
id: customer
kind: thing
title: Customer
part: part-1-billing
stored_as: customers
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Customer

## 1. What it is
A person or company that gets invoices.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| customer.f.name | name | `name` | text | yes | no | n/a: not an id | what the customer is called | app:server/billing.py:10 "name" |
| customer.f.email | email | `email` | text | yes | yes | n/a: not an id | where invoices go | app:server/billing.py:10 "email" |

## 3. States
None: a customer has no states.

## 4. Part-way states
None: nobody waits on a customer.

## 5. Part-way things that reach it
None: nothing reaches it.

## 6. Links it stores
None: a customer stores no ids.

## 7. Points at me
Made by the script.

## 8. Conditions
None: no shared tests.

## 9. Always-true rules
None: every rule belongs to an action.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | customer.create | app:web/CustomerList.tsx:3 "New customer" |

## 11. History rule
None: no history is written.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| customer.keep.forever | Customers are kept until an admin deletes them. | n/a: no duty yet | app:server/billing.py:10 "db.insert(CUSTOMERS" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions
None: nothing is open.
