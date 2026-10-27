---
id: invoice
kind: thing
title: Invoice
part: part-1-billing
stored_as: invoices
parent: none
held_by: []
runs: no
status: draft
old_ids: []
---

# Invoice

## 1. What it is
A bill sent to one customer for one amount.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| invoice.f.customer | customer | `customer_id` | id | yes | no | invoice.l.customer | who pays | app:server/billing.py:18 "customer_id" |
| invoice.f.amount | amount | `amount` | number | yes | no | n/a: not an id | how much is owed | app:server/billing.py:18 "amount" |
| invoice.f.status | status | `status` | choice | yes | no | n/a: not an id | open or paid | app:server/billing.py:4 "INVOICE_STATUSES" |

## 3. States
| id | state | meaning | stored as | enters by | leaves by | final? | source |
|---|---|---|---|---|---|---|---|
| invoice.s.open | Open | not paid yet | `status = open` | invoice.create | n/a: paying is not written here | no | app:server/billing.py:18 "open" |

## 4. Part-way states
None: nobody waits on an invoice.

## 5. Part-way things that reach it
None: nothing reaches it.

## 6. Links it stores
| id | to | stored at | how many | enforced by | depends on | if target deleted | if target archived | if target merged | if holder copied | source |
|---|---|---|---|---|---|---|---|---|---|---|
| invoice.l.customer | customer | `customer_id` | one | code | id only | n/a: customers are never deleted here | n/a: customers have no archive | n/a: customers are never merged | n/a: invoices are never copied | app:server/billing.py:14 "db.get(CUSTOMERS, customer_id)" |

## 7. Points at me
Made by the script.

## 8. Conditions
None: no shared tests.

## 9. Always-true rules
None: every rule belongs to an action.

## 10. Actions
| verb | action | source |
|---|---|---|
| create | invoice.create | app:web/InvoiceList.tsx:3 "New invoice" |

## 11. History rule
None: no history is written.

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| invoice.keep.forever | Invoices are kept forever. | n/a: no duty yet | app:server/billing.py:18 "db.insert(INVOICES" |

## 13. Conflicts
None: the sources agree.

## 14. Open questions
None: nothing is open.
