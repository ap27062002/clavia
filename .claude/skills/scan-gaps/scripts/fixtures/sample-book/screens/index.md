---
id: book.screens
kind: screens
title: Screens index
status: draft
---

# Screens index

## Screens
| id | screen | where | source |
|---|---|---|---|
| screen.customer-list | Customer list | the first menu item | app:web/CustomerList.tsx "export function CustomerList" |
| screen.invoice-list | Invoice list | the second menu item | app:web/InvoiceList.tsx "export function InvoiceList" |

## Controls
| id | control (words shown) | where | action | who sees it | source |
|---|---|---|---|---|---|
| screen.customer-list.new-customer | New customer | top of the list | customer.create | actor.clerk | app:web/CustomerList.tsx "New customer" |
| screen.invoice-list.new-invoice | New invoice | top of the list | invoice.create | actor.clerk | app:web/InvoiceList.tsx "New invoice" |

## Screen cases
| id | case | rule, example or reason |
|---|---|---|
| screen.customer-list.k.how-records-open | how-records-open | n/a: each row shows the customer itself, and names no other record |
| screen.invoice-list.k.how-records-open | how-records-open | n/a: each row shows the invoice itself, and names no other record |
