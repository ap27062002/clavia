---
id: chg.2026-10-18.invoice-void-history-name
kind: change
title: The voided event keeps the invoice number
status: open
---
# The voided event keeps the invoice number

## 1. Why
The billing history shows "invoice not found" once an old invoice is erased.

## 2. Rows
| id | added, changed or removed | page | what |
|---|---|---|---|
| invoice.void.r.history-keeps-number | added | part-1-billing/invoice/void.md | the voided event copies the invoice number |

## 3. New and changed rows in full

```change
id: chg.2026-10-18.invoice-void-history-name
why: history must read after the invoice is erased
decisions: []
added: [invoice.void.r.history-keeps-number]
changed: []
removed: []
```

#### invoice.void.r.history-keeps-number · The voided event keeps the invoice number
**When** a clerk voids an invoice, **the system shall** write the voided event with the invoice id and the invoice number.

```rule
id: invoice.void.r.history-keeps-number
ears: event
status: decided
examples: []
sources: []
```
