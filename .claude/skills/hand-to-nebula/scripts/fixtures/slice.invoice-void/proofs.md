---
id: proofs.invoice-void
kind: proofs
slice: slice.invoice-void
status: locked
---
# Proofs: slice.invoice-void

| id | rule | kind | oracle | expected |
|---|---|---|---|---|
| proof.invoice-void-paid-refused | invoice.void.r.paid-refused | new | screen | voiding paid invoice I1 answers already_paid and I1 stays paid |
| proof.invoice-void-reminder-stops | invoice.void.r.reminders-stop | ripple | stored | after voiding I2, Ana's waiting reminder is cancelled and no reminder is sent on Friday |
| proof.invoice-void-confirm-text | invoice.void.r.reminders-stop | new | screen | the void dialog says the reminders stop |
