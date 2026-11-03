---
id: tasks.invoice-void
kind: tasks
slice: slice.invoice-void
status: draft
---
# Tasks: slice.invoice-void

## Tasks
| id | task | side | entity | rows | proofs | needs | size |
|---|---|---|---|---|---|---|---|
| task.1 | Invoice void refuses a paid invoice, cancels waiting reminders and writes the voided event with the number | backend | automation: Invoice void | invoice.void.r.paid-refused, invoice.void~reminder.s.waiting, invoice.void.r.history-keeps-number, invoice.void.k.void-twice, invoice.void~invoice.history.voided | proof.invoice-void-paid-refused, proof.invoice-void-reminder-stops, proof.invoice-void-history-keeps-number | none | 1 |
| task.2 | The void dialog says the reminders stop | frontend | code-app: Billing | invoice.void.t.confirm | proof.invoice-void-confirm-text | task.1 | 1 |
| task.3 | A UI test voids an open invoice and tries a paid one | test | test: void an invoice | invoice.void.r.paid-refused | proof.invoice-void-paid-refused | task.2 | 1 |
