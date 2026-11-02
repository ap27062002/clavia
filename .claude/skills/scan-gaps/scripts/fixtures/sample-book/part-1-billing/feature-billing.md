---
id: feat.billing
kind: feature
title: Customers and invoices
part: part-1-billing
depth: small
status: draft
actors: [actor.clerk]
---

# Customers and invoices

## 1. Job
When a customer buys something, I want to bill them, so the shop gets paid.

## 2. In and out
| id | in or out | what | reason | source |
|---|---|---|---|---|
| feat.billing.scope.customers | in | add customers | an invoice needs someone to bill | app:web/CustomerList.tsx "New customer" |
| feat.billing.scope.invoices | in | make and void invoices | the bill itself | app:web/InvoiceList.tsx "New invoice" |
| feat.billing.scope.refunds | out | pay money back | an invoice is only open or paid | app:server/billing.py "INVOICE_STATUSES = [" |

## 3. How a user does it
| id | step | screen control | action |
|---|---|---|---|
| feat.billing.step.add-customer | add a customer | screen.customer-list.new-customer | customer.create |
| feat.billing.step.new-invoice | make an invoice | screen.invoice-list.new-invoice | invoice.create |

## 4. Work with no screen
None: billing has no timer or job.

## 5. Targets
None: no target names billing.

## 6. Slices
None: slices.md lists them.

## 7. Questions about scope
None: nothing about scope is open.
