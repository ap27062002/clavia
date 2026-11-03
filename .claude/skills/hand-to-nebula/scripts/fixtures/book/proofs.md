---
id: book.proofs
kind: proofs
title: Proofs
status: draft
---

# Proofs

Each proof is an expected result that a test can check. An agent that does not build the change wrote it.

| id | proves | setup | action | expected | oracle | status | last run | test case | source |
|---|---|---|---|---|---|---|---|---|---|
| proof.invoice-void-paid-refused | invoice.void.r.paid-refused | "invoice I1 is paid" | "actor.clerk voids I1 on screen.invoice-list" | "screen: voiding paid invoice I1 answers already_paid and I1 stays paid; fail if: I1 is no longer paid" | screen | agreed | not run | none yet | n/a: written from the book; agreed hash b98a679d1ea3f6bb |
| proof.invoice-void-reminder-stops | invoice.void.r.reminders-stop | "invoice I2 is open and Ana has a waiting reminder for it" | "actor.clerk voids I2 on screen.invoice-list" | "stored: after voiding I2, Ana's waiting reminder is cancelled and no reminder is sent on Friday; fail if: a reminder for I2 is sent" | stored | agreed | not run | none yet | n/a: written from the book; agreed hash 64844fce82549d2d |
| proof.invoice-void-history-keeps-number | invoice.void.r.history-keeps-number | "invoice I4 is open" | "actor.clerk voids I4 on screen.invoice-list" | "stored: the voided event of I4 holds the invoice id and the invoice number; fail if: the voided event holds the id alone" | stored | agreed | not run | none yet | n/a: written from the book |
| proof.invoice-void-confirm-text | invoice.void.r.reminders-stop | "invoice I3 is open" | "actor.clerk presses Void on I3 on screen.invoice-list" | "screen: the void dialog says the reminders stop; fail if: the dialog does not mention the reminders" | screen | agreed | not run | none yet | n/a: written from the book; agreed hash 64844fce82549d2d |

## Screen states

| screen | state | rows |
|---|---|---|
| screen.invoice-list | normal | proof.invoice-void-paid-refused, proof.invoice-void-reminder-stops, proof.invoice-void-history-keeps-number, proof.invoice-void-confirm-text |
| screen.invoice-list | empty | n/a: a clerk who voids an invoice has at least one invoice |
| screen.invoice-list | error | n/a: the refusal of a paid invoice is shown by proof.invoice-void-paid-refused |
| screen.invoice-list | deleted-item | n/a: a deleted invoice is not on the list |
