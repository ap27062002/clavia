---
id: invoice
kind: thing
status: draft
---
# Invoice

## 1. What it is
A bill sent to a customer.

## 2. Fields
| id | name | stored as | type | required | personal | holds ids of | meaning | source |
|---|---|---|---|---|---|---|---|---|
| invoice.f.status | status | `status` | choice | yes | no | n/a: not an id | open, paid or void | app:server/billing.py:4 "INVOICE_STATUSES = [" |

## 10. Actions
| verb | action | source |
|---|---|---|
| update | invoice.void | app:server/billing.py:20 "def void_invoice(" |

## 11. History rule
| id | action | record written | copies fields | name readable after target delete | kept for | source |
|---|---|---|---|---|---|---|
| invoice.history.voided | invoice.void | one billing event of type voided | invoice.f.status | no: the event keeps only the invoice id | 7 years | app:server/billing.py:31 "write_event(invoice_id" |

## 12. Keep and erase rule
| id | rule | duty | source |
|---|---|---|---|
| invoice.keep.seven-years | An invoice is kept for 7 years. | n/a: no duty | app:server/billing.py:2 "KEEP_YEARS = 7" |
