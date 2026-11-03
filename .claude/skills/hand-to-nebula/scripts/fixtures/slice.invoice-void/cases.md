---
id: cases.invoice-void
kind: cases
slice: slice.invoice-void
---
# Cases: slice.invoice-void

## 6. History rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| invoice.void~invoice.history.voided | history | invoice | the voided event keeps the id | keep-name | the voided event copies the invoice number, so it reads after the invoice is erased | none | two-way | see invoice.void.r.history-keeps-number |

## 7. Other rows
| id | row kind | other end | book says | answer | reason | question | door | source |
|---|---|---|---|---|---|---|---|---|
| invoice.void.k.void-twice | other | invoice | n/a | block | a second void of the same invoice changes nothing | none | two-way | see invoice.void.r.paid-refused, invoice.void.r.reminders-stop |
